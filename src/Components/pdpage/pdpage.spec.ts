import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PDPage } from './pdpage';

describe('PDPage', () => {
  let component: PDPage;
  let fixture: ComponentFixture<PDPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PDPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PDPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
