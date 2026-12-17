import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface Provider {
  id: string;
  fullName: string;
  specialty: string;
  email: string;
  licenseNumber: string;
}

@Injectable({ providedIn: 'root' })
export class ProviderService {
  private http = inject(HttpClient);

  getAll(): Observable<Provider[]> {
    return this.http.get<Provider[]>(`${environment.apiUrl}/providers`)
  }
}
