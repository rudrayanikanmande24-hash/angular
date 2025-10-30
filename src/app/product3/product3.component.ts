import { Component } from "@angular/core";

@Component({
  selector: 'app-product3',
  templateUrl: './product3.component.html',
  styleUrls: ['./product3.component.scss']
})
export class Product3Component {
  public productname: string = 'Samsung Galaxy M14';

  shipment = {
    customerName: "Nikita Arora",
    orderId: "OD1234567890",
    productName: "Samsung Galaxy M14",
    shippedDate: "10 April 2025",
    expectedDelivery: "14 April 2025",
    courier: "BlueDart",
    trackingLink: "https://bluedart.com/track/OD1234567890"
  };

  technologies: string[] = ['RXJS', 'NGRX', 'HTML'];
}
