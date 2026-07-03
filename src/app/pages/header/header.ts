import { Component, signal,OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink,RouterLink,RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  islogin = signal(false);
  constructor(public auth:AuthService){}
//   ngOnInit()
//   {
//     const check=this.auth.checkSession()
// this.islogin.set(check)
// console.log(check)

  //}
}
