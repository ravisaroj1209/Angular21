import { CommonModule, ɵnormalizeQueryParams } from "@angular/common";
import { Component, ViewChild, ViewContainerRef } from "@angular/core";
import { RouterLink, RouterOutlet, ɵEmptyOutletComponent } from "@angular/router";
import { Childheader } from "../childheader/childheader";
import { Userdetails } from "../userdetails/userdetails";
import { FormControl, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from "@angular/forms";
import { validate } from "@angular/forms/signals";
import { EMPTY } from "rxjs";

@Component({
    selector: 'app-home',
    imports: [RouterLink, Childheader, ReactiveFormsModule, RouterOutlet, Userdetails, ɵEmptyOutletComponent, CommonModule, ɵInternalFormsSharedModule],
    templateUrl: './home.html',
    styleUrl: './home.css',
})
export class home {
    @ViewChild("Udata", { read: ViewContainerRef })
    container: ViewContainerRef | undefined

    async loaduserdetails() {
        this.container?.clear()
        const { Userdetails } = await import('../userdetails/userdetails')
        this.container?.createComponent(Userdetails)
    }
    userform = new FormGroup(
        {
            name: new FormControl("", [Validators.required]),
            age: new FormControl(0, [Validators.required, Validators.max(50), Validators.min(20), Validators.pattern('^[0-9]+$')]),
            groupname: new FormControl(''),
            email: new FormControl('', [Validators.required, Validators.email])
        });
    get Uname() {
        return this.userform.get('name')
    }
    get Uemail() {
        return this.userform.get('email')
    }
    get Uage() {
        return this.userform.get('age')
    }
    login() {
        console.log(this.userform.value)
    }
    reset() {
        this.userform.setValue({
            name: '',
            age: 0,
            groupname: '',
            email: ''
        });
        //this.userform.reset()

    }
    oninputset(event: any) {

        const input = event.target as HTMLInputElement;
          let value = input.value;
       // console.log(value)
        value = value.replace(/^0+(\d)/, '$1');
        this.userform.get('age')?.setValue(Number(value), { emitEvent: false });
    }
}