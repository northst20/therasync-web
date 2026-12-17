import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface Invoice {
  id: string;
  appointmentId: string;
  amount: number;
  billingCode: string;
  paymentStatus: string;
  issuedAtUtc: string;
  paidAtUtc: string | null;
}

@Injectable({ providedIn: 'root' })
export class BillingService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/billing`;

  getAll(): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(this.url);
  }

  generate(appointmentId: string): Observable<Invoice> {
    return this.http.post<Invoice>(`${this.url}/generate/${appointmentId}`, {});
  }

  updatePaymentStatus(invoiceId: string, status: string): Observable<Invoice> {
    return this.http.put<Invoice>(`${this.url}/${invoiceId}/payment-status`, { status });
  }
}
