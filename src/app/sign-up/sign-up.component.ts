import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PatientServiceService } from '../patient-service.service';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent {

  signupForm: FormGroup;

  // File variables
  photoFile: File | null = null;
  documentFile: File | null = null;
  photoError: string = '';
  documentError: string = '';

  constructor(private fb: FormBuilder, private service: PatientServiceService) {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      gender: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(1), Validators.max(120)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatch });
  }

  // Password Match Validator
  passwordMatch(form: FormGroup){
    const pass = form.get('password')?.value;
    const confirm = form.get('confirmPassword')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  // DOB → Age Calculation
  calculateAge(event: any) {
    const dob = new Date(event.target.value);
    const today = new Date();

    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }

    this.signupForm.patchValue({ age: age });
  }

  // File selection
  onFileSelect(event: any, type: 'photo' | 'document') {
    const file = event.target.files[0];
    if (!file) return;

    // Max 2MB check
    if (file.size > 2 * 1024 * 1024) {
      if(type === 'photo') this.photoError = "Photo must be < 2MB";
      if(type === 'document') this.documentError = "Document must be < 2MB";
      return;
    }

    if(type === 'photo') {
      this.photoFile = file;
      this.photoError = '';
    } else {
      this.documentFile = file;
      this.documentError = '';
    }
  }

  // Submit
  onSubmit(){
    if(this.signupForm.valid){
      const formData = new FormData();

      // Append form fields
      Object.keys(this.signupForm.value).forEach(key => {
        formData.append(key, this.signupForm.value[key]);
      });

      // Append files
      if(this.photoFile) formData.append('photo', this.photoFile);
      if(this.documentFile) formData.append('document', this.documentFile);

      this.service.signup(formData).subscribe({
        next: (res:any)=>{
          alert(res.message);
          this.signupForm.reset();
          this.photoFile = null;
          this.documentFile = null;
        },
        error: (err)=>{
          alert("Signup Failed");
          console.log(err);
        }
      });

    } else {
      alert("Form Invalid");
    }
  }
}