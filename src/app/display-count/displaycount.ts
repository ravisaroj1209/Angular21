import { Component } from "@angular/core";
import { count } from "rxjs";
import { counter } from "../store/counter";

@Component({
    selector:'app-displaycount',
    imports:[],
    templateUrl:'./displaycount.html',

})
export class displaycount{
    constructor(public statedisplay:counter){}

}