import { Component, EventEmitter, Input, output, Output, signal } from "@angular/core";
import { single } from "rxjs";
import { Router } from '@angular/router';
import { routes } from "../../app.routes";
import { AuthService } from "../../auth.service";

@Component({
  selector: "app-login",
  templateUrl: "./login.html",
  styleUrl: "./login.css",

})
export class login {
  constructor(private router: Router, private auth: AuthService) { }
  islogin = signal(false)
  userid = signal('');
  password = signal('');
  errorMessage = signal('');
  loignfn() {
    const result=this.auth.login(this.userid(), this.password())
    if (result)
    //if (this.userid() == "admin" && this.password() == "123") 
    {
      this.islogin.set(true);
      this.errorMessage.set('')
      this.router.navigate(['/welcome'])

    }
    else {
      this.islogin.set(false)
      this.errorMessage.set("invalid credetials")
    }
  }

}