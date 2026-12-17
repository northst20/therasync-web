import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface Appointment {
  id: string;
  startTimeUtc: string;
  endTimeUtc: string;
  status: string;
  reason: string;
  patientId: string;
  patientName: string;
  providerId: string;
  providerName: string;
  providerSpecialty: string;
}

export interface NewAppointment {
  patientId: string;
  providerId: string;
  startTimeUtc: string;
  endTimeUtc: string;
  reason: string;
}

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/appointments`;

  getAll(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(this.url);
  }
  create(a: NewAppointment): Observable<unknown> {
    return this.http.post(this.url, a);
  }
  complete(id: string): Observable<unknown> {
    return this.http.put(`${this.url}/${id}/complete`, {});
  }
  cancel(id: string): Observable<unknown> {
    return this.http.put(`${this.url}/${id}/cancel`, {});
  }
}
