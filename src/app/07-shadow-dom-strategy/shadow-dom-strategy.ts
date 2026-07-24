import { Component, ViewEncapsulation } from '@angular/core';
import { ComponentA } from "./component-a";
import { ComponentB } from "./component-b";

@Component({
  selector: 'app-shadow-dom-strategy',
  imports: [ComponentA, ComponentB],
  // None – стилі не ізольовані, застосовуються глобально до всього застосунку.
  encapsulation: ViewEncapsulation.None,
  template: `
    <p class="test">
      Цей компонент використовує encapsulation: ViewEncapsulation.None
    </p>
    <app-component-a></app-component-a>
    <app-component-b></app-component-b>
  `,
  styles: `p.test { color:red; }`,
})
export class ShadowDOMStrategy {

}
