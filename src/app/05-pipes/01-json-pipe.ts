import { CommonModule, JsonPipe } from "@angular/common";
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-json-pipe',
  // Для використання пайпу json можна:
  // Імпортувати безпосередньо клас пайпу - imports: [JsonPipe]
  // Або імпортувати CommonModule, який містить набір базових пайпів, директив і сервісів - imports: [CommonModule]
  imports: [CommonModule],
  template: `
    <div class="example">
      <h4>json pipe</h4>
      <!--
        json pipe — перетворює об’єкт або масив у текстовий формат JSON.
        Використовується переважно для налагодження.
        Форматований вивід з відступами не передбачений, дані виводяться однією строкою.
      -->
      <p>{{data()}}</p>
      <p>{{data() | json}}</p>
    </div>
  `,
  styles: ``,
})
export class JsonPipeExample {
  readonly data = signal({
    id: 1,
    name: 'test',
    email: 'test@cbs.com.ua'
  });
}
