import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Seat {
  seatId: string;
  number: string;
  price: number;
  isOccupied: boolean;
  vagonId: number;
}

export interface Vagon {
  id: number;
  trainId: number;
  trainNumber: number;
  name: string;
  seats: Seat[];
  
}

export interface Train {
  id: number;
  number: number;
  name: string;
  date: string;
  from: string;
  to: string;
  departure: string;
  arrive: string;
  departureId: number;
  vagons: Vagon[];
}

export interface Departure {
  id: number;
  source: string;
  destination: string;
  date: string;
  trains: Train[];
}

export interface PersonDto {
  seatId: string;
  name: string;
  surname: string;
  idNumber: string;
  status: string;
  payoutCompleted: boolean;
}

export interface Person {
  id: number;
  ticketId: string;
  seat: Seat;
  name: string;
  surname: string;
  idNumber: string;
  status: string;
  payoutCompleted: boolean;
}

export interface Ticket {
  id: string;
  phone: string;
  email: string;
  date: string;
  ticketPrice: number;
  trainID: number;
  confirmed: boolean;
  train: Train;
  persons: Person[];
}

export interface RegisterTicketConfig {
  trainId: number;
  date: string;
  email: string;
  phoneNumber: string;
  people: PersonDto[];
}



@Injectable({
  providedIn: 'root'
})
export class ApiService {
  getAllTrains() {
    throw new Error('Method not implemented.');
  }
  private baseUrl = 'https://railway.stepprojects.ge/api';

  constructor(private http: HttpClient) {}

  getDeparture(from: string, to: string, date: string): Observable<Departure[]> {
    const params = new HttpParams()
      .set('from', from)
      .set('to', to)
      .set('date', date);
    return this.http.get<Departure[]>(`${this.baseUrl}/getdeparture`, { params });
  }

  getTrainById(id: number): Observable<Train> {
    return this.http.get<Train>(`${this.baseUrl}/trains/${id}`);
  }

  getVagonById(id: number): Observable<Vagon> {
    return this.http.get<Vagon>(`${this.baseUrl}/getvagon/${id}`);
  }

registerTicket(config: RegisterTicketConfig): Observable<any> {
  return this.http.post(`${this.baseUrl}/tickets/register`, config, {
    observe: 'response',
    responseType: 'text'
  }).pipe(
    map((response: any) => {
      const text = response.body ?? '';
      const match = text.match(/:[a-f0-9-]{36}/);
      const id = match ? match[0].replace(':', '') : '';
      return { id };
    })
  );
}

  checkTicketStatus(ticketId: string): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.baseUrl}/tickets/checkstatus/${ticketId}`);
  }

  confirmTicket(ticketId: string): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.baseUrl}/tickets/confirm/${ticketId}`);
  }

  cancelTicket(ticketId: string): Observable<Ticket> {
    return this.http.delete<Ticket>(`${this.baseUrl}/tickets/cancel/${ticketId}`);
  }
}








