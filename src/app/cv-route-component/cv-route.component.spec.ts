import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvRouteComponent } from './cv-route.component';

describe('CvRouteComponent', () => {
  let component: CvRouteComponent;
  let fixture: ComponentFixture<CvRouteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvRouteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CvRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
