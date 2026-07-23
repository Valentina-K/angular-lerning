import { Component } from '@angular/core';
import { MyComponent } from "./my-component";
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-ng-on-changes',
  imports: [MyComponent, FormsModule],
  templateUrl: './ng-on-changes.html'
})
export class NgOnChanges {
  value:string = "default value";
}
