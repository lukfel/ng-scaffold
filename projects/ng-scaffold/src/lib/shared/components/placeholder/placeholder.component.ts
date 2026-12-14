import { NgClass } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PlaceholderConfig, ScaffoldLibraryConfig } from '../../../models';
import { CONFIG } from '../../../scaffold.config';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'lf-placeholder',
  templateUrl: './placeholder.component.html',
  styleUrls: ['./placeholder.component.scss'],
  imports: [ButtonComponent, MatIconModule, NgClass],
})
export class PlaceholderComponent {
  public libraryConfig = inject<ScaffoldLibraryConfig>(CONFIG, { optional: true });

  public readonly placeholderConfig = input<PlaceholderConfig>();

  public readonly buttonClickEvent = output<void>();
}
