import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  template: `
    <div class="example">
      <h4>Signal</h4>
      <p>{{counter()}}</p>
      <button (click)="increment()">+</button><button (click)="decrement()">-</button>
    </div>
  `,
  styles: ``,
})
export class Signals {

  // signal — це реактивний примітив, який зберігає значення і дозволяє керовано змінювати його та відстежувати зміни з часом.
  // Це змінна, яка "знає", коли її значення оновилося, і автоматично повідомляє про це всі залежні елементи.
  readonly counter = signal(0);

  increment() {
    // Зміна значення через безпосереднє встановлення нового значення того ж типу.
    this.counter.set(this.counter() + 1);
  }

  decrement() {
    // Зміна значення через функцію зворотного виклику.
    // Функція отримує поточне значення сигналу і повертає нове.
    this.counter.update(c => c - 1);
  }
}
