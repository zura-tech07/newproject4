import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService, Train } from '../services/api/api.component';
import { BookingStateService, SelectedSeatInfo } from '../services/booking-state/booking-state.component';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent implements OnInit {

  train: Train | null = null;

  selectedSeats: SelectedSeatInfo[] = [];
  passengers: any[] = [];

  email = '';
  phone = '';

  submitting = false;
  showError = false;

  constructor(
    private bookingState: BookingStateService,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {

    this.train = this.bookingState.chosenTrain;

    if (!this.train) {
      this.router.navigate(['/']);
      return;
    }
  }

  proceed() {

    const valid =
      this.email &&
      this.phone &&
      this.passengers.every(p => p.name && p.surname && p.idNumber);

    if (!valid || this.selectedSeats.length === 0) {
      this.showError = true;
      return;
    }

    const config = {
      trainId: this.train!.id,
      date: new Date().toISOString(),
      email: this.email,
      phoneNumber: this.phone,
      people: this.passengers.map((p, i) => ({
        seatId: this.selectedSeats[i].seat.seatId,
        name: p.name,
        surname: p.surname,
        idNumber: p.idNumber,
        status: 'active',
        payoutCompleted: false
      }))
    };

    this.submitting = true;

    this.apiService.registerTicket(config).subscribe({
      next: (ticket: any) => {

        this.bookingState.setRegisteredTicket(ticket);
        this.bookingState.setSelectedSeats(this.selectedSeats);

        this.submitting = false;

        this.router.navigate(['/payment']);
      },
      error: () => {
        this.submitting = false;
        this.showError = true;
      }
    });
  }
}