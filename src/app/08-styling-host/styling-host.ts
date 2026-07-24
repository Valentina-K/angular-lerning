import { Component } from '@angular/core';

@Component({
  selector: 'app-styling-host',
  imports: [],
  template: `
    <p>
      :host CSS selector
    </p>
  `,
  // :host селектор CSS для компонентів Angular,
  // який застосовує стилі до кореневого елемента (тега) самого компонента,
  // а не до його внутрішніх елементів.
  styles: `:host { display: block; border: 1px solid red }`,
})
export class StylingHost {

}
