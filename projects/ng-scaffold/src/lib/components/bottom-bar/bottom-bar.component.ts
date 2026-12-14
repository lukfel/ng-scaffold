import { NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { BottomBarConfig, ScaffoldLibraryConfig } from '../../models';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'lf-bottom-bar',
  templateUrl: './bottom-bar.component.html',
  styleUrls: ['./bottom-bar.component.scss'],
  imports: [ButtonComponent, MatToolbarModule, NgClass],
})
export class BottomBarComponent {
  public readonly libraryConfig = input<ScaffoldLibraryConfig | null>(null);
  public readonly bottomBarConfig = input<BottomBarConfig | null>(null);
  public readonly isMobile = input<boolean>(false);
  public readonly navbarEnabled = input<boolean>(false);

  public readonly bottomBarCloseClickEvent = output<string>();
  public readonly bottomBarButtonClickEvent = output<string>();

  public buttonClicked(id?: string): void {
    if (!id) {
      return;
    }

    this.bottomBarButtonClickEvent.emit(id);
  }

  public closeClicked(closeButtonId: string): void {
    this.bottomBarCloseClickEvent.emit(closeButtonId);
  }
}
