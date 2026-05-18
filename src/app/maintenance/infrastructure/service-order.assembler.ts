import {ServiceOrderResource, ServiceOrdersResponse} from './service-orders.response';
import {ServiceOrders} from '../domain/model/service-orders.entity';
import {BaseAssembler} from '../../shared/infrastructure/base-assembler';

export class ServiceOrderAssembler implements BaseAssembler<ServiceOrders, ServiceOrderResource, ServiceOrdersResponse> {
  toEntitiesFromResponse(response: ServiceOrdersResponse): ServiceOrders[] {
    return response.map((resource) => this.toEntityFromResource(resource));
  }

toEntityFromResource(resource: ServiceOrderResource): ServiceOrders {
  return new ServiceOrders(
    resource.id,
    resource.equipmentId,
    resource.issueId,
    resource.neededAction,
    resource.priority,
    resource.registeredAt,
    resource.completedAt,
  );
}

toResourceFromEntity(entity: ServiceOrders): ServiceOrderResource {
  return {
    id: entity.id,
    equipmentId: entity.equipmentId,
    issueId: entity.issueId,
    neededAction: entity.neededAction,
    priority: entity.priority,
    registeredAt: entity.registeredAt,
    completedAt: entity.completedAt,
  };
}

}
