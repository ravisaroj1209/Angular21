import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  imports: [],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {
constructor(private auth:AuthService,public route:Router){}
 logout() {    
    this.auth.logout();
    this.route.navigate(['login'])
   }


}
