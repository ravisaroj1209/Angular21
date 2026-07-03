import { Component, signal } from '@angular/core';
import { Product } from '../../services/product';
import { CommonModule, ɵnormalizeQueryParams } from '@angular/common';
import { QueryFlags } from '@angular/compiler';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-page',
  imports: [CommonModule,RouterLink],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {
  constructor(private productSevice:Product,private route:Router){}
   getAllProduct = signal<any[]>([])
     getSingleProductData = signal<any>(null)
  ngOnInit(){
    this.productSevice.getProductDetails().subscribe(data=>{
    
      this.getAllProduct.set(data.products)
        //console.log(this.getAllProduct())
    })
  }
    GetsingleProductDetails(val:String)
    {
const product = this.getAllProduct().find((item:any)=>item.id===val);
this.getSingleProductData.set(product);
    }

    
  }

