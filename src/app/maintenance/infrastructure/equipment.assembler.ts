import {EquipmentResource, EquipmentsResponse} from './equipments.response';
import {Equipments} from '../domain/model/equipments.entity';
import {BaseAssembler} from '../../shared/infrastructure/base-assembler';


export class EquipmentAssembler implements BaseAssembler<Equipments, EquipmentResource, EquipmentsResponse>{
  toEntitiesFromResponse(response: EquipmentsResponse): Equipments[]{
    return response.map((resource) => this.toEntityFromResource(resource));
  }

  toEntityFromResource(resource: EquipmentResource): Equipments {
    return new Equipments(
      resource.id,
      resource.name,
      resource.costPerHour,
      resource.impactInProductionLine,
      resource.defaultAction,
    );
  }

  toResourceFromEntity(entity: Equipments): EquipmentResource {
    return {
      id: entity.id,
      name: entity.name,
      costPerHour: entity.costPerHour,
      impactInProductionLine: entity.impactInProductionLine,
      defaultAction: entity.defaultAction,
    }
  }
}
