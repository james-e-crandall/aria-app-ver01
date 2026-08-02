import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenubarPartial } from './menubar-partial';

describe('MenubarPartial', () => {
  let component: MenubarPartial;
  let fixture: ComponentFixture<MenubarPartial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenubarPartial],
    }).compileComponents();

    fixture = TestBed.createComponent(MenubarPartial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
