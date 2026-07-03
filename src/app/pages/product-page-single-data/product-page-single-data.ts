import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../services/product';

@Component({
  selector: 'app-product-page-single-data',
  imports: [],
  templateUrl: './product-page-single-data.html',
  styleUrl: './product-page-single-data.css',
})
export class ProductPageSingleData {
bindSingleProduct = signal<any | null>(null);


  constructor(private route: ActivatedRoute, protected productApi: Product) { }
  ngOnInit() {
const product_id=this.route.snapshot.paramMap.get('id')
console.log(product_id)
// this.route.params.subscribe(x => {
// //console.log(x)
//       const id = Number(x['id']);
//       this.productApi.getProductDetails().subscribe(products => {

//         const productt = products.products.find((p: any) => p.id === id);

//         this.bindSingleProduct.set(productt);
//         //console.log(this.bindSingleProduct())

//       })

//     })



    this.route.queryParams.subscribe(x => {
//console.log(x)
      const id = Number(x['id']);
      this.productApi.getProductDetails().subscribe(products => {

        const productt = products.products.find((p: any) => p.id === id);

        this.bindSingleProduct.set(productt);
        //console.log(this.bindSingleProduct())

      })

    })


  }
}
