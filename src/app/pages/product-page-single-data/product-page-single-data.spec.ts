import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductPageSingleData } from './product-page-single-data';

describe('ProductPageSingleData', () => {
  let component: ProductPageSingleData;
  let fixture: ComponentFixture<ProductPageSingleData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductPageSingleData],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductPageSingleData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
