import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClinicalNote, ClinicalNoteService } from './clinical-note.service';
import { errorMessage } from './error-message';

@Component({
  selector: 'app-clinical-note',
  imports: [FormsModule],
  template: `
    @if (loading()) {
      <p>Loading note…</p>
    } @else {
      @if (showForm()) {
        <form (ngSubmit)="save()">
          <textarea name="subjective" [(ngModel)]="model.subjective" placeholder="Subjective" required></textarea>
          <textarea name="objective" [(ngModel)]="model.objective" placeholder="Objective" required></textarea>
          <textarea name="assessment" [(ngModel)]="model.assessment" placeholder="Assessment" required></textarea>
          <textarea name="plan" [(ngModel)]="model.plan" placeholder="Plan" required></textarea>
          <button type="submit">Save note</button>
          @if (note()) {
            <button type="button" (click)="editing.set(false)">Cancel</button>
          }
        </form>
      } @else {
        @if (note(); as n) {
          <div>
            <p><strong>Subjective:</strong> {{ n.subjective }}</p>
            <p><strong>Objective:</strong> {{ n.objective }}</p>
            <p><strong>Assessment:</strong> {{ n.assessment }}</p>
            <p><strong>Plan:</strong> {{ n.plan }}</p>
            <button type="button" (click)="startEdit()">Edit</button>
          </div>
        }
      }
    }
    @if (error()) {
      <p>{{ error() }}</p>
    }
  `,
})
export class ClinicalNoteComponent implements OnInit {
  private noteService = inject(ClinicalNoteService);

  appointmentId = input.required<string>();

  note = signal<ClinicalNote | null>(null);
  loading = signal(true);
  editing = signal(false);
  error = signal<string | null>(null);
  showForm = computed(() => !this.note() || this.editing());

  model = { subjective: '', objective: '', assessment: '', plan: '' };

  ngOnInit() {
    this.noteService.getByAppointment(this.appointmentId()).subscribe({
      next: (n) => {
        this.note.set(n);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        if (err.status !== 404) this.error.set(errorMessage(err));
      },
    });
  }

  startEdit() {
    const n = this.note();
    if (!n) return;
    this.model = {
      subjective: n.subjective,
      objective: n.objective,
      assessment: n.assessment,
      plan: n.plan,
    };
    this.editing.set(true);
  }

  save() {
    this.error.set(null);
    const n = this.note();
    const request = n
      ? this.noteService.update(n.id, this.model)
      : this.noteService.create(this.appointmentId(), this.model);
    request.subscribe({
      next: (saved) => {
        this.note.set(saved);
        this.editing.set(false);
      },
      error: (err) => this.error.set(errorMessage(err)),
    });
  }
}
