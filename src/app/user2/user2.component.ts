import { Component } from "@angular/core";

@Component({
    selector:'app-user2',
    templateUrl:'./user2.component.html',
    styleUrls:['./user2.component.scss']
})
export class User2Component {
    public userName:string = 'Redmi'
    public userId:string='R-4352'

    user2 ={
        fname:'Anajli',
        lname:'Biradar',
        nativeplace:'Pune',
        profile:'FullStackDeveloper'
    }

    skill : Array<string> = ['HTML','CSS','JS','JAVA','NODEJS']
}