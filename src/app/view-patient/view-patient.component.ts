import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientServiceService } from '../patient-service.service';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-view-patient',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxPaginationModule],
  templateUrl: './view-patient.component.html',
  styleUrls: ['./view-patient.component.css']
})
export class ViewPatientComponent {

  patients: any[] = [];
  filteredPatients: any[] = [];

  p: number = 1;
  searchText: string = '';

  constructor(
    private service: PatientServiceService,
    private router: Router
  ) {
    this.loadPatients();
  }

  loadPatients() {
    this.service.getPatients().subscribe((res: any) => {
      this.patients = res;
      this.filteredPatients = res;
    });
  }

  applyFilter() {
    const search = this.searchText.toLowerCase();

    this.filteredPatients = this.patients.filter(patient =>
      patient.patient_id?.toString().includes(search) ||
      patient.patient_name?.toLowerCase().includes(search) ||
      patient.age?.toString().includes(search) ||
      patient.disease?.toLowerCase().includes(search) ||
      patient.doctor_name?.toLowerCase().includes(search) ||
      patient.admit_date?.toLowerCase().includes(search)
    );

    this.p = 1;
  }

  deletePatient(id: any) {

  this.service.deletePatient(id).subscribe({
    next: () => {
      alert("Deleted Successfully");
      this.loadPatients();
    },
    error: (err) => {
      console.log(err);
      alert("Delete Failed");
    }
  });

}

  // ✅ FIXED
  goToUpdate(patient: any) {

  this.router.navigate(['/update-patient'], {
    state: { patientData: patient }
  });

}
}