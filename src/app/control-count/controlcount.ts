import { Component } from "@angular/core";
import { counter } from "../store/counter";

@Component({
    selector:'app-control-count',
    imports:[],
    templateUrl:'./controlcount.html',
})
export class controlcount{
constructor(public stateCounter:counter){}
}