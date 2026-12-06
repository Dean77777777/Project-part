import { Routes } from '@angular/router';
import { EditItemComponent } from './edit-item/edit-item';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { Listitems } from './list-items/list-items';
import { CreateItem } from './create-item/create-item';

export const routes: Routes = [
  { path: '', redirectTo: 'list-items', pathMatch: 'full' }, // Loads Lost Items by default instead of login
  { path: 'home', redirectTo: 'list-items', pathMatch: 'full' }, // Clicking Home opens Lost Items
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'list-items', component: Listitems },
  { path: 'create', component: CreateItem },
  { path: 'edit/:id', component: EditItemComponent }
];
