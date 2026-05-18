import {BaseEntity} from '../../../shared/domain/model/base-entity';

export type ImpactInProductionLine = 'None' | 'Partial' | 'Total'
export type DefaultAction = 'Repair' | 'Replace'

export class Equipments implements BaseEntity {
  constructor(
    public id: number = 0,
    public name: string = '',
    public costPerHour: number = 0,
    public impactInProductionLine: ImpactInProductionLine = 'None',
    public defaultAction: DefaultAction = 'Repair'
  ) {}
}
