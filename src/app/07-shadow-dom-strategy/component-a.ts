import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-component-a',
  imports: [],
  // Emulated – стилі ізольовані в межах компонента (емуляція Shadow DOM, значення за замовчуванням).
  // Angular додає до селекторів у CSS унікальні атрибути (наприклад _ngcontent-ab1)
  // завдяки цьому стилі не впливають на інші компоненти.
  encapsulation: ViewEncapsulation.Emulated,
  template: `
    <p class="test">
      Цей компонент використовує encapsulation: ViewEncapsulation.Emulated
    </p>
  `,
  styles: `p.test { text-decoration: underline }`,
})
export class ComponentA {

}
