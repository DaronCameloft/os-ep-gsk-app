import {BaseResource} from '../../shared/infrastructure/base-response';
import {IssueType, Status} from '../domain/model/issues.entity';

export interface IssuesResource extends BaseResource {
  id: number;
  equipmentId: number;
  issueType: IssueType;
  registeredAt: string;
  status: Status;
}

export type IssuesResponse = IssuesResource[];
