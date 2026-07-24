import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-effects-on-cleanup',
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
export class EffectsOnCleanup {
  readonly counter = signal(0);

  readonly multiplication = computed(
    () => this.counter() * 10
  );

  constructor() {

    // onCleanup — спеціальна функція, яку можна викликати для реєстрації
    // дії очищення ефекту. Вона виконується перед повторним запуском ефекту
    // або перед знищенням компонента.
    // Може викорисовуватися для відписки від Observable, очищення таймерів тощо.
    effect((oncleanup) => {
      const currentCounter = this.counter();
      const currentMult = this.multiplication();
      const timer = setInterval(() => {
        console.log(`Current values ${currentCounter} and ${currentMult}`);
      }, 2000);

      oncleanup(() => clearInterval(timer));
    });
  }

  increment() {
    this.counter.set(this.counter() + 1);
  }

  decrement() {
    this.counter.update(c => c - 1);
  }
}
