import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-create-item',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './create-item.html',
  styleUrl: './create-item.css'
})
export class CreateItem {

  private apiUrl = 'https://infr3120-fall26-project.onrender.com/home/create';

  item = {
    reportedBy: '',
    itemName: '',
    description: '',
    lastSeen: '',
    date: '',
    contact: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  // POST new item to the backend when form is submitted
  createItem(): void {
    this.http.post(this.apiUrl, this.item).subscribe({
      next: () => {
        this.router.navigate(['/list-items']); // Go back to list after saving
      },
      error: (err) => console.error('Error creating item:', err)
    });
  }
}
