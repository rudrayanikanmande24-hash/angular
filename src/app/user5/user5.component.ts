import { Component } from "@angular/core";

@Component({
    selector:'app-user5',
    templateUrl:'./user5.component.html',
    styleUrls:['./user5.component.scss']
})
export class User5Component{
    public productName : string = 'HeadPhone'

    user5 = {
        fname:'Sneha',
        lname:'Biradar',
        nativeplace:'Udgir',
        
    }

    subject : Array<string> = ['MATH',"ENGLISH",'SCIENCE','BIOLOGY']
}
