import { Component, inject, signal } from '@angular/core';
import { CardsComponent } from "../cards/cards.component";
import { AdminServices } from '../../Service/admin-services';
import { UserModel } from '../../models/user.model';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-admins',
  imports: [CardsComponent],
  templateUrl: './admins.component.html',
  styleUrl: './admins.component.scss',
})
export class AdminsComponent{
  private adminsService = inject(AdminServices);
  public admins = toSignal(this.adminsService.getAdminsData(), { initialValue: [] });
  public addAdmin(){}
}