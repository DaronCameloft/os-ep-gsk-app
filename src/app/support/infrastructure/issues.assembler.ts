import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
import {Issues} from '../domain/model/issues.entity';
import {IssuesResource, IssuesResponse} from './issues.response';

export class IssuesAssembler implements BaseAssembler<Issues, IssuesResource, IssuesResponse> {
  toEntitiesFromResponse(response: IssuesResponse): Issues[] {
    return response.map((resource) => this.toEntityFromResource(resource));
  }

  toEntityFromResource(resource: IssuesResource): Issues {
    return new Issues(
      resource.id,
      resource.equipmentId,
      resource.issueType,
      resource.registeredAt,
      resource.status
    );
  }

  toResourceFromEntity(entity: Issues): IssuesResource {
    return {
      id: entity.id,
      equipmentId: entity.equipmentId,
      issueType: entity.issueType,
      registeredAt: entity.registeredAt,
      status: entity.status
    };
  }

}
