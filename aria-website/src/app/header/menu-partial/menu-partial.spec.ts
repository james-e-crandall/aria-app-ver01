import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuPartial } from './menu-partial';

describe('MenuPartial', () => {
  let component: MenuPartial;
  let fixture: ComponentFixture<MenuPartial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuPartial],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuPartial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
