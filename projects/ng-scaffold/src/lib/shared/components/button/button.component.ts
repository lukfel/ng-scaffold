import { NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { MatButtonAppearance, MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenu, MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Button } from '../../../models';

@Component({
  selector: 'lf-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  host: {
    // Directives on the host (e.g. mat-dialog-close) only see the bubbling click, so pointer events stop here
    '[style.pointerEvents]': "isDisabled() || loading() ? 'none' : null",
  },
  imports: [
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    NgClass,
    NgTemplateOutlet,
  ],
})
export class ButtonComponent {
  // A single input set here wins over the same field of the button config
  public readonly button = input<Button>();
  public readonly label = input<string>();
  public readonly subLabel = input<string>();
  public readonly matIcon = input<string>();
  public readonly svgIcon = input<string>();
  public readonly matIconSuffix = input<string>();
  public readonly tooltip = input<string>();
  public readonly disabled = input<boolean>();
  public readonly cssClass = input<string>();
  public readonly ariaLabel = input<string>();
  public readonly loading = input<boolean>(false);
  public readonly appearance = input<MatButtonAppearance>('text');
  public readonly color = input<string | null>();
  public readonly backgroundColor = input<string | null>();
  public readonly labelColor = input<string | null>();
  public readonly type = input<'button' | 'submit'>('button');
  public readonly form = input<string>();
  public readonly menu = input<MatMenu | null>(null);
  public readonly secondaryMenu = input<MatMenu | null>(null);
  public readonly secondaryIcon = input<string>('arrow_drop_down');
  public readonly secondaryTooltip = input<string>('More actions');

  public readonly buttonClick = output<MouseEvent>();

  public readonly buttonLabel = computed<string | undefined>(
    () => this.label() ?? this.button()?.label,
  );
  public readonly buttonSubLabel = computed<string | undefined>(
    () => this.subLabel() ?? this.button()?.subLabel,
  );
  public readonly buttonMatIcon = computed<string | undefined>(
    () => this.matIcon() ?? this.button()?.matIcon,
  );
  public readonly buttonSvgIcon = computed<string | undefined>(
    () => this.svgIcon() ?? this.button()?.svgIcon,
  );
  public readonly buttonTooltip = computed<string>(
    () => this.tooltip() ?? this.button()?.tooltip ?? '',
  );
  public readonly isDisabled = computed<boolean>(
    () => this.disabled() ?? this.button()?.disabled ?? false,
  );
  public readonly classes = computed<string>(() =>
    [this.cssClass(), this.button()?.cssClass].filter(Boolean).join(' '),
  );
  public readonly hasLabel = computed<boolean>(
    () => !!this.buttonLabel() || !!this.buttonSubLabel(),
  );
  // Only a text button turns round; a filled or outlined one keeps its shape without a label
  public readonly iconOnly = computed<boolean>(
    () => !this.hasLabel() && this.appearance() === 'text',
  );
  public readonly buttonAriaLabel = computed<string | null>(
    () =>
      this.ariaLabel() || this.buttonLabel() || this.button()?.id || this.buttonTooltip() || null,
  );
  // A text button has no outline or fill, so there is nothing to split
  public readonly isSplit = computed<boolean>(
    () => !!this.secondaryMenu() && this.appearance() !== 'text',
  );

  public click(event: MouseEvent): void {
    if (this.loading()) return;
    this.buttonClick.emit(event);
  }
}
