import { Routes } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { home } from './pages/home/home';
import { about } from './pages/about/about';
//import { login } from './pages/login/login';
import { Profile } from './pages/profile/profile';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { authGuard } from './auth-guard';
import { Logout } from './pages/logout/logout';
import { ProductPage } from './pages/product-page/product-page';
import { ProductPageSingleData } from './pages/product-page-single-data/product-page-single-data';
//import { Welcome2 } from './pages/welcome2/welcome2';
//import { Welcome3 } from './pages/welcome3/welcome3';
//import { Welcome4 } from './pages/welcome4/welcome4';
//import { Welcome5 } from './pages/welcome5/welcome5';

export const routes: Routes = [
    { path: "", //component: login
loadComponent:()=>import('./pages/login/login').then(x=>x.login),
     },
    { path: "home",
        // component: home 
        loadComponent:()=>import('./pages/home/home').then(x=>x.home)
         ,children:[
        {path:'' ,loadComponent:()=>import('./pages/welcome2/welcome2').then(x=>x.Welcome2)//component:Welcome2

        },
        {path:"welcome2" ,loadComponent:()=>import('./pages/welcome2/welcome2').then(x=>x.Welcome2)//component:Welcome2
            ,children:[
            {path:'',loadComponent:()=>import('./pages/welcome4/welcome4').then(x=>x.Welcome4),},//component:Welcome4},
            {path:'welcome4',//component:Welcome4
                loadComponent:()=>import('./pages/welcome4/welcome4').then(x=>x.Welcome4),},
            {path:'welcome5',//component:Welcome5
                loadComponent:()=>import('./pages/welcome5/welcome5').then(x=>x.Welcome5),},
        ]},
        { path: "welcome3",loadComponent:()=>import('./pages/welcome3/welcome3').then(x=>x.Welcome3),}, //component: Welcome3 },
    ] },
    
   { path: "about", component: about ,canActivate:[authGuard]},
    { path: "welcome", component: Welcome ,canActivate:[authGuard]},
    { path: "product", component: ProductPage ,canActivate:[authGuard]},
    { path: "singleProductDetail/:id", component: ProductPageSingleData ,canActivate:[authGuard]},
    { path: "singleProductDetail", component: ProductPageSingleData ,canActivate:[authGuard]},
    { path: "logout", component: Logout },
    { path: "profile", component: Profile,canActivate:[authGuard] },// normal open 
    { path: "profile/:id", component: Profile ,canActivate:[authGuard]}, /// open only query parameter defied
    //{path:"**",component:PageNotFound},
    { path: "**", redirectTo: '' },


];
