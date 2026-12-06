import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html'
})
export class RegisterComponent {

  user = {
    username: '',
    fullName: '',
    email: '',
    password: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  register(): void {
    this.http.post<any>(
      'https://onrender.com',
      this.user,
      { withCredentials: true }
    ).subscribe({
      next: (res) => {
        if (res.success) {
          alert('Account Created! Please log in with your username.');
          this.router.navigate(['/login']);
        }
      },
      error: (err) => {
        console.error('Registration failed:', err);
        alert(err.error?.message || 'Registration failed');
      }
    });
  }
}
