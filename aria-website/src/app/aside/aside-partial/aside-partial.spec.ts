import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsidePartial } from './aside-partial';

describe('AsidePartial', () => {
  let component: AsidePartial;
  let fixture: ComponentFixture<AsidePartial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsidePartial],
    }).compileComponents();

    fixture = TestBed.createComponent(AsidePartial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
