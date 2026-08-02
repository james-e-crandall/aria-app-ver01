import {Component} from '@angular/core';
import {Toolbar, ToolbarWidget, ToolbarWidgetGroup} from '@angular/aria/toolbar';

@Component({
  selector: 'app-toolbar-partial',
  imports: [Toolbar, ToolbarWidget, ToolbarWidgetGroup],
  templateUrl: './toolbar-partial.html',
  styleUrl: './toolbar-partial.css',
})
export class ToolbarPartial {}



