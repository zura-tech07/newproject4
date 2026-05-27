import { Injectable } from '@angular/core';
import { Train, Ticket } from '../api/api.component';

export interface SelectedSeatInfo {
  seat: any;
  vagon: any;
}

@Injectable({
  providedIn: 'root'
})
export class BookingStateService {

  chosenTrain: Train | null = null;
  registeredTicket: Ticket | null = null;
  selectedSeats: SelectedSeatInfo[] = [];

  searchParams: { from: string; to: string; date: string } | null = null;
  confirmedTicket: Ticket | null | undefined;
  creditCardInfo: any;
  selectedDeparture: any;

  setChosenTrain(train: Train) {
    this.chosenTrain = train;
  }

  setRegisteredTicket(ticket: Ticket) {
    this.registeredTicket = ticket;
  }

  setSelectedSeats(seats: SelectedSeatInfo[]) {
    this.selectedSeats = seats;
  }

  setSearchParams(params: { from: string; to: string; date: string }) {
    this.searchParams = params;
  }

  clear() {
    this.chosenTrain = null;
    this.registeredTicket = null;
    this.selectedSeats = [];
    this.searchParams = null;
  }
}