import { Routes } from '@angular/router';
import { Signals } from "./01-signals/signals";
import { ComputedSignals } from "./02-computed-signals/computed-signals";
import { Effects } from "./03-effects/effects";
import { EffectsOnCleanup } from "./04-effects-on-cleanup/effects-on-cleanup";
import { PipeSamplesHost } from "./05-pipes/pipe-samples-host";
import { CustomPipeExample } from "./06-custom-pipe/custom-pipe-example";
import { ShadowDOMStrategy } from "./07-shadow-dom-strategy/shadow-dom-strategy";
import { StylingHost } from "./08-styling-host/styling-host";

export const routes: Routes = [
    { path: '01-signals', component: Signals },
    { path: '02-computed-signals', component: ComputedSignals },
    { path: '03-effects', component: Effects },
    { path: '04-effects-oncleanup', component: EffectsOnCleanup },
    { path: '05-pipes', component: PipeSamplesHost },
    { path: '06-custom-pipe', component: CustomPipeExample },
    { path: '07-shadow-dom-strategy', component: ShadowDOMStrategy },
    { path: '08-styling-host', component: StylingHost },
];
