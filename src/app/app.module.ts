import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ProductComponent } from './products/products.components';
import { Product2Component } from './product2/product2.component';
import {  EventComponent} from './event/event.component';
import { Product3Component } from './product3/product3.component';
import {  UserComponent } from './user/user.component';
import { User2Component  } from './user2/user2.component';
import { User3Component } from './user3/user3.component';
import {  User4Component } from './user4/user4.component';
import {  User5Component } from './user5/user5.component';
import { User6Component } from './user6/user6.component';



@NgModule({
  declarations: [
    AppComponent,
    ProductComponent,
    Product2Component,
    EventComponent,
    Product3Component,
    UserComponent,
    User2Component,
    User3Component,
     User4Component,
    User5Component,
    User6Component
   
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
