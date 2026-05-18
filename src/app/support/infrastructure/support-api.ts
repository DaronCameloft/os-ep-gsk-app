import {Injectable} from '@angular/core';
import {BaseApi} from '../../shared/infrastructure/base-api';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Issues} from '../domain/model/issues.entity';
import {IssuesApiEndpoint} from './issues-api-endpoint';

@Injectable({providedIn: 'root'})

export class SupportApi  extends BaseApi {
  private issuesApiEndpoint: IssuesApiEndpoint

  constructor(private http: HttpClient) {
    super();
    this.issuesApiEndpoint = new IssuesApiEndpoint(this.http)
  }

  getIssues(): Observable<Issues[]> {
    return this.issuesApiEndpoint.getAll();
  }

  createIssue(issue: Issues): Observable<Issues> {
    return this.issuesApiEndpoint.create(issue);
  }
}
