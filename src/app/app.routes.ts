import { Routes } from '@angular/router';
import { Home } from './components/day2/home/home';
import { About } from './components/day2/about/about';
import { Contact } from './components/day2/contact/contact';
import { Day1 } from './components/day1/day1';

export const routes: Routes = [
  { path: 'home', component: Home },
  {path:'day1',component:Day1},
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: '', redirectTo: 'home', pathMatch: 'full' }
];
