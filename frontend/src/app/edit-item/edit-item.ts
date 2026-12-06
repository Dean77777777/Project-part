import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-edit-item',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './edit-item.html',
  styleUrl: './edit-item.css'
})
export class EditItemComponent implements OnInit {

  // 1. Initialize 'item' with empty values so the HTML form doesn't crash on load
  item: any = {
    reportedBy: '',
    itemName: '',
    description: '',
    lastSeen: '',
    date: '',
    contact: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router
    // Inject your item service here, e.g., private itemService: ItemService
  ) {}

  ngOnInit(): void {
    // 2. Grab the ':id' from the URL (matches 'edit/:id' in app.routes.ts)
    const id = this.route.snapshot.paramMap.get('id');

    // 3. Fetch the item from your backend and overwrite 'this.item'
    if (id) {
      // Example:
      // this.itemService.getItemById(id).subscribe((data) => {
      //   this.item = data;
      // });
    }
  }
}

