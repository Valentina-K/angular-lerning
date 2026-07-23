import { Routes } from '@angular/router';
import { InlineTemplate } from './01-inline-template/inline-template';
import { TodoApp } from './02-todo-app/todo-app';
import { Selectors } from './03-selectors/selectors';
import { Inputs } from "./04-inputs-sample/inputs";
import { Outputs } from "./05-outputs-sample/outputs";
import { InputOutputDecorators } from "./06-input-output-decorators/input-output-decorators";
import { LifecycleHost } from "./07-lifecycle/lifecycle-host";
import { NgOnChanges } from "./08-ng-on-changes/ng-on-changes";

export const routes: Routes = [
    { path: '01-inline-template', component: InlineTemplate },
    { path: '02-using-components', component: TodoApp },
    { path: '03-selectors', component: Selectors },
    { path: '04-inputs', component: Inputs },
    { path: '05-outputs', component: Outputs },
    { path: '06-decorators', component: InputOutputDecorators },
    { path: '07-lifecycle', component: LifecycleHost },
    { path: '08-ngonchanges', component: NgOnChanges },
];