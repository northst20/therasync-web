import { Component, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PatientService } from './patient.service';

@Component({
  selector: 'app-patient-form',
  imports: [FormsModule],
  template: `
    <h3>Add Patient</h3>
    <form (ngSubmit)="submit()">
      <input name="firstName" [(ngModel)]="model.firstName" placeholder="First Name" required />
      <input name="lastName" [(ngModel)]="model.lastName" placeholder="Last Name" required />
      <input name="dateOfBirth" type="date" [(ngModel)]="model.dateOfBirth" placeholder="model.dateOfBirth" required />
      <input name="email" type="email" [(ngModel)]="model.email" placeholder="Email" required />
      <input name="phoneNumber" [(ngModel)]="model.phoneNumber" placeholder="Phone" required />
      <input name="insuranceProvider" [(ngModel)]="model.insuranceProvider" placeholder="Insurance provider" required />
      <input name="insurancePolicyNumber" [(ngModel)]="model.insurancePolicyNumber" placeholder="Policy number" required />
      <button type="submit">Save</button>
    </form>
    @if (error()) {
      <p>{{ error() }}</p>
    }
  `,
})

export class PatientFormComponent {
  private patientService = inject(PatientService);
  created = output<void>();
  error = signal<string | null>(null);

  model = {
    firstName: '', lastName: '', dateOfBirth: '', email: '',
    phoneNumber: '', insuranceProvider: '', insurancePolicyNumber: ''
  };

  submit() {
    this.error.set(null);
    this.patientService.create(this.model).subscribe({
      next: () => {
        this.created.emit();
        this.model = {
          firstName: '', lastName: '', dateOfBirth: '', email: '',
          phoneNumber: '', insuranceProvider: '', insurancePolicyNumber: ''
        };
      },
      error: (err: any) => this.error.set(this.message(err)),
    });
  }

  private message(err: any): string {
    const body = err?.error;
    if (typeof body === 'string') return body;
    if (body?.errors) return (Object.values(body.errors).flat() as string[]).join(' ');
    return 'Could not save patient.';
  }
}
