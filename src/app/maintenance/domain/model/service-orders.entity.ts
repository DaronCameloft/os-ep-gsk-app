import {BaseEntity} from '../../../shared/domain/model/base-entity';
import {DefaultAction} from './equipments.entity';

export type Priority = 'High' | 'Normal'

export class ServiceOrders implements BaseEntity {
  constructor(
    public id: number = 0,
    public equipmentId: number = 0,
    public issueId: number = 0,
    public neededAction: DefaultAction = 'Repair',
    public priority: Priority = 'Normal',
    public registeredAt: string = '',
    public completedAt: string | null = null,
  ) {}
}
