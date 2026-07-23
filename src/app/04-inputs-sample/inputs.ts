import { Component, signal } from '@angular/core';
import { User } from "./user";

@Component({
  selector: 'app-inputs',
  imports: [User],
  templateUrl: './inputs.html'
})
export class Inputs {
  protected readonly user = signal({
    fname: 'Anna',
    lname: 'Smith',
    email: 'a.smith@cbs.com.ua'
  });
  protected readonly color = signal('orange');
}
