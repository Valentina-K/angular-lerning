import { Component, signal } from '@angular/core';
import { Product } from "./product";

@Component({
  selector: 'app-outputs',
  imports: [Product],
  templateUrl: './outputs.html'
})
export class Outputs {
  protected readonly selectedProduct = signal('');

  showSelectedProduct(productName: string) {
    this.selectedProduct.set(productName);
  }
}
