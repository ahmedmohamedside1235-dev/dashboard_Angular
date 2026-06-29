import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserModel } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class ClientServices {
  public http = inject(HttpClient);
  private URL = "https://semicode.tech/api/v1/dashboard/clients";

  public getClients():Observable<UserModel[]> {
    return this.http.get<UserModel[]>(this.URL);
  }
}
