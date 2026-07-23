import { Component, input, OnChanges } from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  imports: [],
  template: `
  <div class="example">
    <h3>Lifecycle sample Component</h3>
    <p>{{message()}}</p>
  </div>
  `
})
export class Lifecycle {

  readonly message = input.required<string>();

  constructor() {
    console.log('constructor');
  }

  // використовується, щоб реагувати на зміну вхідних даних, переданих через @Input.
  ngOnChanges() {
    // значенни inputs передаються після того як компонент був створений. Тому в конструкторі значення
    // сигналу message не можна прочитати
    console.log('ngOnChanges ' + this.message());
  }

  // використовується для початкової ініціалізації компоненту після встановлення вхідних властивостей
  ngOnInit() {
    console.log('ngOnInit');
  }

  // використовується для ручного відстеження змін, які Angular самостійно не виявляє
  ngDoCheck() {
    console.log('ngDoCheck')
  }

  // використовується після вставлення контенту ззовні через <ng-content>
  ngAfterContentInit() {
    console.log('ngAfterContentInit');
  }

  // використовується після кожної перевірки контенту, вставленого у компонент
  ngAfterContentChecked() {
    console.log('ngAfterContentChecked')
  }

  // використовується після створення шаблону компоненту та дочірніх елементів, щоб працювати з DOM
  ngAfterViewInit() {
    console.log('ngAfterViewInit')
  }

  // використовується після кожної перевірки шаблону компоненту Angular'ом
  ngAfterViewChecked() {
    console.log('ngAfterViewChecked')
  }

  // використовується для очищення ресурсів: відписки, зупинки таймерів, закриття підписок тощо
  ngOnDestroy() {
    console.log('ngOnDestroy');
  }
}

