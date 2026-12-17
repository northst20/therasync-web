import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PatientsListComponent } from './patients-list.component';
import { AppointmentsComponent } from './appointments.component';

@Component({
  imports: [RouterOutlet, PatientsListComponent, AppointmentsComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('therasync-web');
}
