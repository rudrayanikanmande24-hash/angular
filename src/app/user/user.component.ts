import { Component } from "@angular/core";


@Component({
    selector:'app-user',
    templateUrl:'user.component.html',
    styleUrls:['./user.component.scss']
})
export class UserComponent {
    public userName : string = 'Oppo A12'
    public userId : string = 'O-3432'

    user ={
        fname:'Riya',
        lname:'Patil',
        nativeplace:'Pune',
        profile:'FullStackeDeveloper',

    }

    skill2 : Array<string> = ['HTML','JS','ANGULAR']
}

