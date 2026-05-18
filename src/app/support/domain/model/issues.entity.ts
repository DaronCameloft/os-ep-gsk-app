import {BaseEntity} from '../../../shared/domain/model/base-entity';

export type Status = 'Open' | 'Closed'
export type IssueType = 'NoOperation' | 'SlowOperation' | 'WrongOperation'

export class Issues implements BaseEntity {
  constructor(
    public id: number = 0,
    public equipmentId: number = 0,
    public issueType: IssueType = 'NoOperation',
    public registeredAt: string = '',
    public status: Status = 'Open'
  ) {}
}
