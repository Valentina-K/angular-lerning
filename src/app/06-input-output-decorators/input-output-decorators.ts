import { Component, signal } from '@angular/core';
import { ProductOld } from "./product-old";

@Component({
  selector: 'app-input-output-decorators',
  imports: [ProductOld],
  templateUrl: './input-output-decorators.html'
})
export class InputOutputDecorators {
  protected readonly selectedProduct = signal('');

  showSelectedProduct(productName: string) {
    this.selectedProduct.set(productName);
  }
}
