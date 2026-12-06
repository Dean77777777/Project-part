import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html'
})
export class App {

  constructor(private http: HttpClient, private router: Router) {}

  // Checks if a user is currently logged in
  isLoggedIn(): boolean {
    return localStorage.getItem('user') !== null;
  }

  // Gets the logged-in user's name to show in the navbar
  getUsername(): string {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user).displayName || JSON.parse(user).username : '';
  }

  // Logs the user out on both the Render backend and Angular frontend
  logout(): void {
    this.http.get('https://infr3120-fall26-project.onrender.com/login', { withCredentials: true })
      .subscribe({
        next: () => {
          localStorage.removeItem('user');
          this.router.navigate(['/login']);
        },
        error: () => {
          localStorage.removeItem('user');
          this.router.navigate(['/login']);
        }
      });
  }
}
