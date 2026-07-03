import { Component } from '@angular/core';
import { Childheader2 } from '../childheader2/childheader2';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-welcome2',
  imports: [Childheader2,RouterOutlet],
  templateUrl: './welcome2.html',
  styleUrl: './welcome2.css',
})
export class Welcome2 {}
