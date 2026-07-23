import { Component, input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-mycomponent',
  imports: [],
  template: `
    <p>
      mycomponent works!
    </p>
  `,
  styles: ``,
})
// Реалізація інтерфейсу OnChanges не є обов'язковою — Angular викличе метод ngOnChanges навіть без нього.
// Імплементація інтерфейсу допомагає отримати підказки типів (SimpleChanges),
// підвищує читабельність і чітко показує, що компонент реагує на зміни @Input.
// Для кожного хука життєвого циклу в @angular/core існує відповідний інтерфейс.
// Використовувати їх хороша практика для зрозумілого і типобезпечного коду.
export class MyComponent implements OnChanges {

  readonly text = input.required<string>();

  ngOnChanges(changes: SimpleChanges): void {
    const textChange = changes['text'];
    console.log(`text changed from ${textChange.previousValue}`);
    console.log(`to ${textChange.currentValue}`);
    console.log(`Is it first change? ${textChange.isFirstChange()}`);

    console.log(`My component text is ${this.text()}`);
  }
}
