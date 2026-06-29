import { Component, inject } from '@angular/core';
import { CardsComponent } from "../cards/cards.component";
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { ClientServices } from '../../Service/client-services';

@Component({
  selector: 'app-clients',
  imports: [CardsComponent],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss',
})
export class ClientsComponent {
  private clientService = inject(ClientServices);
  public clients = toSignal(this.clientService.getClients(), { initialValue: [] });
  public addClient(){}
}
