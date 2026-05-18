import {Priority} from '../domain/model/service-orders.entity';
import {DefaultAction} from '../domain/model/equipments.entity';
import {BaseResource} from '../../shared/infrastructure/base-response';

export interface ServiceOrderResource extends BaseResource{
  id: number;
  equipmentId: number;
  issueId: number;
  neededAction: DefaultAction;
  priority: Priority;
  registeredAt: string;
  completedAt: string | null;
}

export type ServiceOrdersResponse = ServiceOrderResource[];
