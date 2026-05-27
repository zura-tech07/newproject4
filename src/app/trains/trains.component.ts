
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BookingStateService } from '../services/booking-state/booking-state.component';
import { Train } from '../services/api/api.component';

@Component({
  selector: 'app-trains',
  templateUrl: './trains.component.html',
  standalone: false,
  styleUrls: ['./trains.component.css']
})
export class TrainsComponent implements OnInit {
  trains: Train[] = [];
  loading = false;
  searchParams: { from: string; to: string; date: string } | null = null;

  constructor(
    private bookingState: BookingStateService,
    private router: Router
  ) {}


  ngOnInit() {
  this.searchParams = this.bookingState.searchParams;
  if (!this.searchParams) { this.router.navigate(['/']); return; }

  const dep = this.bookingState.selectedDeparture;
  this.trains = dep?.trains ?? [];
}


  selectTrain(train: Train) {
    this.bookingState.setChosenTrain(train);
    this.router.navigate(['/booking']);
  }

  goBack() { this.router.navigate(['/']); }
}
