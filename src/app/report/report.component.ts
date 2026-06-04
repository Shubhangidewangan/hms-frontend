import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.css']
})
export class ReportComponent {

  patientsByDate: any[] = [];
  appointmentsByDate: any[] = [];
  diseaseData: any[] = [];
  patientReport: any[] = [];

  patientId: any;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getPatientsByDate();
    this.getAppointmentsByDate();
    this.getDiseaseData();
  }

  getPatientsByDate() {
    this.http.get('http://localhost:3000/report/patients-by-date')
      .subscribe((res: any) => this.patientsByDate = res);
  }

  getAppointmentsByDate() {
    this.http.get('http://localhost:3000/report/appointments-by-date')
      .subscribe((res: any) => this.appointmentsByDate = res);
  }

  getDiseaseData() {
    this.http.get('http://localhost:3000/report/disease-count')
      .subscribe((res: any) => this.diseaseData = res);
  }

  getPatientReport() {
    this.http.get(`http://localhost:3000/report/patient/${this.patientId}`)
      .subscribe((res: any) => this.patientReport = res);
  }
}