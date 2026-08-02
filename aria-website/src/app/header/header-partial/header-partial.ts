import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ToolbarPartial } from '../toolbar-partial/toolbar-partial';
import { MenuPartial } from '../menu-partial/menu-partial';
import { MenubarPartial } from '../menubar-partial/menubar-partial';

@Component({
  selector: 'app-header-partial',
  imports: [ToolbarPartial, MenuPartial, MenubarPartial],
  templateUrl: './header-partial.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './header-partial.css',
})
export class HeaderPartial {}
