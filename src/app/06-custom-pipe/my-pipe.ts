import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myPipe'
})
export class MyPipe implements PipeTransform {

  // Кастомний пайп — це клас, який реалізує інтерфейс PipeTransform
  // і містить метод transform(), що виконує перетворення даних.
  //
  // Формат:
  //   value | myPipe[:param1[:param2...]]
  //
  // У цьому прикладі пайп:
  // - приймає рядок `value`;
  // - має додатковий необов’язковий параметр `uppercase`;
  // - якщо параметр дорівнює true, перетворює текст у верхній регістр;
  // - завжди додає квадратні дужки навколо результату.
  //
  // Використання у шаблоні:
  //   {{ 'test' | myPipe }}             → [test]
  //   {{ 'test' | myPipe:true }}        → [TEST]
  //
  // Якщо вхідне значення порожнє, пайп повертає порожній рядок.
  transform(value: string, upercase?: boolean): unknown {
    if (value) {
      const toDisplay = upercase ? value.toUpperCase() : value;
      return "[" + toDisplay + "]";
    }
    else {
      return "";
    }
  }

}
