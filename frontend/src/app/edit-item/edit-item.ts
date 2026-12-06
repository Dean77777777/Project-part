import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-edit-item',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './edit-item.html'
})
export class EditItemComponent implements OnInit {

  // Exact Render link for loading and updating a single lost item
  private apiUrl = 'https://backend-1-xs0e.onrender.com/items/edit';
  itemId: string = '';

  item: any = {
    reportedBy: '',
    itemName: '',
    description: '',
    lastSeen: '',
    date: '',
    contact: ''
  };

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  // Loads the item's existing details into the form when the Edit page opens
  ngOnInit(): void {
    this.itemId = this.route.snapshot.paramMap.get('id') || '';

    if (this.itemId) {
      this.http.get<any>(`${this.apiUrl}/${this.itemId}`, { withCredentials: true }).subscribe({
        next: (data) => {
          this.item = data;
        },
        error: (err) => console.error('Error loading item:', err)
      });
    }
  }

  // Saves the edited item when the Update button is clicked
  updateItem(): void {
    this.http.put(`${this.apiUrl}/${this.itemId}`, this.item, { withCredentials: true }).subscribe({
      next: () => {
        this.router.navigate(['/list-items']);
      },
      error: (err) => console.error('Error updating item:', err)
    });
  }
}

