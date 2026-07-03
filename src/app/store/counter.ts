import { Injectable, signal } from "@angular/core";
import { single } from "rxjs";

@Injectable({
    providedIn:'root',
})
export class counter{
    count=signal(0)
    reset()
    {
        this.count.set(0)
    }
    increase()
    {
        this.count.update(x=>x+1)
    }
    decrease()
    {
        if(this.count()>0)
        this.count.update(x=>x-1)
    }

}