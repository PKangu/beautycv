import { Component, computed, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-matrix-rating',
  imports: [],
  templateUrl: './matrix-rating.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './matrix-rating.component.css'
})
export class MatrixRatingComponent {
  stars = input<number>(1);
  maxStars = input<number>(3);
  skill = input<string>('');

  starsArray = computed(() => Array.from({ length: this.maxStars() }));
}
