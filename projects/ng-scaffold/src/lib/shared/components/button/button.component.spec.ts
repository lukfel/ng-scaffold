import { Component, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonAppearance } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { ButtonComponent } from './button.component';

@Component({
  imports: [ButtonComponent, MatMenuModule],
  template: `
    <lf-button label="Save" [appearance]="appearance()" [secondaryMenu]="menu"></lf-button>
    <mat-menu #menu="matMenu"></mat-menu>
  `,
})
class SplitHostComponent {
  public readonly appearance = input<MatButtonAppearance>('text');
}

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  const button = (): HTMLButtonElement => fixture.nativeElement.querySelector('button');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
  });

  it('should render an icon button without a label', () => {
    fixture.componentRef.setInput('matIcon', 'close');
    fixture.detectChanges();

    expect(button().classList).toContain('mat-mdc-icon-button');
    expect(button().textContent).toContain('close');
  });

  it('should keep a filled or outlined button without a label in its shape', () => {
    fixture.componentRef.setInput('matIcon', 'share');
    fixture.componentRef.setInput('appearance', 'outlined');
    fixture.detectChanges();

    expect(button().classList).toContain('mat-mdc-outlined-button');
    expect(button().classList).toContain('lf-button-no-label');
  });

  it('should render a label button with the given appearance', () => {
    fixture.componentRef.setInput('label', 'Save');
    fixture.componentRef.setInput('appearance', 'filled');
    fixture.detectChanges();

    expect(button().classList).toContain('mat-mdc-unelevated-button');
    expect(button().textContent).toContain('Save');
  });

  it('should let a single input win over the button config', () => {
    fixture.componentRef.setInput('button', {
      id: 'save',
      label: 'Save',
      disabled: true,
      cssClass: 'from-config',
    });
    fixture.componentRef.setInput('label', 'Store');
    fixture.componentRef.setInput('disabled', false);
    fixture.componentRef.setInput('cssClass', 'from-input');
    fixture.detectChanges();

    expect(button().textContent).toContain('Store');
    expect(button().disabled).toBe(false);
    expect(button().classList).toContain('from-config');
    expect(button().classList).toContain('from-input');
  });

  it('should show the sub label under the label', () => {
    fixture.componentRef.setInput('label', 'Import');
    fixture.componentRef.setInput('subLabel', 'Upload file');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.lf-button-sublabel').textContent).toContain(
      'Upload file',
    );
  });

  it('should emit clicks but not while loading', () => {
    const clicks: MouseEvent[] = [];
    component.buttonClick.subscribe((event: MouseEvent) => clicks.push(event));
    fixture.componentRef.setInput('label', 'Save');
    fixture.detectChanges();

    button().click();
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();
    button().click();

    expect(clicks.length).toBe(1);
  });

  it('should split off a menu button only for filled or outlined buttons', () => {
    const host: ComponentFixture<SplitHostComponent> = TestBed.createComponent(SplitHostComponent);
    host.detectChanges();
    expect(host.nativeElement.querySelector('.lf-button-split')).toBeNull();

    host.componentRef.setInput('appearance', 'outlined');
    host.detectChanges();
    expect(host.nativeElement.querySelectorAll('.lf-button-split button').length).toBe(2);
  });
});
