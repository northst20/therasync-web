import { Component, OnInit, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Appointment, AppointmentService } from './appointment.service';
import { Invoice, BillingService } from './billing.service';
import { Patient, PatientService } from './patient.service';
import { Provider, ProviderService } from './provider.service';
import { errorMessage } from './error-message';
import { ClinicalNoteComponent } from './clinical-note.component';


@Component({
  selector: 'app-appointments',
  imports: [FormsModule, DatePipe, CurrencyPipe, ClinicalNoteComponent],
  template: `
    <h2>Appointments </h2>
    <form (ngSubmit)="create()">
      <select name="patientId" [(ngModel)]="model.patientId" required>
        <option value="" disabled>Select patient</option>
        @for (p of patients(); track p.id) {
          <option [value]="p.id">{{ p.firstName }} {{ p.lastName }}</option>
        }
      </select>
      <select name="providerId" [(ngModel)]="model.providerId" required>
        <option value="" disabled>Select provider</option>
        @for (pr of providers(); track pr.id) {
          <option [value]="pr.id">{{ pr.fullName }} ({{ pr.specialty }})</option>
        }
      </select>
      <input name="start" type="datetime-local" [(ngModel)]="model.start" required />
      <input name="end" type="datetime-local" [(ngModel)]="model.end" required />
      <input name="reason" [(ngModel)]="model.reason" placeholder="Reason" required />
      <button type="submit">Create</button>
    </form>

    @if (message()) {
      <p>{{ message() }}</p>
    }

    @for (a of appointments(); track a.id) {
      <p>
        {{ a.startTimeUtc | date: 'short' }} — {{ a.patientName }} with {{ a.providerName }}
        ({{ a.reason }}) — {{ a.status }}
        @if (a.status === 'Scheduled') {
          <button type="button" (click)="complete(a.id)">Complete</button>
          <button type="button" (click)="cancel(a.id)">Cancel</button>
        }
        @if (a.status === 'Completed') {
          <button type="button" (click)="toggleNote(a.id)">Notes</button>
          @if (invoiceFor(a.id); as inv) {
            — Invoice {{ inv.amount | currency }} ({{ inv.paymentStatus }})
            @if (inv.paymentStatus !== 'Paid') {
              <button type="button" (click)="markPaid(inv.id)">Mark as paid</button>
            }
          } @else {
            <button type="button" (click)="generateInvoice(a.id)">Generate invoice</button>
          }
        }
      </p>
      @if (openNoteId() === a.id) {
        <app-clinical-note [appointmentId]="a.id" />
      }
    } @empty {
      <p>No appointments yet.</p>
    }
    `,
})
export class AppointmentsComponent implements OnInit {
  private appointmentService = inject(AppointmentService);
  private patientService = inject(PatientService);
  private providerService = inject(ProviderService);
  private billingService = inject(BillingService);

  appointments = signal<Appointment[]>([]);
  patients = signal<Patient[]>([]);
  providers = signal<Provider[]>([]);
  invoices = signal<Invoice[]>([]);
  message = signal<string | null>(null);
  openNoteId = signal<string | null>(null);

  model = { patientId: '', providerId: '', start: '', end: '', reason: '' };

  ngOnInit() {
    this.patientService.getAll().subscribe((d) => this.patients.set(d));
    this.providerService.getAll().subscribe((d) => this.providers.set(d));
    this.refresh();
  }

  refresh() {
    this.appointmentService.getAll().subscribe((d) => this.appointments.set(d));
    this.billingService.getAll().subscribe((d) => this.invoices.set(d));
  }

  invoiceFor(appointmentId: string) {
    return this.invoices().find((i) => i.appointmentId === appointmentId);
  }

  toggleNote(id: string) {
    this.openNoteId.set(this.openNoteId() === id ? null : id);
  }

  create() {
    this.run(
      this.appointmentService.create({
        patientId: this.model.patientId,
        providerId: this.model.providerId,
        startTimeUtc: new Date(this.model.start).toISOString(),
        endTimeUtc: new Date(this.model.end).toISOString(),
        reason: this.model.reason,
      }),
    );
  }

  complete(id: string) { this.run(this.appointmentService.complete(id)); }
  cancel(id: string) { this.run(this.appointmentService.cancel(id)); }
  generateInvoice(id: string) { this.run(this.billingService.generate(id)); }
  markPaid(invoiceId: string) { this.run(this.billingService.updatePaymentStatus(invoiceId, 'Paid')); }

  private run(action: Observable<unknown>) {
    this.message.set(null);
    action.subscribe({
      next: () => this.refresh(),
      error: (err) => this.message.set(errorMessage(err)),
    });
  }
  }
