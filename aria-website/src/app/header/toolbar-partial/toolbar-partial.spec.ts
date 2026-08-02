import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToolbarPartial } from './toolbar-partial';

describe('ToolbarPartial', () => {
  let component: ToolbarPartial;
  let fixture: ComponentFixture<ToolbarPartial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToolbarPartial],
    }).compileComponents();

    fixture = TestBed.createComponent(ToolbarPartial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
