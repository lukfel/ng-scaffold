# Documentation
## Introduction

This Angular library provides a foundational scaffold for modern web and mobile applications. It includes essential UI elements such as a header, sidebar, drawer, footer, floating button, and built-in services for theme switching, language switching, snackbar notifications, dialog management, and breakpoint detection. Simply wrap your `router-outlet` with the `lf-scaffold` element and configure the `ScaffoldConfig` within the `ScaffoldService`.

- **NPM**: [@lukfel/ng-scaffold](https://www.npmjs.com/package/@lukfel/ng-scaffold)
- **Demo**: [lukfel.github.io/ng-scaffold](https://lukfel.github.io/ng-scaffold)
- **Examples**: [Uglygotchi](https://www.uglygotchi.at), [What a Waste](https://www.what-a-waste.at), [Create a Tournament](https://www.create-a-tournament.com), [Wowen](https://www.wowen.at)




## Installation
Install the package using `npm install` or `ng add` (with experimental Angular schematics):

```sh
npm install @lukfel/ng-scaffold
```

```sh
ng add @lukfel/ng-scaffold
```

The ng add command will additionally try to perform the following actions:
* Import `ScaffoldComponent` in root
* Inject `ScaffoldService` and initialize `ScaffoldConfig`
* Wrap template with `<lf-scaffold>`
* Include styles


## Component
Import the `ScaffoldComponent` into your `app.module.ts` or `app.component.ts` (standalone).

```ts
import { ScaffoldComponent } from '@lukfel/ng-scaffold';

  ...
  imports: [
    ScaffoldComponent
  ]
```

### (Optional) Provider
The library uses the built-in logging service `Logger` to log debugging events when a `ScaffoldLibraryConfig` is provided and `debugging` is set to `true`. Logging is automatically disabled in production mode when `production` is set to `true`.

```ts
import { provideScaffold } from '@lukfel/ng-scaffold';
import { isDevMode } from '@angular/core';

  ...
  providers: [
    provideScaffold({
      production: !isDevMode(),
      debugging: isDevMode()
    })
  ]
```




## Configuration
Import the `ScaffoldService` in `app.component.ts` to manage the `ScaffoldConfig`.

```ts
import { ScaffoldService } from '@lukfel/ng-scaffold';

export class AppComponent {

  private scaffoldService = inject(ScaffoldService);

  private scaffoldConfig: ScaffoldConfig = {
    // Create your own config or generate it at https://lukfel.github.io/ng-scaffold
    headerConfig: { enable: true, title: 'Scaffold works!' }
  };

  constructor() {
    this.scaffoldService.scaffoldConfig = this.scaffoldConfig;
  }
}
```

### (Optional) Update Configuration
The `ScaffoldService` provides `updateScaffoldProperty()` to partially update the `ScaffoldConfig` in a type-safe way. It performs an immutable update, creating a new configuration object with the updated property and emits the new state.

```ts
import { ScaffoldService, DrawerConfig, HeaderConfig, MenuButton } from '@lukfel/ng-scaffold';

export class AppComponent {

  ...

  // Example #1: Toggle the drawer open state
  public toggleDrawer(): void {
    const open: boolean = this.scaffoldService?.scaffoldConfig?.drawerConfig?.open || false;
    this.scaffoldService.updateScaffoldProperty('drawerConfig', { open: !open });
  }

  // Example #2: Enable the header input field
  public enableHeaderInput(): void {
    this.scaffoldService.updateScaffoldProperty('headerConfig', inputConfig: { enable: true });
  }

  // Example #2: Add new button to navbar
  public addNavbarButton(button: MenuButton): void {
    const currentNavbarConfig: NavbarConfig = this.scaffoldService.scaffoldConfig.navbarConfig;
    this.scaffoldService.updateScaffoldProperty('navbarConfig', { menuButtons: [...currentNavbarConfig.menuButtons, button] });
  }
}
```




## Template
Wrap your application’s content inside the `lf-scaffold` component in `app.component.html`.

```html
<lf-scaffold>
  <ng-container drawerContent></ng-container>   <!-- (Optional) content projection for drawer -->
  <router-outlet></router-outlet>
</lf-scaffold>
```




## Styling
Import the styles in your `styles.scss` and apply the default theme.

* **Note:** The library’s styles include Material icons and Roboto font styles.

```scss
@use "@lukfel/ng-scaffold/styles" as lf;
@include lf.scaffold-theme-m3();        // Include default theme
```

* **Note:** `ng add` sets this up for you and can generate the Material 2 variant instead.

### (Optional) Custom Themes
To customize the default theme, define a new theme map specifying `primary` and `tertiary` colors using Material palettes. `theme-type` takes `light`, `dark` or `color-scheme` (follows the OS setting). Pass your custom theme to `lf.scaffold-theme-m3($my-theme)`.

```scss
@use "@lukfel/ng-scaffold/styles" as lf;
@use '@angular/material' as mat;

// Define theme (use Material palettes or create your own)
$base-theme: (
  primary: mat.$rose-palette,
  tertiary: mat.$blue-palette,
  theme-type: light
);

@include lf.scaffold-theme-m3($base-theme);
```

### (Optional) Multiple Themes
To switch between multiple themes dynamically, define additional themes using `lf.scaffold-colors-m3($theme, 'theme-class')`, then apply the class to the `<body class="theme-class">` tag.

* **Note:** The `ThemeService` allows dynamic theme switching.

```scss
@use "@lukfel/ng-scaffold/styles" as lf;
@use '@angular/material' as mat;

// Define themes (use Material palettes or create your own)
$base-theme: (
  primary: mat.$rose-palette,
  tertiary: mat.$blue-palette,
  theme-type: light
);

$theme2: (
  primary: mat.$rose-palette,
  tertiary: mat.$blue-palette,
  theme-type: dark
);

// Include themes (use ThemeService to switch between themes)
@include lf.scaffold-theme-m3($base-theme);
@include lf.scaffold-colors-m3($theme2, 'theme2');
```

### (Optional) Custom Typography
To change the default typography from Roboto, pass an additional parameter ``font-family`` in the theme map.

* **Note:** Don't forget to also import and set the font-family in the styles.

```scss
@use "@lukfel/ng-scaffold/styles" as lf;
@use '@angular/material' as mat;

$base-theme: (
  primary: mat.$rose-palette,
  tertiary: mat.$blue-palette,
  theme-type: light,
  font-family: 'Comic Sans'
);

@include lf.scaffold-theme-m3($base-theme);

body {
    font-family: "Comic Sans MS" !important;
}
```

### (Optional) Roboto Faces
All Roboto weights (100, 300, 400, 500, 700) and their italics are included by default, and Angular preloads every face it finds. Limit them to the ones your app uses.

```scss
@use "@lukfel/ng-scaffold/styles" as lf with (
  $roboto-weights: (400, 500, 700),
  $roboto-italic: false
);
```

### (Optional) Material 2 Theming
Material 2 is still supported through `lf.scaffold-theme-m2($theme)` and `lf.scaffold-colors-m2($theme, 'theme-class')`. Its theme map uses `primary`, `accent`, `warn` and `dark`, with palettes from `mat.m2-define-palette()`. Use one API or the other, not both.

* **Note:** To keep the exact colors of an existing Material 2 theme after moving to Material 3, pass the same M2 palettes as `m2-compat` to `lf.scaffold-theme-m3()`.




## Events
There are two ways to listen to scaffold user events (button clicks, input changes, ...):

### (Recommended) Option 1 – Subscribe to Event Observables
Subscribe to the event Observables and listen to changes
```ts
private scaffoldService = inject(ScaffoldService);
private router = inject(Router);

constructor() {
  // Listen to click events (header menu and navbar buttons - click)
  this.scaffoldService.buttonClickEventValue$.subscribe((id: string) => {
    this.router.navigate([id]);
  });

  // Listen to header input change events (header input field - change)
  this.scaffoldService.headerInputChangeValue$.subscribe((value: string) => {
    ...
  });
}
```

### Option 2 – Use Output Events
Specify the needed output events and call custom methods
```html
<lf-scaffold
  (headerButtonClickEvent)="headerButtonClickEvent($event)"
  (headerInputSubmitEvent)="headerInputSubmitEvent($event)"
  (headerInputChangeEvent)="headerInputChangeEvent($event)"
  (navbarButtonClickEvent)="navbarButtonClickEvent($event)">
  <router-outlet></router-outlet>
</lf-scaffold>
```

```ts
// Listen to header click events (header menu buttons - click)
public headerButtonClickEvent(id: string): void {
  this.router.navigate([id]);
}

// Listen to header input submit events (header input field - submit)
public headerInputSubmitEvent(value: string): void {
  ...
}

// Listen to header input change events (header input field - change)
public headerInputChangeEvent(value: string): void {
  ...
}

// Listen to navbar click events (navbar menu buttons - click)
public navbarButtonClickEvent(id: string): void {
  this.router.navigate([id]);
}
```




## (Optional) Floating Button Anchor
By default the floating button sits at the `horizontalPosition` of the whole content. To centre it under one element instead, such as the list column of a split layout, put `lfFloatingButtonAnchor` on that element:

```html
<div class="split">
  <div lfFloatingButtonAnchor>
    <!-- list -->
  </div>
  <div>
    <!-- detail -->
  </div>
</div>
```

```ts
import { FloatingButtonAnchorDirective } from '@lukfel/ng-scaffold';

@Component({
  imports: [FloatingButtonAnchorDirective],
})
```

* **Note:** The button follows the element when the window, the drawer or the element itself changes size, and returns to its `horizontalPosition` once the element is gone (e.g. hidden by an `@if`)



## (Optional) Additional Services
This library includes several utility services:

- **`Logger`** – Development-only logging
- **`SnackbarService`** – Display snackbar notifications
- **`DialogService`** – Display custom dialogs
- **`BreakpointService`** – Detect screen breakpoints
- **`ThemeService`** – Manage themes dynamically
- **`RouterService`** – Track route changes and retrieve route history
- **`SeoService`** – Manage meta tags
- **`LocalStorageService`** – Handle local storage
- **`TranslationService`** – Switch languages at runtime with per-locale JSON files

### Logger
Logs information during development and hides all logs during production.

* **Note:** Use the provoder `provideScaffold({ production: !isDevMode() })` to disable logs in production

```ts
import { Logger } from '@lukfel/ng-scaffold';

export class AppComponent {

  private logger = inject(Logger);
  
  // Generic api call with logging
  public apiCallWithLogging(): void {
    this.apiService.apiCall().then(result => {
      this.logger.log(result);
    }).catch(error => {
      this.logger.error('[Api - Call]', error);
    });
  }
}
```

#### (Optional) Server Logging
With a URL or a class, `Logger.error(message, error)` and uncaught errors (`[Global - Uncaught]`) are also reported to a server, in production too. Only the message and the error's `name`, `code`, `message` and first stack lines are sent, never further `args`. Query strings are stripped, status `0` HTTP errors skipped, each message is sent once per session (max. 10), batched every 5 s.

```ts
// POST { entries: LogEntry[] } through your HttpClient, marked with SKIP_SERVER_LOGGING for your interceptors
provideScaffold({ serverLoggingUrl: '/api/log' })

// Or any other transport; the class wins if both are given
provideScaffold({
  serverLogger: ErrorReporter, // implements LogReporter { report(entries: LogEntry[]): Promise<void> }
  serverLoggerOptions: { batchDelay: 5000, maxPerSession: 10, beforeSend: (entry) => entry }, // null drops it
})
```

### SnackbarService
Provides basic methods to display simple snackbar notifications with or without actions.

```ts
import { SnackbarService } from '@lukfel/ng-scaffold';

export class AppComponent {

  private snackbarService = inject(SnackbarService);
  
  // Generic api call with snackbar response
  public apiCallWithSnackbarResponse(): void {
    this.apiService.apiCall().then(result => {
      this.snackbarService.openSnackbar('Call was successful');
    }).catch(error => {
      this.snackbarService.openSnackbar('Call was not successful');
    });
  }
}
```

### DialogService
Includes a basic confirmation dialog thar returns a `Promise`. Use the method `openCustomDialog` to pass your own dialog template and config.

```ts
import { DialogService } from '@lukfel/ng-scaffold';

export class AppComponent {

  private dialogService = inject(DialogService);
  
  // Generic api call with a subsequent confirmation dialog
  public apiCallWithDialogConfirmation(): void {
    this.dialogService.openConfirmDialog('Do you really want to make this api call?').then(response => {
      // If the user confirmed the dialog, go through with the api call
      if(response === true) {
        this.apiService.apiCall().then(result => {
          ...
        }).catch(error => {
          ...
        }); 
      }
    });
  }
}
```

### BreakpointService
Allows you to subscribe to breakpoint changes.

```ts
import { BreakpointService } from '@lukfel/ng-scaffold';

export class AppComponent {

  private breakpointService = inject(BreakpointService);

  constructor() {
    this.breakpointService.breakpoint$.subscribe((result: BreakpointState) => {
      // Check which breakpoint is active
      if (result.breakpoints[Breakpoints.XSmall]) {
        ...
      } else if (result.breakpoints[Breakpoints.Small]) {
        ...
      } else if (result.breakpoints[Breakpoints.Medium]) {
        ...
      } else if (result.breakpoints[Breakpoints.Large]) {
        ...
      }
    });
  }
}
```

### ThemeService
Dynamically change between your defined themes.

* **Note:** The theme must be defined and included in your styles

```ts
import { ThemeService } from '@lukfel/ng-scaffold';

export class AppComponent {

  constructor(private themeService: ThemeService) {
    this.themeService.setTheme('my-theme2', true);    // set theme and store in local storage (using the built in LocalStorageService)
  }
}
```

### TranslationService
Switches the application language at runtime by loading a separate JSON file per locale (e.g. `de.json`, `en.json`) that share the same keys. Keys missing from a locale are automatically resolved from the `fallbackLocale`.

* **Note:** Configure the available locales in the `provideScaffold` provider and serve the `<locale>.json` files from the configured `path` (default `assets/i18n/`)

```ts
import { provideScaffold } from '@lukfel/ng-scaffold';

  ...
  providers: [
    provideScaffold({
      language: {
        locales: ['de', 'en'],    // available locales (also drives a language picker)
        fallbackLocale: 'en',     // used when a locale is unknown or a key is missing
        path: 'assets/i18n/',     // (Optional) base path of the <locale>.json files
        persist: true             // (Optional) store the active locale in local storage
      }
    })
  ]
```

Inject the `TranslationService` to read the translations and switch the locale. Each app keeps its own strongly-typed `TransMap` interface and reads the labels through the typed accessors.

```ts
import { TranslationService } from '@lukfel/ng-scaffold';

export class AppComponent {

  private translationService = inject(TranslationService);

  // Typed signal of the active translations (empty until the first load)
  public transMap = this.translationService.transMapAs<TransMap>();

  // Active locale and all configured locales (e.g. for a language picker)
  public locale = this.translationService.locale;
  public locales = this.translationService.locales;

  // Switch the active language (persisted according to the config)
  public changeLanguage(locale: string): void {
    this.translationService.setLocale(locale);
  }
}
```

* **Note:** For observable consumers use `locale$` and `transMap$` (or the typed `transMapStream<TransMap>()`, which only emits once translations are loaded). Track the loading state with the `loading` signal or `loading$`.




## (Optional) Standalone Components
In addition to the scaffold components provided by default by the the `ScaffoldComponent` there are several standalone components that can be utilized.

* **Note:** Standalone components must be imported manually and are not part of the `ScaffoldComponent` import

### List
A standalone Material Design inspired list and table hybrid component for displaying structured
collections of items. It supports avatars, titles, subtitles, actions, menus, selections and
dragging —
making it ideal for dashboards, inventories, and administrative views.

```ts
import { ListComponent } from '@lukfel/ng-scaffold';
```

```ts
import { ListConfig, ListHeader, ListItem, MenuButton } from '@lukfel/ng-scaffold';

public listConfig = signal<ListConfig>({    // (Optional) list config
  enableSelection: true,
  enableDragging: true,
  initialSortToken: 'title',
  initialSortAsc: true,
  showDividers: true
});

public listHeader = signal<ListHeader>({    // (Optional) list header
  matIcon: 'sort',
  items: [
    { title: 'Items', sortToken: 'title' }
  ]
});

public listItems = signal<ListItem[]>([
  { id: 1, svgIcon: 'logo', title: 'Item 2', subtitle: 'I am disabled', disabled: true },
  { id: 0, avatar: 'img/logos/ic_launcher-web.png', title: 'Item 1', subtitle: 'I am clickable', clickable: true },
  { id: 2, matIcon: 'person', title: 'Item 3', subtitle: 'I have no edit buton', hiddenButtonIds: ['edit'] },
]);

public listButtons = signal<MenuButton[]>([     // (Optional) list buttons
  { id: 'edit', matIcon: 'edit' },
  { id: 'delete', matIcon: 'delete', cssClass: 'warn' },
  {                                            // A button with menuButtons opens a menu
    id: 'more',
    matIcon: 'more_vert',
    menuButtons: [
      { id: 'share', matIcon: 'share', label: 'Share' },
      { id: 'archive', matIcon: 'archive', label: 'Archive' }
    ]
  }
]);

// (Optional) Handle sort events
public onListSortChange(event: { sortToken: string, sortAsc: boolean }): void {
  if (event?.sortToken === 'title') {
    this.listItems().sort((a, b) => {
      if (!a.title || !b.title) return 0;
      if (event.sortAsc) return a.title.localeCompare(b.title);
      return b.title.localeCompare(a.title);
    });
  }
}

public onListSelectionChange(items: ListItem[]): void {
  // handle selection change
}

public onListButtonClick(event: { buttonId: string, item: ListItem }): void {
  // handle button click, menu entries report their own id here too
}

public onListItemClick(item: ListItem): void {
  // handle item click
}
```

```html
<lf-list
  [config]="listConfig()"
  [header]="listHeader()"
  [items]="listItems()"
  [buttons]="listButtons()"
  (sortChangeEvent)="onListSortChange($event)"
  (selectionChangeEvent)="onListSelectionChange()"
  (buttonClickEvent)="onListButtonClick($event)"
  (itemClickEvent)="onListItemClick($event)"></lf-list>
```

### File-Upload
A standalone Material Design styled button for selecting and uploading files. It wraps a hidden
native file input and exposes a simple, customizable interface with built-in icon, tooltip, and
state management.

```ts
import { FileUploadComponent } from '@lukfel/ng-scaffold';
```

```ts
public onFileChange(file: File): void {
  // handle file upload
}
```

```html
<lf-file-upload
  color="accent"
  label="Upload File"
  matIcon="upload"
  accept="*"
  (fileChangeEvent)="onFileChange($event)"></lf-file-upload>
```

### Color-Picker
A standalone Material Design styled button for picking colors (uses native design on Safari). It wraps a hidden native color
input and exposes a simple, customizable interface with built-in icon, tooltip, and state
management.

```ts
import { ColorPickerComponent } from '@lukfel/ng-scaffold';
```

```ts
public onColorChange(color: string): void {
  // handle color pick
}
```

```html
<lf-color-picker
  color="accent"
  label="Pick Color"
  matIcon="color_lens"
  (colorChangeEvent)="onColorChange($event)"></lf-color-picker>
```

### Placeholder
A standalone UI component designed to display an informative placeholder or empty state when no
data is available. It provides a structured layout for an icon, heading, message, and optional
action — helping guide users toward the next step.

```ts
import { PlaceholderComponent } from '@lukfel/ng-scaffold';
```

```ts
import { PlaceholderConfig } from '@lukfel/ng-scaffold';

public placeholderConfig = signal<PlaceholderConfig>({
  matIcon: 'widgets',
  title: 'Title',
  message: 'This is a placeholder message.',
  button: {
    id: 'placeholder',
    label: 'ACTION'
  }
});

public onPlaceholderButtonClick(): void {
  // handle placeholder click
}
```

```html
<lf-placeholder
  [placeholderConfig]="placeholderConfig()"
  (buttonClickEvent)="onPlaceholderButtonClick()"></lf-placeholder>
```

### Notification
A standalone standalone Material Design inspired notification component for displaying transient
messages to users. It supports different severity levels (primary, accent, warn), optional
icons, optional actions, and links.

```ts
import { NotificationComponent } from '@lukfel/ng-scaffold';
```

```ts
import { NotificationConfig } from '@lukfel/ng-scaffold';

public notificationConfig = signal<NotificationConfig>({
  color: 'accent',
  matIcon: 'info',
  message: 'This is an info notification with action.',
  static: true,
  button: {
    id: 'notification',
    label: 'ACTION',
    matIcon: 'auto_awesome'
  }
});

public onNotificationClick(): void {
  // handle notification click
}
```

```html
<lf-notification
  [notificationConfig]="notificationConfig()"
  (buttonClickEvent)="onNotificationClick()"></lf-notification>
```




## (Optional) Interceptors
Intercept HTTP Calls and automatically show a loading spinner.

* **Note:** The loading spinner can also be manually shown by udpating the value for `scaffoldConfig.loading` in the `ScaffoldService`

```ts
import { ScaffoldLoadingInterceptor } from '@lukfel/ng-scaffold';

  ...
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ScaffoldLoadingInterceptor,
      multi: true
    }
  ]
```