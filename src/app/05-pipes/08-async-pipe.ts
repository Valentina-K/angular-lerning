import { AsyncPipe } from "@angular/common";
import { Component } from '@angular/core';

@Component({
  selector: 'app-async-pipe',
  imports: [AsyncPipe],
  template: `
    <div class="example">
      <h4>async</h4>
      <!--
        async pipe — автоматично підписується на об’єкти типу Observable або Promise
        та виводить їхнє останнє значення у шаблоні.

        - Підтримує як Observable, так і Promise.
        - При надходженні нового значення автоматично оновлює відображення.
        - При знищенні компонента — автоматично відписується (unsubscribes), що запобігає витокам пам’яті.
        - Не потребує ручного керування підписками у коді.
      -->
      <p>{{asyncValue1 | async}}</p>
      @if(asycValue2 | async; as value) {
        <p>Name = {{value.name}}</p>
      } @else {
        <p>loading...</p>
      }
    </div>
  `,
  styles: ``,
})
export class AsyncPipeExample {
  protected readonly asyncValue1 = new Promise(resolve => {
    setTimeout(() => resolve('Hello world'), 3000);
  });

  protected readonly asycValue2 = new Promise<UserModel>(resolve => {
    setTimeout(() => resolve({
      id: 1,
      name: 'test',
      email: 'test@cbs.com.ua'
    }), 3000);
  });
}

interface UserModel {
  id: number;
  name: string;
  email: string;
}
