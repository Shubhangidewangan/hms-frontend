import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AddPatientComponent } from './add-patient/add-patient.component';
import { ViewPatientComponent } from './view-patient/view-patient.component';
import { HomepageComponent } from './homepage/homepage.component';
import { UpdateComponent } from './update/update.component';
import { DeleteComponent } from './delete/delete.component';
import { LoginComponent } from './login/login.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { ReportComponent } from './report/report.component';

export const routes: Routes = [
    {path : '', component:HomepageComponent},
    {path : 'dashboard', component:DashboardComponent},
    {path : 'add-patient', component:AddPatientComponent},
    {path : 'view-patient', component:ViewPatientComponent},
    {path:"update-patient",component:UpdateComponent},
    {path:"delete-patient",component:DeleteComponent},
    {path:"login", component:LoginComponent},
    {path:"sign-up",component:SignUpComponent},
    {path:"appointment",component:AppointmentComponent},
     { path: 'report', component: ReportComponent }
    
    


];
