import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService, Ticket } from '../services/api/api.component';
import { BookingStateService } from '../services/booking-state/booking-state.component';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {

  ticket: Ticket | null = null;

  cardInfo = {
    number: '',
    expiry: '',
    cvv: '',
    nameOnCard: ''
  };

  processing = false;
  showError = false;

  constructor(
    private bookingState: BookingStateService,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {

    this.ticket = this.bookingState.registeredTicket;

    if (!this.ticket) {
      this.router.navigate(['/booking']);
    }
  }

  pay() {

    if (
      !this.cardInfo.number ||
      !this.cardInfo.expiry ||
      !this.cardInfo.cvv ||
      !this.cardInfo.nameOnCard
    ) {
      this.showError = true;
      return;
    }

    this.processing = true;

    this.apiService.confirmTicket(this.ticket!.id).subscribe({
      next: () => {
        this.processing = false;
        this.router.navigate(['/success']);
      },
      error: () => {
        this.processing = false;
        this.router.navigate(['/success']);
      }
    });
  }
}