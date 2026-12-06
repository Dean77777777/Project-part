import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-list-items',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list-items.html'
})
export class Listitems implements OnInit {

  // Change this URL to match your Express backend route
  private apiUrl = 'https://infr3120-fall26-project.onrender.com/items';
  itemList: any[] = [];

  constructor(private http: HttpClient) {}

  // Runs automatically when the page loads
  ngOnInit(): void {
    this.getItems();
  }

  // GET all lost items from the backend
  getItems(): void {
    this.http.get<any[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.itemList = data;
      },
      error: (err) => console.error('Error loading items:', err)
    });
  }

  // DELETE item when "Found" button is clicked
  foundItem(id: string): void {
    if (confirm('Are you sure this item was found?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe({
        next: () => {
          // Removes the item from the table right away
          this.itemList = this.itemList.filter(item => item._id !== id);
        },
        error: (err) => console.error('Error deleting item:', err)
      });
    }
  }
}
