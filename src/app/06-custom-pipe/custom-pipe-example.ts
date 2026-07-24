import { Component } from '@angular/core';
import { MyPipe } from "./my-pipe";

@Component({
  selector: 'app-custom-pipe',
  imports: [MyPipe],
  template: `
    <div class="example">
      {{'Hello world' | myPipe}}
      {{'Hello world' | myPipe:true}}
    </div>
  `,
  styles: ``,
})
export class CustomPipeExample {

}
