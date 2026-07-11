import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Cart } from '../../Services/cart';

interface NavTab {
  label: string;
  route: string;
  showBadge?: boolean;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  isMenuOpen = false;
  protected readonly cart = inject(Cart);

  tabs: NavTab[] = [
    { label: 'Home', route: '/' },
    { label: 'Products', route: '/products' },
    { label: 'Category', route: '/categories' },
    { label: 'Deals', route: '/delas' },
    { label: 'Cart', route: '/cart', showBadge: true },
    { label: 'User', route: '/user-info' },
  ];

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
