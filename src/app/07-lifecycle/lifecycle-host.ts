import { Component, signal } from '@angular/core';
import { Lifecycle } from "./lifecycle";

@Component({
  selector: 'app-lifecycle-host',
  imports: [Lifecycle],
  template: `
    <div class="example">
      <app-lifecycle [message]="text()"></app-lifecycle>
      <button (click)="changeValue()">Update</button>
    </div>
  `
})
export class LifecycleHost {
  readonly text = signal('Component 1');

  changeValue() {
    this.text.update(x => x + ' updated');
  }
}
