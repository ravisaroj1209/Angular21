import { Component, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EMPTY } from 'rxjs';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  constructor(public route:ActivatedRoute){}
inputid=signal(0)
  userdetails=signal([
    {id:1,name:"ravi"},
    {id:2,name:"saroj"},
    {id:4,name:"saroj"},
    {id:5,name:"saroj"},
  ])
  filterRecord=signal<any[]>([])
ngOnInit()
{
  this.route.params.subscribe((para)=>{
    
    const id=para['id']
    console.log(id);
    this.filterRecord.set(
      this.userdetails().filter(x=>x.id==id)
    )
  })

}
getdetail(nu:any)
{
  const id=Number(nu.target.value)
this.filterRecord.set(
      this.userdetails().filter(x=>x.id==id)
    )
}

}
