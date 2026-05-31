import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Delas } from './delas';

describe('Delas', () => {
  let component: Delas;
  let fixture: ComponentFixture<Delas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Delas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Delas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
