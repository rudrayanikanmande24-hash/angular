import { Component } from "@angular/core";


@Component({
    selector:'app-user6',
    templateUrl:'./user6.component.html',
    styleUrls:['./user6.component.scss']
})
export class User6Component{
    public productName:string='Wacth'

    user6={
        fname:'May',
        lname:'Doe',
        nativeplace:'Mumbai',
        profile:'FullstackDeveloper'
    }

    skill6:Array<string>=['HTML','CSS','JS']
}

