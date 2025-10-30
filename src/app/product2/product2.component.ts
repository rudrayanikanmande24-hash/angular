import { Component } from "@angular/core";


@Component({
    selector:'app-product2',
    templateUrl:'./product2.component.html',
    styleUrls:['./product2.component.scss']
})
export class Product2Component{
    public product2Name:string = 'Laptop'
    public product2Id:string='L-1234'

    pro={
        name:'Laptop',
        category:'Electronics',
        price:80000
    }

    pro2={
        name:'Watch',
        category:'Fashion',
        price:4000
    }


    product : Array<string> = ['Laptop', 'Watch','Pain','Book']
}