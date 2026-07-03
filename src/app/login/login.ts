import { Component, EventEmitter, Input, output, Output } from "@angular/core";

@Component({
    selector:"app-login",
    templateUrl:"./login.html",
    styleUrl:"./login.css"
})
export class login
{
@Input() userNamenew:string |undefined
@Input() usernew:string |undefined
@Output() deleteUser=new EventEmitter();


desl(name:string)
{
    

    this.deleteUser.emit(name)
}

}