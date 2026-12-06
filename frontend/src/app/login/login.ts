import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html'
})
export class LoginComponent {

  // Holds the username and password typed into the login form
  user = {
    username: '',
    password: ''
  };

  errorMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  // Runs when the Login form is submitted
  login(): void {
    this.http.post<any>(
      'https://infr3120-fall26-project.onrender.com/login',
      this.user,
      { withCredentials: true }
    ).subscribe({
      next: (res) => {
        if (res.success) {
          // Save user info so app.ts knows the user is logged in and updates the navbar
          localStorage.setItem('user', JSON.stringify(res.user));
          this.router.navigate(['/list-items']); // Redirect to Lost Items on success
        }
      },
      error: (err) => {
        console.error('Login failed:', err);
        this.errorMessage = 'Invalid username or password';
        alert(this.errorMessage);
      }
    });
  }
}
