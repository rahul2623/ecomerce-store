import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Products, StrProduct } from '../../Services/products';
import { Cart } from '../../Services/cart';

@Component({
  selector: 'app-plpage',
  imports: [],
  templateUrl: './plpage.html',
  styleUrl: './plpage.scss',
})
export class PLPage implements OnInit {
  productListArray: StrProduct[] = [];
  productAvilabe: boolean = false;

  private cart = inject(Cart);

  constructor(
    private ProductReq: Products,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getProductList();
  }

  getProductList() {
    this.ProductReq.getproducts().subscribe((myproducts) => {
      this.productListArray = myproducts;
      this.productAvilabe = true;
    });
  }

  navigateToPDP(product: StrProduct) {
    console.log('Navigating to PDP with ID:', product.id); // Debug log
    this.router.navigate(['/products', product.id]).then((success) => {
      console.log('Navigation success:', success); // Debug log
    });
  }

  addToCart(product: StrProduct, event: Event) {
    event.stopPropagation();
    this.cart.addToCart(product);
  }
}
