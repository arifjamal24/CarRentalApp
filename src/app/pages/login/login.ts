import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginobj: any = {
    username: '',
    password: ''
  }

  router = inject(Router);

  onLogin() {
    if(this.loginobj.username == 'admin' && this.loginobj.password == '12345'){
      this.router.navigateByUrl('/dashboard')
    } else {
      alert("Wrong credential")
    }
  }
}
