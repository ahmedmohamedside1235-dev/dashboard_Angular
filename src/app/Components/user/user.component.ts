import { Component, inject, signal } from '@angular/core';
import { UserServices } from '../../Service/user-services';
import { UserLoginModel } from '../../models/userLogin.model';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss',
})
export class UserComponent {
  private userService = inject(UserServices);
  public user = this.userService.getUser();
}
