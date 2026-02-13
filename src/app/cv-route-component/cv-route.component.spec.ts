import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvRouteComponentComponent } from './cv-route.component';

describe('CvRouteComponentComponent', () => {
  let component: CvRouteComponentComponent;
  let fixture: ComponentFixture<CvRouteComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvRouteComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CvRouteComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
