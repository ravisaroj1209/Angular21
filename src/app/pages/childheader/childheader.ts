import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from "@angular/router";
import { Welcome2 } from '../welcome2/welcome2';
import { Welcome3 } from '../welcome3/welcome3';

@Component({
  selector: 'app-childheader',
  imports: [RouterLink,RouterOutlet],
  templateUrl: './childheader.html',
  styleUrl: './childheader.css',
})
export class Childheader {}
