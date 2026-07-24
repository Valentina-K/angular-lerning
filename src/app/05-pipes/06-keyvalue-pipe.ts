import { CommonModule } from "@angular/common";
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-keyvalue-pipe',
  imports: [CommonModule],
  template: `
    <div class="example">
      <h4>keyvalue</h4>
      <!--
      keyvalue pipe — перетворює об’єкт або Map у масив пар ключ–значення (key–value),
      щоб можна було зручно перебирати його у шаблоні за допомогою директиви @for (або *ngFor).

      Формат: value | keyvalue

      - Для об’єктів створюється масив об’єктів вигляду:
            [{ key: '...', value: '...' }, ...]
      - Для Map або Set порядок елементів зберігається таким, як у вихідній структурі.
      - За замовчуванням пари впорядковуються за ключем у алфавітному порядку.
      -->
      @for(entry of data() | keyvalue; track entry) {
        <p>{{entry.key}} - {{entry.value}}</p>
      }
    </div>
  `,
  styles: ``,
})
export class KeyvaluePipeExample {
  readonly data = signal({
    id: 1,
    name: 'test',
    email: 'test@cbs.com.ua'
  });
}
