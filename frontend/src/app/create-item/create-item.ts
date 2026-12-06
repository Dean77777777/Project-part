import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-create-item',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './create-item.html',
  styleUrl: './create-item.css'
})
export class CreateItem {

  private apiUrl = 'https://backend-1-xs0e.onrender.com/items/create';

  item = {
    reportedBy: '',
    itemName: '',
    description: '',
    lastSeen: '',
    date: '',
    contact: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  // POST new item to the backend with logged-in user header
  createItem(): void {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const headers = new HttpHeaders({ 'x-user-id': user.id || '' });

    this.http.post(this.apiUrl, this.item, { headers, withCredentials: true }).subscribe({
      next: () => {
        this.router.navigate(['/list-items']); // Go back to list after saving
      },
      error: (err) => {
        console.error('Error creating item:', err);
        alert('Error creating item: ' + (err.error?.message || err.status));
      }
    });
  }
}

