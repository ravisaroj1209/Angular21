import { Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { single } from 'rxjs';
import { login } from './login/login';
import { Welcome } from './welcome/welcome';
import { controlcount } from './control-count/controlcount';
import { displaycount } from './display-count/displaycount';
import { CommonModule } from '@angular/common';
import { TrimtextPipe } from './custom-pipe/trimtext-pipe';
import { CurrencyConverterPipe } from './custom-pipe/currency-converter-pipe';
import { Header } from './pages/header/header';
import { about } from "./pages/about/about";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, login, Welcome, displaycount, controlcount, CommonModule, TrimtextPipe, CurrencyConverterPipe,
    RouterLink, Header, about],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  today=signal(new Date)
  protected readonly title = signal('angular');
  data = signal('ravi saroj')
  selectata = signal('ravi saro1')
  selectataValue = signal('')
  age = 20

  counter: WritableSignal<number> = signal<number>(0);
  updatefn(event: Event) {
    const eve = event.target as HTMLInputElement;
    this.data.set(eve.value);


  }
  changfnd(event: Event) {
    const eve = event.target as HTMLSelectElement;
    console.log(eve.value);
    console.log(eve.options[eve.selectedIndex].text);

    this.selectata.set(eve.value);
    this.selectataValue.set(eve.options[eve.selectedIndex].text);
    //const value = (event.target as HTMLSelectElement).value;
    //this.selectataValue.set(value);
    //console.log(value);


  }

  reset() {
    console.log('reset')
    this.counter.set(0);
  }
  increase() {
    this.counter.set(this.counter() + 1);
  }
  decrease() {
    if (this.counter() > 0) {
      this.counter.update((val) => val - 1);
    }

  }

  ///login rule conditional
  islogin = signal(false)
  handlelogin(status: boolean) {
    this.islogin.set(status);
  }

  isshow = signal(false);

  /// 
  status = signal('notstarted')
  selecteddata = this.status;

  handleselect(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.status.set(value);
  }

  //for loop with array

  users = signal(["anil", "vijay", "kishan"])
  userDetails = signal([
    { id: 4, name: "ravi", mobile: 123 },
    { id: 5, name: "kishan", mobile: 1234 },
    { id: 6, name: "manoj", mobile: 1234 },
    { id: 7, name: "vijay", mobile: 1234 },
    { id: 8, name: "ajay", mobile: 1234 },
  ])


  //switch case
  isswitch = signal('started')

  //
  userdata = signal({
    name: "ravi",
    email: "saroj@gmail.com"
  })
  userdataupdate(key: string, val: string) {
    console.log(key)
    console.log(val)
    if (key == 'name')
      this.userdata.update((item) => ({ ...item, name: val }))
    if (key == 'email')
      this.userdata.update((item) => ({ ...item, email: val }))
  }

  userid = signal('');
  password = signal('');
  errorMessage = signal('');
  loignfn() {

    if (this.userid() == "admin" && this.password() == "123") {
      this.islogin.set(true);
      this.errorMessage.set('')
      //this.route.navigate(['/welcome']);
    }
    else {
      this.islogin.set(false)
      this.errorMessage.set("invalid credetials")
    }
  }

  username_ = signal('ravi')
  get uName() {
    return this.username_();
  }
  set uName(val: string) {
    this.username_.set(val);
  }
  userde_ = signal(
    {
      email: "ravi.saroj@coforge.com",
      userid_: 2323
    }
  )

  get userDe() {
    return this.userde_().email
  }
  set userDe(val: string) {
    this.userde_.update((item) => ({ ...item, email: val }))
  }

  // to do list

  items = signal([
    { id: 0, itemName_: "pen" }
  ]);
  itemName = signal('')
  additem() {
if(this.itemName()!="")
{
this.items.update((item)=>([
  ...item,{id:this.items().length,itemName_:this.itemName()}
]))

}

  }
delete(id:number)
{
this.items.update((item)=>item.filter((ites)=>ites.id!=id))
}
newuser=signal('')
 details=signal(['ravi','kihan'])

 addnewitem()
 {
 
  this.details.update((item)=>{
    if(item.toString().toLowerCase().trim().includes(this.newuser().trim().toLowerCase()))
     // if(item.includes(this.newuser().toString()))
    {
console.log("entry already exists")
return item;
    }
    else{
return [...item,this.newuser()];
console.log(this.details)
    }
    
  });
 }
 deleteuser(name:string)
 {
  //console.log(name+"hello")
  this.details.update((data)=>data.filter((item)=>item!=name))
 }

//  custom piper

userValue=signal("this is the value of computer")
currencyValue=signal(100)

showall()
{
  this.userValue
}


isSession=signal(false)

loginSetSession()
{
  this.isSession.set(true)
}

}
