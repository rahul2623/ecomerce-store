import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PLPage } from './plpage';

describe('PLPage', () => {
  let component: PLPage;
  let fixture: ComponentFixture<PLPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PLPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PLPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
