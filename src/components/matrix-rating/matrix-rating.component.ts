import { Component, computed, input } from '@angular/core';
import { b } from "../../../node_modules/.pnpm/@angular+common@19.2.5_@ang_ffe4079c190668fadb77fdf31d3b1f70/node_modules/@angular/common/common_module.d-Qx8B6pmN";

@Component({
  selector: 'app-matrix-rating',
  imports: [],
  templateUrl: './matrix-rating.component.html',
  styleUrl: './matrix-rating.component.css'
})
export class MatrixRatingComponent {
  stars = input<number>(1);
  maxStars = input<number>(3);
  skill = input<string>('');

  starsArray = computed(() => Array.from({ length: this.maxStars() }));
}
