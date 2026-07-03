import { Component } from '@angular/core';
import { AuthService } from '../../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  imports: [],
  templateUrl: './logout.html',
  styleUrl: './logout.css',
})
export class Logout {
  constructor(protected auth: AuthService, public route: Router) { }
  ngOnInit() {
    this.auth.logout();
    this.route.navigate(['login'])
  }

}
