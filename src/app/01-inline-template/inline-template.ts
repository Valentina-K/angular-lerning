import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-inline-template',
  imports: [],
  //templateUrl: './inline-template.html',
  template: `<div class="test">
    {{message()}}
    </div>`,
  // styleUrl: './inline-template.css',
  styles: '.test { color: green }'
})
export class InlineTemplate {
  protected readonly message = signal('Hello world');
}
