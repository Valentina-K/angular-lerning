import { DecimalPipe, PercentPipe } from "@angular/common";
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-number-percent-pipe',
  imports: [DecimalPipe, PercentPipe],
  template: `
    <div class="example">
      <h4>number &amp; percent</h4>
      <!--
      Формат параметра для пайпу number:
        {integerDigits}.{minFractionDigits}-{maxFractionDigits}

        - integerDigits — кількість цифр у цілій частині числа (додає нулі, якщо менше).
        - minFractionDigits — мінімальна кількість цифр після крапки.
        - maxFractionDigits — максимальна кількість цифр після крапки.

        Якщо частини параметра не вказані, застосовуються значення за замовчуванням.
        Наприклад:
          - '6.' щонайменше 6 цифр у цілій частині, без дробової частини.
          - '.5' від 5 цифр у дробовій частині.
          - '.1-2' від 1 до 2 цифр після крапки.
      -->
      <p>value1() - {{value1()}}</p>
      <p>value1() | number - {{value1() | number}}</p>
      <p>value1() | number:'6.' - {{value1() | number:'6.'}}</p>
      <p>value2() | number:'.5' - {{value2() | number:'.5'}}</p>
      <p>value2() | number:'.1-2' - {{value2() | number:'.1-2'}}</p>
      <p>value3() | percent - {{value3() | percent}}</p>
      <p>value3() | percent:'.2' - {{value3() | percent:'.2'}}</p>
    </div>
  `,
  styles: ``,
})
export class NumberPercentPipeExample {
  readonly value1 = signal(12345);
  readonly value2 = signal(12345.6789);
  readonly value3 = signal(0.9);
}
