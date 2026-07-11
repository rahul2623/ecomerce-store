import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Cart } from '../../Services/cart';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class CartPage {
  protected readonly cart = inject(Cart);

  increase(productId: number, currentQty: number) {
    this.cart.updateQuantity(productId, currentQty + 1);
  }

  decrease(productId: number, currentQty: number) {
    this.cart.updateQuantity(productId, currentQty - 1);
  }

  remove(productId: number) {
    this.cart.removeFromCart(productId);
  }

  clear() {
    this.cart.clearCart();
  }
}
