import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { PatientServiceService } from '../patient-service.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule],
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent implements OnInit {

  appointmentForm!: FormGroup;

  appointments: any[] = [];
  filteredAppointments: any[] = [];

  searchText: string = '';

  constructor(private fb: FormBuilder, private patientService: PatientServiceService) {}

  ngOnInit(): void {

    this.appointmentForm = this.fb.group({
      patient_id: ['', Validators.required],
      appointment_date: ['', Validators.required],
      appointment_time: ['', Validators.required],
      status: ['', [Validators.required, Validators.minLength(3)]]
    });

    this.loadAppointments();
  }

  loadAppointments(): void {
    this.patientService.getAppointments()
      .subscribe(
        (res: any) => {
          this.appointments = res;
          this.filteredAppointments = res;
        },
        (err: any) => {
          console.error("Failed to fetch appointments:", err);
          this.appointments = [];
          this.filteredAppointments = [];
        }
      );
  }

  addAppointment(): void {

    if (this.appointmentForm.invalid) {
      this.appointmentForm.markAllAsTouched();
      return;
    }

    this.patientService.addAppointment(this.appointmentForm.value)
      .subscribe(
        (res: any) => {
          alert(res.message || "Appointment Added Successfully");
          this.appointmentForm.reset();
          this.loadAppointments();
        },
        (err: any) => {
          console.error("Failed to add appointment:", err);
          alert("Failed to add appointment");
        }
      );
  }

  
  applyFilter(): void {

    const search = this.searchText.toLowerCase();

    this.filteredAppointments = this.appointments.filter(a =>
      a.patient_name.toLowerCase().includes(search) ||
      a.disease.toLowerCase().includes(search) ||
      a.doctor_name.toLowerCase().includes(search) ||
      (a.appointment_date + '').toLowerCase().includes(search) ||
      (a.appointment_time + '').toLowerCase().includes(search) ||
      a.status.toLowerCase().includes(search)
    );
  }

}