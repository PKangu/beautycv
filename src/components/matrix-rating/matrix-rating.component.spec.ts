import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatrixRatingComponent } from './matrix-rating.component';

describe('MatrixRatingComponent', () => {
  let component: MatrixRatingComponent;
  let fixture: ComponentFixture<MatrixRatingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatrixRatingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatrixRatingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
