import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { appInfo } from '../../data/app-info';
import { FormGroup, FormControl, Validators } from '@angular/forms';
@Component({
  selector: 'app-user-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-login.html',
  styleUrl: './user-login.css',
})
export class UserLogin {
   appInfo=appInfo;

   loginForm = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(10), Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });
  submit() {
    if (this.loginForm.valid) {
      const username = this.loginForm.get('username')?.value;
      const password = this.loginForm.get('password')?.value;
      console.log('Username:', username);
      console.log('Password:', password);
    }else {
      console.log('Form is invalid');
    }
  }
}




