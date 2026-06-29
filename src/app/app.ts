import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./Components/navbar/navbar.component";
import { UserComponent } from "./Components/user/user.component";
import { AdminsComponent } from "./Components/admins/admins.component";
import { ClientsComponent } from "./Components/clients/clients.component";
import { ProductsComponent } from "./Components/products/products.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dashboard');
}
