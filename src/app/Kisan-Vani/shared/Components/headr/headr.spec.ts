import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Headr } from './headr';

describe('Headr', () => {
  let component: Headr;
  let fixture: ComponentFixture<Headr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Headr],
    }).compileComponents();

    fixture = TestBed.createComponent(Headr);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
