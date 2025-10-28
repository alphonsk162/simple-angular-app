// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-user-form',
//   imports: [],
//   templateUrl: './user-form.component.html',
//   styleUrl: './user-form.component.css'
// })
// export class UserFormComponent {

// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css'
})
export class UserFormComponent {
  userForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    // Create form with validation
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      console.log('Form Data:', this.userForm.value);
      this.submitted = true;
      
      // Reset form after 2 seconds
      setTimeout(() => {
        this.userForm.reset();
        this.submitted = false;
      }, 2000);
    }
  }

  // Helper method to check errors
  hasError(fieldName: string, errorType: string): boolean {
    const field = this.userForm.get(fieldName);
    return !!(field && field.hasError(errorType) && field.touched);
  }
}
