import { CommonModule } from "@angular/common";
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-date-pipe',
  imports: [CommonModule],
  template: `
    <div class="example">
      <h4>date</h4>
      <!--
        date pipe — форматує об’єкт дати у рядок відповідно до заданого формату.

        Може бути або коротким іменованим форматом, або користувацьким шаблоном.
        Приклади:
          - 'shortDate' 9/4/2025
          - 'longDate' Thursday, November 4, 2025
          - 'shortTime' 12:45 PM
          - 'medium' Nov 4, 2025, 12:45:00 PM

        Користувацькі шаблони (символи форматування):
          - d, dd — день (1 або 01)
          - M, MM, MMM, MMMM — місяць (1 або 01, Nov, November)
          - yyyy — рік
          - HH, mm, ss — години, хвилини, секунди (24-годинний формат)

        Більше деталей щодо форматування https://angular.dev/api/common/DatePipe
      -->
      <p>today() | date:'dd/MM/yyyy' - {{today() | date:'dd/MMMM/yyyy'}}</p>
      <p>today() | date:'longDare' - {{today() | date:'longDate'}}</p>
      <p>today() | date:'HH:mm' - {{today() | date:'HH:mm'}}</p>
      <p>today() | date:'shortTime' - {{today() | date:'shortTime'}}</p>
    </div>
  `,
  styles: ``,
})
export class DatePipeExample {
  readonly today = signal(new Date());
}
