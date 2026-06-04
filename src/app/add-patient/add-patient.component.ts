import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { PatientServiceService } from '../patient-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-patient',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-patient.component.html',
  styleUrls: ['./add-patient.component.css']
})
export class AddPatientComponent {

  calculatedAge: number = 0;

  doctors: string[] = ['Dr. Sharma', 'Dr. Verma', 'Dr. Gupta'];
  diseases: string[] = ['Fever', 'Cold', 'Diabetes', 'Cancer'];

  constructor(private service: PatientServiceService) {}

  // ✅ DOB → AGE
  calculateAge(dob: string) {
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    this.calculatedAge = age;
  }

  // ✅ ADD PATIENT
  addPatient(form: NgForm) {

    if (form.invalid) {
      Object.values(form.controls).forEach(control => {
        control.markAsTouched();
      });
      return;
    }

    const data = {
      ...form.value,
      age: this.calculatedAge
    };

    this.service.addPatient(data).subscribe({
      next: () => {
        alert('✅ Patient added successfully!');
        form.resetForm();
        this.calculatedAge = 0;
      },
      error: (err) => {
        if (err.error.message === 'Patient already added') {
          alert('⚠️ Patient already added!');
        } else {
          alert('❌ Error adding patient');
        }
      }
    });
  }
}