import {environment} from '../../../environments/environments';
import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {ServiceOrders} from '../domain/model/service-orders.entity';
import {ServiceOrderResource, ServiceOrdersResponse} from './service-orders.response';
import {ServiceOrderAssembler} from './service-order.assembler';
import {HttpClient} from '@angular/common/http';

const endpointUrl =
  `${environment.platformProviderApiBaseUrl}${environment.platformProviderServiceOrdersEndpointPath}`

export class ServiceOrdersEndpoint
extends BaseApiEndpoint<ServiceOrders, ServiceOrderResource, ServiceOrdersResponse, ServiceOrderAssembler>{

  constructor(http: HttpClient) {
    super(http, endpointUrl, new ServiceOrderAssembler());
  }

}
