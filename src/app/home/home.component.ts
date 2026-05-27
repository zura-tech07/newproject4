import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService, Train } from '../services/api/api.component';
import { BookingStateService } from '../services/booking-state/booking-state.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  trains: Train[] = [];
  loading = false;

  constructor(
    private apiService: ApiService,
    private bookingState: BookingStateService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadTrains();
  }

  loadTrains() {

    this.loading = true;

    const trains$ = (this.apiService as any).getAllTrains();

    if (trains$ && typeof trains$.subscribe === 'function') {
      trains$.subscribe({
        next: (data: Train[]) => {
          this.trains = data;
          this.loading = false;
        },
        error: (err: any) => {
          console.log('ERROR loading trains', err);
          this.loading = false;
        }
      });
    } else {
      console.log('ERROR loading trains: getAllTrains did not return an observable');
      this.loading = false;
    }
  }

  selectTrain(train: Train) {

    console.log('SELECT TRAIN:', train);

    this.bookingState.setChosenTrain(train);

    this.router.navigate(['/booking']);
  }
}