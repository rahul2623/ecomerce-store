import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Products } from '../../Services/products';

@Component({
  selector: 'app-plpage',
  imports: [],
  templateUrl: './plpage.html',
  styleUrl: './plpage.scss',
})
export class PLPage implements OnInit {
  productListArray: any[] = [];
  productAvilabe: boolean = false;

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

  navigateToPDP(product: any) {
    console.log('Navigating to PDP with ID:', product.id); // Debug log
    this.router.navigate(['/pdp', product.id]).then(success => {
      console.log('Navigation success:', success); // Debug log
    });
  }
}
