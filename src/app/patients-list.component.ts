import { Component, OnInit, inject, signal } from '@angular/core';
import { Patient, PatientService } from './patient.service';
import { PatientFormComponent } from './patient-form.component';

@Component({
  selector: 'app-patients-list',
  imports: [PatientFormComponent],
  template: `
    <app-patient-form (created)="load()" />


    <h2>Patients</h2>
    @if (error()) {
      <p>{{ error() }}</p>
    }
    @for (p of patients(); track p.id) {
      <p>{{ p.firstName }} {{ p.lastName }} — {{ p.email }}</p>
    } @empty {
      <p>No patients yet.</p>
    }
  `,
})

export class PatientsListComponent implements OnInit {
  private patientService = inject(PatientService);
  patients = signal<Patient[]>([]);
  error = signal<string | null>(null);

  ngOnInit() {
    this.load();
  }

  load() {
    this.patientService.getAll().subscribe({
      next: (data) => this.patients.set(data),
      error: (err) => {
        this.error.set('Could not load patients. Is the API running?');
      },
    });
  }
}
