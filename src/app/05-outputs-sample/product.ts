import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-product',
  imports: [],
  template: `
    <div class="example">
      {{name()}}
      <button (click)="selectProduct()">Select</button>
    <div>
  `,
  styles: ``,
})
export class Product {
  // Дані до компоненту передаються ззовні через властивості (inputs),
  // а назовні компонент взаємодіє зі світом через події (outputs).

  // input — використовується для отримання даних від батьківського компоненту.
  readonly name = input.required<string>();

  // output — використовується для створення подій, які компонент може видавати назовні.
  // OutputEmitterRef<string> — об’єкт, який генерує події із значенням указаного типу (у цьому випадку string).
  readonly selected = output<string>();

  selectProduct(){
    // Викликаємо подію типу string і передаємо поточне значення name().
    this.selected.emit(this.name());
  }
}
