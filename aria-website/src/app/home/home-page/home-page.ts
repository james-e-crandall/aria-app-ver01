import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeaderPartial } from '../../header/header-partial/header-partial';
import { MainPartial } from '../../main/main-partial/main-partial';
import { FooterPartial } from '../../footer/footer-partial/footer-partial';

@Component({
  selector: 'app-home-page',
  imports: [HeaderPartial, MainPartial, FooterPartial],
  templateUrl: './home-page.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home-page.css',
})
export class HomePage {}
