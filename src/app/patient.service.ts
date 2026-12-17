import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  email: string;
  phoneNumber: string;
  insuranceProvider: string;
  insurancePolicyNumber: string;
}

@Injectable({ providedIn: 'root' })
export class PatientService {
  private http = inject(HttpClient);

  getAll(): Observable<Patient[]> {
    return this.http.get<Patient[]>(`${environment.apiUrl}/patients`);
  }

  create(patient: Omit<Patient, 'id'>): Observable<Patient> {
    return this.http.post<Patient>(`${environment.apiUrl}/patients`, patient);
  }
}
