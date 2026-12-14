import { NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { ContentTitleCardConfig, ScaffoldLibraryConfig } from '../../models';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'lf-content-title-card',
  templateUrl: './content-title-card.component.html',
  styleUrls: ['./content-title-card.component.scss'],
  imports: [ButtonComponent, MatCardModule, NgClass],
})
export class ContentTitleCardComponent {
  public readonly libraryConfig = input<ScaffoldLibraryConfig | null>(null);
  public readonly contentTitleCardConfig = input<ContentTitleCardConfig | null>(null);
  public readonly isMobile = input<boolean>(false);
  public readonly routeHistory = input<string[]>([]);

  public readonly backButtonClickEvent = output<void>();

  public backButtonClicked(): void {
    this.backButtonClickEvent.emit();
  }
}
