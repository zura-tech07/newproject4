

import { Component } from '@angular/core';
import { ApiService, Ticket } from '../services/api/api.component';

@Component({
  selector: 'app-check-ticket',
  templateUrl: './check-ticket.component.html',
  standalone: false,
  styleUrls: ['./check-ticket.component.css']
})
export class CheckTicketComponent {
  ticketId = '';
  ticket: Ticket | null = null;
  loading = false;
  cancelling = false;
  notFound = false;
  cancelled = false;

  constructor(private apiService: ApiService) {}

  check() {
    if (!this.ticketId) return;
    this.loading = true;
    this.notFound = false;
    this.cancelled = false;
    this.ticket = null;

    this.apiService.checkTicketStatus(this.ticketId).subscribe({
      next: (t: any) => { this.ticket = t; this.loading = false; },
      error: () => { this.notFound = true; this.loading = false; }
    });
  }

  confirmCancel() {
    if (!this.ticket || !confirm('დარწმუნებული ხართ, რომ გსურთ ბილეთის გაუქმება?')) return;
    this.cancelling = true;
    this.apiService.cancelTicket(this.ticket.id).subscribe({
      next: () => { this.cancelled = true; this.ticket = null; this.cancelling = false; },
      error: () => { this.cancelled = true; this.ticket = null; this.cancelling = false; }
    });
  }

  print() { window.print(); }
}