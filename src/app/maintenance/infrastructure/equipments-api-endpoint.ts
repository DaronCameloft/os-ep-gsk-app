import {environment} from '../../../environments/environments';
import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {Equipments} from '../domain/model/equipments.entity';
import {EquipmentResource, EquipmentsResponse} from './equipments.response';
import {EquipmentAssembler} from './equipment.assembler';
import {HttpClient} from '@angular/common/http';

const endpointUrl = `${environment.platformProviderApiBaseUrl}${environment.platformProviderEquipmentsEndpointPath}`

export class EquipmentsApiEndpoint
  extends BaseApiEndpoint<Equipments, EquipmentResource, EquipmentsResponse, EquipmentAssembler> {

  constructor(http: HttpClient) {
    super(http, endpointUrl, new EquipmentAssembler());
  }

}
