import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Childheader2 } from './childheader2';

describe('Childheader2', () => {
  let component: Childheader2;
  let fixture: ComponentFixture<Childheader2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Childheader2],
    }).compileComponents();

    fixture = TestBed.createComponent(Childheader2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
