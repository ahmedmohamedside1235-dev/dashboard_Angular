import { Component, input } from '@angular/core';
import { UserModel } from '../../models/user.model';

@Component({
  selector: 'app-cards',
  imports: [],
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.scss',
})
export class CardsComponent {
  public user = input.required<UserModel>();
  public typeUser = input.required<string>();
}
