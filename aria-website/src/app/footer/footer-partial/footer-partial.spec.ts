import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FooterPartial } from './footer-partial';

describe('FooterPartial', () => {
  let component: FooterPartial;
  let fixture: ComponentFixture<FooterPartial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterPartial],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterPartial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
