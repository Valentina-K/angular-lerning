import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-component-b',
  imports: [],
  // ShadowDom – стилі ізольовані через справжній Shadow DOM, не впливають на інші компоненти.
  encapsulation: ViewEncapsulation.ShadowDom,
  template: `
    <p class="test">
      Цей компонент використовує encapsulation: ViewEncapsulation.ShadowDom
    </p>
  `,
  styles: `p.test { font-style: italic; }`,
})
export class ComponentB {

}
