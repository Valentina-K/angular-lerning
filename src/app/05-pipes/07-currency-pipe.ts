import { CommonModule } from "@angular/common";
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-currency-pipe',
  imports: [CommonModule],
  template: `
    <div class="example">
      <h4>currency</h4>
      <p>price | currency:'USD' - {{price() | currency:'USD'}}</p>
      <p>price | currency:'UAH':'symbol-narrow' - {{price() | currency:'UAH':'symbol-narrow'}}</p>
      <p>price | currency:'EUR':'code':'.03' - {{price() | currency:'EUR':'symbol-narrow':'.03'}}</p>
    </div>
  `,
  styles: ``,
})
export class CurrencyPipeExample {
  readonly price = signal(100.2567);
}
