import { CommonModule } from "@angular/common";
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-slice-pipe',
  imports: [CommonModule],
  template: `
    <div class="example">
      <h4>slice</h4>
      <!--
      slice pipe — повертає підмасив або підрядок з колекції (масиву чи рядка),
      починаючи з індексу "start" і закінчуючи перед індексом "end" (не включно).

      Формат:
      value | slice:start:end

      - start — початковий індекс.
      - end — кінцевий індекс.
      - Якщо end не вказано — зріз триває до кінця масиву.
      - Можна використовувати від’ємні індекси, щоб рахувати з кінця масиву.
      -->
      <p>elements() | slice:0:3 - {{elements() | slice:0:3}}</p>
      <p>elements() | slice:3 - {{elements() | slice:3}}</p>
      <p>elements() | slice:-2 - {{elements() | slice:-2}}</p>
      <p>elements() | slice:1:-1 - {{elements() | slice:1:-1}}</p>
    </div>
  `,
  styles: ``,
})
export class SlicePipeExample {
  readonly elements = signal(['element 0', 'element 1', 'element 2', 'element 3', 'element 4', 'element 5']);
}
