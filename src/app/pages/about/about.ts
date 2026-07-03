import { Component, Query, signal } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";



@Component({
    selector:'app-about',
    imports:[],
    templateUrl:'./about.html',
    styleUrl:'./about.css',
})
export class about{

constructor(public Activeroute:ActivatedRoute,public rounte:Router){}

userDetails=signal([
    {id:3,name:"ravi"},
    { id:2,name:"saroj"},
    { id:4,name:"saro1"},
])

filteredUsers = signal<any[]>([]);

ngOnInit()
{
    this.Activeroute.queryParams.subscribe((para)=>{
           const id = Number(para['id']);
        this.filteredUsers.set(this.userDetails().filter(it => it.id === id))
        console.log(this.filteredUsers())
        
    })
}

}