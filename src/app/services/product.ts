import { HttpClient } from '@angular/common/http';
import {  Injectable, Service } from '@angular/core';
import { ProductResponse } from './projectInterface';


@Injectable({
 providedIn:'root'
})
export class Product {
    productgetApi="https://dummyjson.com/products"
    constructor(private productService:HttpClient){}

    getProductDetails()
    {
        return this.productService.get<any>(this.productgetApi)
    }
}
