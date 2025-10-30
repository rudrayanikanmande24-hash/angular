import { Component } from "@angular/core";

@Component({
    selector:'app-products',
    templateUrl:'./products.components.html',
    styleUrls:['./products.components.scss']
})
export class ProductComponent {
    public productName:string = 'Samsung M31'
    public productId:string='S-4567'

    userinfo={
        fname:'May',
        lname:'Doe',
        nativeplace:'Mumbai',
        profile:'FullstackDeveloper'
    }

    userInfo2 ={
        fname:'John',
        lname:'Doe',
        nativeplace:'Pune',
        profile:'MeanStackDeveloper'
    }
    

    skills : Array<string> = ['Js','Angular','TS','Rxjx','Ngrx']
    
   
}

