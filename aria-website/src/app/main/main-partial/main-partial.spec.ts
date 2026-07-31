import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainPartial } from './main-partial';

describe('MainPartial', () => {
  let component: MainPartial;
  let fixture: ComponentFixture<MainPartial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainPartial],
    }).compileComponents();

    fixture = TestBed.createComponent(MainPartial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
