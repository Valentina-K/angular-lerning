import { Component } from '@angular/core';
import { JsonPipeExample } from "./01-json-pipe";
import { NumberPercentPipeExample } from "./02-number-percent-pipe";
import { SlicePipeExample } from "./03-slice-pipe";
import { DatePipeExample } from "./04-date-pipe";
import { CasesPipeExample } from "./05-cases-pipe";
import { KeyvaluePipeExample } from "./06-keyvalue-pipe";
import { CurrencyPipeExample } from "./07-currency-pipe";
import { AsyncPipeExample } from "./08-async-pipe";

@Component({
  selector: 'app-pipe-samples-host',
  imports: [
    JsonPipeExample,
    NumberPercentPipeExample,
    SlicePipeExample,
    DatePipeExample,
    CasesPipeExample,
    KeyvaluePipeExample,
    CurrencyPipeExample,
    AsyncPipeExample
  ],
  template: `
    <app-json-pipe></app-json-pipe>
    <app-number-percent-pipe></app-number-percent-pipe>
    <app-slice-pipe></app-slice-pipe>
    <app-date-pipe></app-date-pipe>
    <app-cases-pipe></app-cases-pipe>
    <app-keyvalue-pipe></app-keyvalue-pipe>
    <app-currency-pipe></app-currency-pipe>
    <app-async-pipe></app-async-pipe>
    `,
  styles: ``,
})
export class PipeSamplesHost {

}
