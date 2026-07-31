import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderPartial } from './header-partial';

describe('HeaderPartial', () => {
  let component: HeaderPartial;
  let fixture: ComponentFixture<HeaderPartial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderPartial],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderPartial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
