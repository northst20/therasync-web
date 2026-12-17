import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface ClinicalNote {
  id: string;
  appointmentId: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  createdAtUtc: string;
}

export interface NoteBody {
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

@Injectable({ providedIn: 'root' })
export class ClinicalNoteService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/clinicalnotes`;

  getByAppointment(appointmentId: string): Observable<ClinicalNote> {
    return this.http.get<ClinicalNote>(`${this.url}/appointment/${appointmentId}`);
  }

  create(appointmentId: string, body: NoteBody): Observable<ClinicalNote> {
    return this.http.post<ClinicalNote>(`${this.url}/${appointmentId}/notes`, body);
  }

  update(noteId: string, body: NoteBody): Observable<ClinicalNote> {
    return this.http.put<ClinicalNote>(`${this.url}/${noteId}`, body);
  }
}

