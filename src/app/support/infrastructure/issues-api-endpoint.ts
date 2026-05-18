import {environment} from '../../../environments/environments';
import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {Issues} from '../domain/model/issues.entity';
import {IssuesResource, IssuesResponse} from './issues.response';
import {IssuesAssembler} from './issues.assembler';
import {HttpClient} from '@angular/common/http';

const endpointUrl =
  `${environment.platformProviderApiBaseUrl}${environment.platformProviderIssuesEndpointPath}`

export class IssuesApiEndpoint
  extends BaseApiEndpoint<Issues, IssuesResource, IssuesResponse, IssuesAssembler> {

  constructor(http: HttpClient) {
    super(http, endpointUrl, new IssuesAssembler());
  }

}
