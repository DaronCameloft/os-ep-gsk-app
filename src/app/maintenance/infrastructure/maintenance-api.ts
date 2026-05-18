import { Injectable } from '@angular/core';
import {BaseApi} from '../../shared/infrastructure/base-api';
import {EquipmentsApiEndpoint} from './equipments-api-endpoint';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Equipments} from '../domain/model/equipments.entity';
import {ServiceOrders} from '../domain/model/service-orders.entity';
import {ServiceOrdersEndpoint} from './service-orders-api-endpoint';

@Injectable({providedIn: 'root'})

export class MaintenanceApi extends BaseApi {
  private equipmentsApiEndpoint: EquipmentsApiEndpoint
  private serviceOrderApiEndpoint: ServiceOrdersEndpoint

  constructor(private http: HttpClient) {
    super();
    this.equipmentsApiEndpoint = new EquipmentsApiEndpoint(this.http);
    this.serviceOrderApiEndpoint = new ServiceOrdersEndpoint(this.http);
  }

  getEquipments(): Observable<Equipments[]> {
    return this.equipmentsApiEndpoint.getAll();
  }

  getServiceOrders(): Observable<ServiceOrders[]> {
    return this.serviceOrderApiEndpoint.getAll();
  }

  createServiceOrder(serviceOrder: ServiceOrders): Observable<ServiceOrders> {
    return this.serviceOrderApiEndpoint.create(serviceOrder);
  }
}
