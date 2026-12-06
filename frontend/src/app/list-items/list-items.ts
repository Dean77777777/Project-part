import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-list-items',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './list-items.html'
})
export class Listitems implements OnInit {

  private apiUrl = 'https://backend-1-xs0e.onrender.com/items';
  itemList: any[] = [];

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.getItems();
  }
// must be logged in to view lost items
  isLoggedIn(): boolean {
  return localStorage.getItem('user') !== null;
}
// GET all lost items from MongoDB via Render
  getItems(): void {
    this.http.get<any[]>(this.apiUrl, { withCredentials: true }).subscribe({
      next: (data) => {
        this.itemList = data;
        this.cdr.detectChanges(); // Forces the table to render the items immediately
      },
      error: (err) => console.error('Error loading items:', err)
    });
  }

  // DELETE item when "Found" button is clicked
  foundItem(id: string): void {
    if (confirm('Are you sure this item was found?')) {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const headers = new HttpHeaders({ 'x-user-id': user.id || '' });

      this.http.delete(`${this.apiUrl}/delete/${id}`, { headers, withCredentials: true }).subscribe({
        next: () => {
          this.itemList = this.itemList.filter(item => item._id !== id);
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error deleting item:', err)
      });
    }
  }
}

