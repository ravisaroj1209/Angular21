import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-userdetails',
  imports: [],
  templateUrl: './userdetails.html',
  styleUrl: './userdetails.css',
})
export class Userdetails {
  data=signal('this is user name and email')
  getuserdata()
  {
    
  }
}
