import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PatientServiceService {
 baseUrl = "https://hms-backend-o212.onrender.com";

  constructor(private http: HttpClient) { }

  // ✅ FIXED
  addPatient(data:any){
    return this.http.post(this.baseUrl + "/add-patient", data);
  }

  getPatients(){
    return this.http.get(this.baseUrl + "/patients");
  }

  getPatientById(id:any){
    return this.http.get(this.baseUrl + "/patients/" + id);
  }

  updatePatient(id: any, data: any) {
  return this.http.put(`${this.baseUrl}/patients/${id}`, data);
}

deletePatient(id: any) {
  return this.http.delete(`${this.baseUrl}/patients/${id}`);
}

  login(data:any){
    return this.http.post(this.baseUrl + "/login", data);
  }

  signup(data:any){
    return this.http.post(this.baseUrl + "/patients_signup", data);
  }

  // ✅ FIXED
  addAppointment(data: any) {
    return this.http.post(this.baseUrl + "/add-appointment", data);
  }

  getAppointments() {
    return this.http.get(this.baseUrl + "/appointments");
  }
}