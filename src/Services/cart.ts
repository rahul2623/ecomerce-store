import { Injectable, computed, signal } from '@angular/core';
import { StrProduct } from './products';

export interface CartItem {
  product: StrProduct;
  quantity: number;
}

const STORAGE_KEY = 'ecomerce-store.cart';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private readonly _items = signal<CartItem[]>(this.loadFromStorage());

  readonly items = this._items.asReadonly();
  readonly itemCount = computed(() =>
    this._items().reduce((sum, item) => sum + item.quantity, 0)
  );
  readonly subtotal = computed(() =>
    this._items().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
  );

  addToCart(product: StrProduct, quantity: number = 1): void {
    const current = this._items();
    const existing = current.find((item) => item.product.id === product.id);

    if (existing) {
      this._items.set(
        current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      this._items.set([...current, { product, quantity }]);
    }

    this.persist();
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    this._items.set(
      this._items().map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
    this.persist();
  }

  removeFromCart(productId: number): void {
    this._items.set(
      this._items().filter((item) => item.product.id !== productId)
    );
    this.persist();
  }

  clearCart(): void {
    this._items.set([]);
    this.persist();
  }

  private loadFromStorage(): CartItem[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  private persist(): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this._items()));
    } catch {
      // storage may be unavailable (private mode, quota); skip silently
    }
  }
}
