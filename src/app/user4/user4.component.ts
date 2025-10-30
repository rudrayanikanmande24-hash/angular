import { Component } from "@angular/core";


@Component({
    selector:'app-user4',
    templateUrl:'./user4.component.html',
    styleUrls:['user4.component.scss']
})
export class User4Component{
    public productName :string = 'Laptop'
    
    user4={
        fname:'Pooja',
        lname:'Patil',
        nativeplace:'Mumbai',
        profile:'MeanStackDevelpoer'
    }

    skill4 = ['HTML','JS','CSS','ANGULAR']
}