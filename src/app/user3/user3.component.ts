import { Component } from "@angular/core";


@Component({
  selector: 'app-user3',
  templateUrl: './user3.component.html',
  styleUrls: ['./user3.component.scss']   
})
export class User3Component {
    public prdoducName : string = 'Mouse'
    

user={
    fname:'Lilly',
    lname:'Doe',
    nativeplace:'Latur',
    profile:'MeanStackDeveloper'
}

skill3 : Array<string> = ['HTML','CSS','JAVASCRIPT']
}