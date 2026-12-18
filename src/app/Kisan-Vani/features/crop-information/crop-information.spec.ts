import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CropInformation } from './crop-information';

describe('CropInformation', () => {
  let component: CropInformation;
  let fixture: ComponentFixture<CropInformation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CropInformation],
    }).compileComponents();

    fixture = TestBed.createComponent(CropInformation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
