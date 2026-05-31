import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavTab {
  label: string;
  route: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  tabs: NavTab[] = [
    { label: 'Home', route: '/' },
    { label: 'Products', route: '/products' },
    { label: 'Category', route: '/categories' },
    { label: 'Deals', route: '/delas' },
    { label: 'User', route: '/user-info' },
  ];
}
