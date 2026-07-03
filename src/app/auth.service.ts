import { Injectable, Service, signal } from '@angular/core';
import { single } from 'rxjs';


@Injectable({ providedIn: "root" })
export class AuthService {
    isloggedIn = signal(false)
    constructor() {
        const isLogged = localStorage.getItem('login') === 'true';
        this.isloggedIn.set(isLogged);
    }
    login(username: string, password: string) {
        //console.log(username)
        //console.log(password)
        localStorage.setItem('logins', 'true');
        if (username == "admin" && password == "123") {

            this.isloggedIn.set(true)
            localStorage.setItem('login', 'true')
            return true
        }
        else {
            return false
        }
    }
    logout() {
        this.isloggedIn.set(false)
        localStorage.removeItem('login')
    }
    checkSession(): boolean {
        const result = localStorage.getItem('login') === 'true'
        //console.log(result)
        return result
    }

}
