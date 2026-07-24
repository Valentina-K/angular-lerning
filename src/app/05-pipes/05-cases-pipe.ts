import { CommonModule } from "@angular/common";
import { Component } from '@angular/core';

@Component({
  selector: 'app-cases-pipe',
  imports: [CommonModule],
  template: `
    <div class="example">
      <h4>uppercase &amp; lowercase &amp; titlecase</h4>
      <p>'Hello world!' | uppercase - {{'Hello world!' | uppercase}}</p>
      <p>'Hello World!' | lowecase - {{'Hello World!' | lowercase}}</p>
      <p>'hello world!' | titlecase - {{'hello world!' | titlecase}}</p>
    </div>
  `,
  styles: ``,
})
export class CasesPipeExample {

}
