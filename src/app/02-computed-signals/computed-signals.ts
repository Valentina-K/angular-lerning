import { Component, computed, signal, untracked } from '@angular/core';

@Component({
  selector: 'app-computed',
  imports: [],
  template: `
    <div class="example">
      <h4>Computed Signal</h4>
      <p>{{counter()}}</p>
      <button (click)="increment()">+</button><button (click)="decrement()">-</button>

      <p>
        {{counter()}} * 10 = {{multiplication()}}
      </p>
    </div>
  `,
})
export class ComputedSignals {
  readonly counter = signal(0);

  // computed — сигнал, значення якого обчислюється на основі одного або кількох інших сигналів.
  // Коли будь-яке з джерел змінюється, Angular автоматично оновлює значення computed-сигналу.

  // Коли ми створюємо computed signal, функція, передана до computed(), викликається принаймні один раз, щоб визначити початкове значення
  // похідного сигналу. Під час цього виклику Angular відстежує, які інші сигнали використовуються всередині функції обчислення.
  // Angular помічає, що під час обчислення значення multiplication викликається функція-геттер сигналу counter().
  // Отже, Angular розуміє, що між цими двома сигналами існує залежність, і кожного разу, коли сигнал counter
  // отримає нове значення, похідний сигнал multiplication також буде автоматично оновлено
  readonly multiplication = computed(
    () => this.counter() * 10
    //() => untracked(this.counter) * 10 // untracked - не відстежувати цей сигнал для обчислення computed сигналу
  );

  increment() {
    this.counter.set(this.counter() + 1);
  }

  decrement() {
    this.counter.update(c => c - 1);
  }
}
