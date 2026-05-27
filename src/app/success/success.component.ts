
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookingStateService } from '../services/booking-state/booking-state.component';

type CreditCardInfo = any;
import { Ticket } from '../services/api/api.component';

@Component({
  selector: 'app-success',
  templateUrl: './success.component.html',
  standalone: false,
  styleUrls: ['./success.component.css']
})
export class SuccessComponent implements OnInit {
  ticket: Ticket | null = null;
  cardInfo: CreditCardInfo | null = null;
  today = new Date().toLocaleDateString('ka-GE');

  constructor(
    private bookingState: BookingStateService,
    private router: Router
  ) {}

  ngOnInit() {
    this.ticket = this.bookingState.confirmedTicket ?? this.bookingState.registeredTicket;
    this.cardInfo = this.bookingState.creditCardInfo;
    if (!this.ticket) { this.router.navigate(['/']); return; }
  }

  print() { window.print(); }
}