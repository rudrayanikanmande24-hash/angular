import { Component } from "@angular/core";


@Component({
    selector:'app-event',
    templateUrl:'./event.component.html',
    styleUrls:['./event.component.scss']
})
export class EventComponent{
    public eventName :string='Tech Foundation'

    event = {
    guestName: "Priyanka Joshi",
    eventName: "TechConnect 2025",
    eventDate: "15th May 2025",
    time: "10:00 AM to 4:00 PM",
    venue: "Nehru Auditorium, Mumbai",
    host: "XYZ Tech Foundation",
    contact: "+91-9876543210",
    email: "events@xyztech.org"
}

skills1 : Array<string> = ['HTML','CSS','BOOTSTRAP','ES6']

}
