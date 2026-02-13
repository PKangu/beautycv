import { Routes } from "@angular/router";
import { CvRouteComponent } from "./cv-route-component/cv-route.component";
import { CoverLetterRouteComponent } from "./cover-letter-route/cover-letter-route.component";

export const routes: Routes = [
  {
    path: '',
    component: CvRouteComponent,
  },
  {
    path: 'cover-letter',
    component: CoverLetterRouteComponent,
  }
];
