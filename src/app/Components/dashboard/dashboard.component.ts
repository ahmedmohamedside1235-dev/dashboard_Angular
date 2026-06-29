import { Component } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { UserComponent } from '../user/user.component';
import { AdminsComponent } from '../admins/admins.component';
import { ClientsComponent } from '../clients/clients.component';
import { ProductsComponent } from '../products/products.component';

@Component({
  selector: 'app-dashboard',
  imports: [NavbarComponent, UserComponent, AdminsComponent, ClientsComponent, ProductsComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {}
