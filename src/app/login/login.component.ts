import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PatientServiceService } from '../patient-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder, 
    private service: PatientServiceService,
    private router: Router
  ){
    
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

   
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
  }

  ngOnInit() {
  
    this.loginForm.reset();
  }

  onSubmit(){
    if(this.loginForm.valid){
      this.service.login(this.loginForm.value).subscribe({
        next: (res:any)=>{
          alert(res.message);   
          console.log(res.user);

          this.router.navigate(['/dashboard']);

         
          this.loginForm.reset();
        },
        error: (err:any)=>{
          alert(err.error.message);  
          this.loginForm.get('password')?.reset();
        }
      });
    } else {
      alert("Form Invalid");
    }
  }
}