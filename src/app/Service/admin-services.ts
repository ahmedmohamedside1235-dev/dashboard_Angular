import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { UserModel } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AdminServices {
  public http = inject(HttpClient);
  private URl = "https://semicode.tech/api/v1/dashboard/admins";

  public getAdminsData():Observable<UserModel[]> {
    return this.http.get<UserModel[]>(this.URl);
  }
}
