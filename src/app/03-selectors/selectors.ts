import { Component, Directive } from '@angular/core';

@Component({
  selector: 'app-component[data-my=true]',
  imports: [],
  template: '<div class="example">Компонент працює з селектором app-component[data-my=true]</div>',
  styleUrl: './selectors.css',
})
export class SelectorsSample1 {

}

@Component({
  selector: 'app-component.data',
  imports: [],
  template: '<div class="example">Компонент працює з селектором app-component.data</div>',
  styleUrl: './selectors.css',
})
export class SelectorsSample2 {

}

@Directive({
  selector: '[my-loggable]'
})
export class LoggableDirective {
  constructor() {
    console.log("Повідомлення від директиви LoggableDirective. Селектор [my-loggable]")
  }
}

@Component({
  selector: 'app-selectors',
  imports: [SelectorsSample1, SelectorsSample2, LoggableDirective],
  templateUrl: './selectors.html',
  styleUrl: './selectors.css',
})
export class Selectors {

}



