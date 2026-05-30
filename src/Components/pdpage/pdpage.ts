import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../../Services/products';

@Component({
  selector: 'app-pdpage',
  imports: [],
  templateUrl: './pdpage.html',
  styleUrl: './pdpage.scss',
})
export class PDPage implements OnInit {
  productId: string | null = null;
  ProductData: any | null = null;
  constructor(private route: ActivatedRoute, private productService: Products) {
    console.log('PDP Constructor called'); // Debug log
  }

  ngOnInit(): void {
    console.log('PDP Component initialized'); // Debug log
    this.productId = this.route.snapshot.paramMap.get('id');
    console.log('Product ID:', this.productId);
    // this.getSpificproduct(this.productId);
    if (this.productId) {
      this.getSpificproduct(this.productId);
    }
    // Debug log
  }
  getSpificproduct(productId: string) {
    this.productService.getProduct(productId).subscribe((speficProduct: any) => {
      this.ProductData = speficProduct;
    })

  }

}
