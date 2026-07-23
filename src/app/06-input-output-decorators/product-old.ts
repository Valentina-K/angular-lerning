import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-product-old',
  imports: [],
  template: `
    <div class="example">
      {{name}}
      <button (click)="selectProduct()">Select</button>
    <div>
  `,
  styles: ``,
})
export class ProductOld {
  // Декоратори @Input та @Output виконують ті ж самі функції,
  // що й нові сигнали input() та output() — вони дозволяють
  // передавати дані від батьківського компоненту та надсилати події назовні.
  // Це класичний (декораторний) підхід, який використовувався до появи сигналів
  // і залишається повністю підтримуваним у сучасних версіях Angular.
  @Input({ required: true }) name!: string;
  @Output() readonly selected = new EventEmitter<string>();

  selectProduct() {
    this.selected.emit(this.name);
  }
}
