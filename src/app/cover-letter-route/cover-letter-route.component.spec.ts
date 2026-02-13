import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoverLetterRouteComponent } from './cover-letter-route.component';

describe('CoverLetterRouteComponent', () => {
  let component: CoverLetterRouteComponent;
  let fixture: ComponentFixture<CoverLetterRouteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoverLetterRouteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoverLetterRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
