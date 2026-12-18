import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfitCalculator } from './profit-calculator';

describe('ProfitCalculator', () => {
  let component: ProfitCalculator;
  let fixture: ComponentFixture<ProfitCalculator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfitCalculator],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfitCalculator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
