import { Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialogConfig } from '../../../../models';
import { ButtonComponent } from '../../button/button.component';

@Component({
  selector: 'lf-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrls: ['./confirm-dialog.component.scss'],
  imports: [ButtonComponent, MatDialogModule],
})
export class ConfirmDialogComponent {
  private data = inject<ConfirmDialogConfig>(MAT_DIALOG_DATA);
  public config = signal<ConfirmDialogConfig>(this.data);
}
