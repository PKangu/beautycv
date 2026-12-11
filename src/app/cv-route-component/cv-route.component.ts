import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatrixRatingComponent } from '../../components/matrix-rating/matrix-rating.component';

@Component({
  selector: 'app-cv-route',
  imports: [MatrixRatingComponent],
  templateUrl: './cv-route.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './cv-route.component.css'
})
export class CvRouteComponent {

}
