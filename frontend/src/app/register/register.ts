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

  // Matches [(ngModel)] in register.html
  user = {
    fullName: '',
    email: '',
    username: '',
    password: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  register(): void {
    // Map fullName -> displayName so Mongoose validation succeeds
    const payload = {
      username: this.user.username,
      displayName: this.user.fullName,
      email: this.user.email,
      password: this.user.password
    };

    this.http.post<any>(
      'https://backend-1-xs0e.onrender.com/register',
      payload,
      { withCredentials: true }
    ).subscribe({
      next: (res) => {
        if (res.success) {
          alert('Account Created!');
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
