import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-effects',
  imports: [],
  template: `
   <div class="example">
      <h4>Effects</h4>
      <p>{{counter()}}</p>
      <button (click)="increment()">+</button><button (click)="decrement()">-</button>

      <p>
        {{counter()}} * 10 = {{multiplication()}}
      </p>
    </div>
  `
})
export class Effects {
  readonly counter = signal(0);

  readonly multiplication = computed(
    () => this.counter() * 10
  );

  constructor() {
    // effect — функція, яка виконується при кожній зміні залежних сигналів.
    // Використовується для створення побічних ефектів (side effects),
    // таких як логування, оновлення DOM поза Angular, збереження даних тощо.

    effect(() => {
      const currentCounter = this.counter();
      const currentMult = this.multiplication();

      console.log(`Current values ${currentCounter} and ${currentMult}`);
    });

    // - не змінюйте в ефектах сигнали від яких залежить ефект
    // - якщо логіка повинна виконатися лише один раз не використовуйте ефект
  }

  increment() {
    this.counter.set(this.counter() + 1);
  }

  decrement() {
    this.counter.update(c => c - 1);
  }
}

