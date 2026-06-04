import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PatientServiceService } from '../patient-service.service';

@Component({
  selector: 'app-update',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateComponent {

  patient: any = {};

  constructor(
    private service: PatientServiceService,
    private router: Router
  ) {

    const nav = history.state;

    this.patient = nav?.patientData || {};

    console.log("PATIENT LOADED:", this.patient);

    if (this.patient?.admit_date) {
      this.patient.admit_date = this.patient.admit_date.split('T')[0];
    }
  }

  updatePatient(data: any) {

  const id = data.id;   // ✅ ONLY THIS

  this.service.updatePatient(id, data).subscribe({
    next: () => {
      alert("Updated Successfully ✅");
      this.router.navigate(['/view-patient']);
    },
    error: (err) => {
      console.log(err);
      alert("Update Failed ❌");
    }
  });
}
}