import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Childheader } from './childheader';

describe('Childheader', () => {
  let component: Childheader;
  let fixture: ComponentFixture<Childheader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Childheader],
    }).compileComponents();

    fixture = TestBed.createComponent(Childheader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
