import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  template: `
    <h2>Admin Login</h2>

    <input [(ngModel)]="username" placeholder="Username"><br><br>
    <input [(ngModel)]="password" placeholder="Password" type="password"><br><br>

    <button (click)="login()">Login</button>

    <p>{{ message }}</p>
  `
})
export class LoginComponent {

  username = '';
  password = '';
  message = '';

  constructor(private http: HttpClient) {}

  login() {
    this.http.post<any>('http://localhost:3000/api/login', {
      username: this.username,
      password: this.password
    }).subscribe({
      next: res => {
        localStorage.setItem('token', res.token);
        this.message = 'Login successful';
      },
      error: () => {
        this.message = 'Login failed';
      }
    });
  }
}