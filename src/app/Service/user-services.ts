import { Injectable } from '@angular/core';
import { UserLoginModel } from '../models/userLogin.model';

@Injectable({
  providedIn: 'root',
})
export class UserServices {
  public user: UserLoginModel = {
    name: ' Ahmed Mohamed',
    email: 'Matya032@gmail.com',
    gender: 'Male',
    password: '123456'
  }

  public getUser() :UserLoginModel{
    return this.user;
  }
}
