import {BaseResource} from '../../shared/infrastructure/base-response';
import {DefaultAction, ImpactInProductionLine} from '../domain/model/equipments.entity';

export interface EquipmentResource extends BaseResource {
  id: number;
  name: string;
  costPerHour: number;
  impactInProductionLine: ImpactInProductionLine;
  defaultAction: DefaultAction;
}

export type EquipmentsResponse = EquipmentResource[];
