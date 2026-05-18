import { computed, Injectable, signal } from '@angular/core';
import { catchError, forkJoin, map, Observable, of, switchMap, tap } from 'rxjs';

import { SupportApi } from '../infrastructure/support-api';
import { MaintenanceApi } from '../../maintenance/infrastructure/maintenance-api';

import { Issues, IssueType } from '../domain/model/issues.entity';
import { Equipments } from '../../maintenance/domain/model/equipments.entity';
import { ServiceOrders } from '../../maintenance/domain/model/service-orders.entity';

/**
 * Metrics model used by the Issue Analytics section.
 */
export interface IssueTypeMetrics {
  issueType: IssueType;
  costPerHour: number;
  accumulatedCost: number;
  reportedIssues: number;
}

/**
 * Store for coordinating support and maintenance data.
 *
 * This store loads equipments, issues and service orders, calculates
 * Home metrics, and handles issue creation with automatic service order generation.
 */
@Injectable({ providedIn: 'root' })
export class SupportStore {
  private readonly equipmentsSignal = signal<Equipments[]>([]);
  private readonly issuesSignal = signal<Issues[]>([]);
  private readonly serviceOrdersSignal = signal<ServiceOrders[]>([]);

  private readonly loadingSignal = signal<boolean>(false);
  private readonly errorSignal = signal<string | null>(null);

  readonly equipments = this.equipmentsSignal.asReadonly();
  readonly issues = this.issuesSignal.asReadonly();
  readonly serviceOrders = this.serviceOrdersSignal.asReadonly();

  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();

  readonly issueTypeStats = computed(() => this.buildIssueTypeStats());

  readonly nextHighPriorityServiceOrder = computed(() =>
    this.findNextHighPriorityServiceOrder()
  );

  constructor(
    private supportApi: SupportApi,
    private maintenanceApi: MaintenanceApi
  ) {
    this.loadData();
  }

  /**
   * Loads all data required by Home and New Issue views.
   */
  loadData(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    forkJoin({
      equipments: this.maintenanceApi.getEquipments(),
      issues: this.supportApi.getIssues(),
      serviceOrders: this.maintenanceApi.getServiceOrders()
    }).subscribe({
      next: ({ equipments, issues, serviceOrders }) => {
        this.equipmentsSignal.set(equipments);
        this.issuesSignal.set(issues);
        this.serviceOrdersSignal.set(serviceOrders);

        this.loadingSignal.set(false);
        this.errorSignal.set(null);
      },
      error: () => {
        this.loadingSignal.set(false);
        this.errorSignal.set('Unable to load support data.');
      }
    });
  }

  createIssue(equipmentId: number, issueType: IssueType): Observable<boolean> {
    this.errorSignal.set(null);

    const equipment = this.findEquipmentById(equipmentId);

    if (!equipment) {
      this.errorSignal.set('Equipment not found.');
      return of(false);
    }

    if (this.hasIssueToday(equipmentId)) {
      this.errorSignal.set('Only one issue per equipment can be registered per day.');
      return of(false);
    }

    const now = new Date().toISOString();

    const issue = new Issues(
      0,
      equipmentId,
      issueType,
      now,
      'Open'
    );

    this.loadingSignal.set(true);

    return this.supportApi.createIssue(issue).pipe(
      switchMap(createdIssue => {
        const serviceOrder = new ServiceOrders(
          0,
          equipment.id,
          createdIssue.id,
          equipment.defaultAction,
          this.calculatePriority(equipment),
          now,
          null
        );

        return this.maintenanceApi.createServiceOrder(serviceOrder);
      }),
      tap(() => {
        this.loadingSignal.set(false);
        this.errorSignal.set(null);
        this.loadData();
      }),
      map(() => true),
      catchError(() => {
        this.loadingSignal.set(false);
        this.errorSignal.set('Unable to create issue.');
        return of(false);
      })
    );
  }

  /**
   * Returns the equipment name for a given id.
   *
   * Useful for presentation components that should not search inside signals.
   */
  equipmentNameById(equipmentId: number): string {
    return this.findEquipmentById(equipmentId)?.name ?? `Equipment #${equipmentId}`;
  }

  /**
   * Builds statistics for every supported issue type.
   */
  private buildIssueTypeStats(): IssueTypeMetrics[] {
    const issueTypes: IssueType[] = [
      'NoOperation',
      'SlowOperation',
      'WrongOperation'
    ];

    return issueTypes.map(issueType => {
      const issuesByType = this.issues().filter(issue =>
        issue.issueType === issueType
      );

      const openIssuesByType = issuesByType.filter(issue =>
        issue.status === 'Open'
      );

      const costPerHour = openIssuesByType.reduce((total, issue) => {
        const equipment = this.findEquipmentById(issue.equipmentId);
        return total + (equipment?.costPerHour ?? 0);
      }, 0);

      const accumulatedCost = openIssuesByType.reduce((total, issue) => {
        const equipment = this.findEquipmentById(issue.equipmentId);
        const hours = this.hoursSince(issue.registeredAt);

        return total + ((equipment?.costPerHour ?? 0) * hours);
      }, 0);

      return {
        issueType,
        costPerHour,
        accumulatedCost: Number(accumulatedCost.toFixed(2)),
        reportedIssues: issuesByType.length
      };
    });
  }

  /**
   * Finds the oldest high priority service order.
   */
  private findNextHighPriorityServiceOrder(): ServiceOrders | null {
    const highPriorityOrders = this.serviceOrders()
      .filter(serviceOrder => serviceOrder.priority === 'High')
      .sort((a, b) =>
        new Date(a.registeredAt).getTime() - new Date(b.registeredAt).getTime()
      );

    return highPriorityOrders[0] ?? null;
  }

  /**
   * Finds an equipment by id.
   */
  private findEquipmentById(equipmentId: number): Equipments | undefined {
    return this.equipments().find(equipment => equipment.id === equipmentId);
  }

  /**
   * Checks if an equipment already has an issue registered today.
   */
  private hasIssueToday(equipmentId: number): boolean {
    const today = new Date().toISOString().slice(0, 10);

    return this.issues().some(issue =>
      issue.equipmentId === equipmentId &&
      issue.registeredAt.slice(0, 10) === today
    );
  }

  /**
   * Calculates service order priority based on equipment production impact.
   */
  private calculatePriority(equipment: Equipments): 'High' | 'Normal' {
    return equipment.impactInProductionLine === 'Total' ? 'High' : 'Normal';
  }

  /**
   * Calculates rounded hours from a date until now.
   */
  private hoursSince(dateValue: string): number {
    const registeredAt = new Date(dateValue).getTime();
    const now = new Date().getTime();

    const milliseconds = now - registeredAt;
    const hours = milliseconds / (1000 * 60 * 60);

    return Math.max(0, Math.round(hours));
  }
}
