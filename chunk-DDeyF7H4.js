import {d,B as Bh,X as Xfe,Z as Zfe,r as rs,M as Mi$1,p as pe,j,O as Oe,n as nv,q as qe,J,y,R,w as wc,k as ki$1,F as Fc,N as Nc,T as Th,P as Pc,V as Vc,A as Ah,L as Lc,m as mb,a as FM,b as PM,c as pS,h as hS,e as Rb,f as Ri$1,g as Ai$1,v as vS,_ as _S,i as an,D as Di$1,l as ehe,Q as Qr$1,o as _,K,s as v,t as Z,u as P,x as Nt,z as D,C as Ze$1,E as On$1,G as p,H as w,I as NO,S as Pt,U as x,W as tv,Y as Mz,$ as ooe,a0 as toe,a1 as noe,a2 as roe,a3 as ioe,a4 as Hn$1,a5 as st,a6 as $,a7 as U,a8 as si$1,a9 as xe,aa as Mt,ab as Ye,ac as F$1,ad as A,ae as O,af as Te,ag as V,ah as E,ai as b,aj as Ke,ak as tt$1,al as ct,am as ye,an as ri,ao as oi,ap as ke,aq as et$1,ar as Q,as as Ie,at as G,au as re,av as Be,aw as I,ax as ot,ay as fe,az as he,aA as gn,aB as Bn$1,aC as Se,aD as de,aE as ft,aF as Yr,aG as Lr,aH as ht,aI as Gt,aJ as jt,aK as Xe,aL as rt,aM as sn,aN as vt,aO as ut,aP as L,aQ as hr,aR as Ih,aS as B,aT as ze,aU as fr,aV as fS,aW as Ii$1,aX as cfe,aY as Fn$1,aZ as Ln$1,a_ as Ct,a$ as _b,b0 as Kr,b1 as G_,b2 as Jue,b3 as efe,b4 as Oc,b5 as ji$1,b6 as pt,b7 as ee,b8 as NM,b9 as ub,ba as fb,bb as U_,bc as Rh,bd as L$1,be,bf as j_,bg as K_,bh as yt,bi as TP,bj as Yi$1,bk as Le,bl as gb,bm as ij,bn as rj,bo as Na,bp as un,bq as Xt,br as Tt,bs as me,bt as h,bu as M,bv as St,bw as Uo,bx as Oo,by as No,bz as W,bA as q,bB as $u,bC as Zs,bD as Nl,bE as Ys,bF as Me,bG as We,bH as Kt}from'./main-XCZGCAOG.js';import {F}from'./chunk-DnybrDrS.js';var Sn=new b("CdkAccordion");var Mn=(()=>{class i{accordion=d(Sn,{optional:true,skipSelf:true});_changeDetectorRef=d(Se);_expansionDispatcher=d(tt$1);_openCloseAllSubscription=de.EMPTY;closed=new V;opened=new V;destroyed=new V;expandedChange=new V;id=d(Ke).getId("cdk-accordion-child-");get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let n=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,n);}else this.closed.emit();this._changeDetectorRef.markForCheck();}}_expanded=false;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e);}_disabled=j(false);_removeUniqueSelectionListener=()=>{};ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,n)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===n&&this.id!==e&&(this.expanded=false);}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions());}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe();}toggle(){this.disabled||(this.expanded=!this.expanded);}close(){this.disabled||(this.expanded=false);}open(){this.disabled||(this.expanded=true);}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e);})}static \u0275fac=function(n){return new(n||i)};static \u0275dir=L({type:i,selectors:[["cdk-accordion-item"],["","cdkAccordionItem",""]],inputs:{expanded:[2,"expanded","expanded",Q],disabled:[2,"disabled","disabled",Q]},outputs:{closed:"closed",opened:"opened",destroyed:"destroyed",expandedChange:"expandedChange"},exportAs:["cdkAccordionItem"],features:[Be([{provide:Sn,useValue:void 0}])]})}return i})(),En=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=$({type:i});static \u0275inj=U({})}return i})();var qn=["body"],jn=["bodyWrapper"],Wn=[[["mat-expansion-panel-header"]],"*",[["mat-action-row"]]],Kn=["mat-expansion-panel-header","*","mat-action-row"];function Qn(i,c){}var Un=[[["mat-panel-title"]],[["mat-panel-description"]],"*"],Xn=["mat-panel-title","mat-panel-description","*"];function Yn(i,c){i&1&&(Xe(0,"span",1),Yi$1(),Xe(1,"svg",2),St(2,"path",3),rt()());}var Tn=new b("MAT_ACCORDION"),On=new b("MAT_EXPANSION_PANEL"),Ze=(()=>{class i{_template=d(ut);_expansionPanel=d(On,{optional:true});static \u0275fac=function(n){return new(n||i)};static \u0275dir=L({type:i,selectors:[["ng-template","matExpansionPanelContent",""]]})}return i})(),In=new b("MAT_EXPANSION_PANEL_DEFAULT_OPTIONS"),Je=(()=>{class i extends Mn{_viewContainerRef=d(Mt);_animationsDisabled=Ye();_document=d(F$1);_ngZone=d(A);_elementRef=d(O);_renderer=d(Te);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e;}_hideToggle=false;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e;}_togglePosition;afterExpand=new V;afterCollapse=new V;_inputChanges=new E;accordion=d(Tn,{optional:true,skipSelf:true});_lazyContent;_body;_bodyWrapper;_portal;_headerId=d(Ke).getId("mat-expansion-panel-header-");constructor(){super();let e=d(In,{optional:true});this._expansionDispatcher=d(tt$1),e&&(this.hideToggle=e.hideToggle);}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":false}_getExpandedState(){return this.expanded?"expanded":"collapsed"}toggle(){this.expanded=!this.expanded;}close(){this.expanded=false;}open(){this.expanded=true;}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(ct(null),ye(()=>this.expanded&&!this._portal),Oe(1)).subscribe(()=>{this._portal=new ri(this._lazyContent._template,this._viewContainerRef);}),this._setupAnimationEvents();}ngOnChanges(e){this._inputChanges.next(e);}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete();}_containsFocus(){if(this._body){let e=this._document.activeElement,n=this._body.nativeElement;return e===n||n.contains(e)}return  false}_transitionEndListener=({target:e,propertyName:n})=>{e===this._bodyWrapper?.nativeElement&&n==="grid-template-rows"&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit();});};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,"transitionend",this._transitionEndListener),e.classList.add("mat-expansion-panel-animations-enabled");},200);});}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=R({type:i,selectors:[["mat-expansion-panel"]],contentQueries:function(n,t,a){if(n&1&&gn(a,Ze,5),n&2){let h;fe(h=he())&&(t._lazyContent=h.first);}},viewQuery:function(n,t){if(n&1&&ot(qn,5)(jn,5),n&2){let a;fe(a=he())&&(t._body=a.first),fe(a=he())&&(t._bodyWrapper=a.first);}},hostAttrs:[1,"mat-expansion-panel"],hostVars:4,hostBindings:function(n,t){n&2&&I("mat-expanded",t.expanded)("mat-expansion-panel-spacing",t._hasSpacing());},inputs:{hideToggle:[2,"hideToggle","hideToggle",Q],togglePosition:"togglePosition"},outputs:{afterExpand:"afterExpand",afterCollapse:"afterCollapse"},exportAs:["matExpansionPanel"],features:[Be([{provide:Tn,useValue:void 0},{provide:On,useExisting:i}]),ke,et$1],ngContentSelectors:Kn,decls:9,vars:4,consts:[["bodyWrapper",""],["body",""],[1,"mat-expansion-panel-content-wrapper"],["role","region",1,"mat-expansion-panel-content",3,"id"],[1,"mat-expansion-panel-body"],[3,"cdkPortalOutlet"]],template:function(n,t){n&1&&(Ie(Wn),G(0),_(1,"div",2,0)(3,"div",3,1)(5,"div",4),G(6,1),Ze$1(7,Qn,0,0,"ng-template",5),v(),G(8,2),v()()),n&2&&(p(),re("inert",t.expanded?null:""),p(2),w("id",t.id),re("aria-labelledby",t._headerId),p(4),w("cdkPortalOutlet",t._portal));},dependencies:[oi],styles:[`.mat-expansion-panel {
  box-sizing: content-box;
  display: block;
  margin: 0;
  overflow: hidden;
}
.mat-expansion-panel.mat-expansion-panel-animations-enabled {
  transition: margin 225ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel {
  position: relative;
  background: var(--mat-expansion-container-background-color, var(--mat-sys-surface));
  color: var(--mat-expansion-container-text-color, var(--mat-sys-on-surface));
  border-radius: var(--mat-expansion-container-shape, 12px);
}
.mat-expansion-panel:not([class*=mat-elevation-z]) {
  box-shadow: var(--mat-expansion-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}
.mat-accordion .mat-expansion-panel:not(.mat-expanded), .mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing) {
  border-radius: 0;
}
.mat-accordion .mat-expansion-panel:first-of-type {
  border-top-right-radius: var(--mat-expansion-container-shape, 12px);
  border-top-left-radius: var(--mat-expansion-container-shape, 12px);
}
.mat-accordion .mat-expansion-panel:last-of-type {
  border-bottom-right-radius: var(--mat-expansion-container-shape, 12px);
  border-bottom-left-radius: var(--mat-expansion-container-shape, 12px);
}
@media (forced-colors: active) {
  .mat-expansion-panel {
    outline: solid 1px;
  }
}

.mat-expansion-panel-content-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: 100%;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper {
  transition: grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
  grid-template-rows: 1fr;
}
@supports not (grid-template-rows: 0fr) {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}
@media print {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}

.mat-expansion-panel-content {
  display: flex;
  flex-direction: column;
  overflow: visible;
  min-height: 0;
  visibility: hidden;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content {
  transition: visibility 190ms linear;
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper > .mat-expansion-panel-content {
  visibility: visible;
}
.mat-expansion-panel-content {
  font-family: var(--mat-expansion-container-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-expansion-container-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-expansion-container-text-weight, var(--mat-sys-body-large-weight));
  line-height: var(--mat-expansion-container-text-line-height, var(--mat-sys-body-large-line-height));
  letter-spacing: var(--mat-expansion-container-text-tracking, var(--mat-sys-body-large-tracking));
}

.mat-expansion-panel-body {
  padding: 0 24px 16px;
}

.mat-expansion-panel-spacing {
  margin: 16px 0;
}
.mat-accordion > .mat-expansion-panel-spacing:first-child, .mat-accordion > *:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-top: 0;
}
.mat-accordion > .mat-expansion-panel-spacing:last-child, .mat-accordion > *:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-bottom: 0;
}

.mat-action-row {
  border-top-style: solid;
  border-top-width: 1px;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding: 16px 8px 16px 24px;
  border-top-color: var(--mat-expansion-actions-divider-color, var(--mat-sys-outline));
}
.mat-action-row .mat-button-base,
.mat-action-row .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-action-row .mat-button-base,
[dir=rtl] .mat-action-row .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}
`],encapsulation:2})}return i})();var Dn=(()=>{class i{panel=d(Je,{host:true});_element=d(O);_focusMonitor=d(Bn$1);_changeDetectorRef=d(Se);_parentChangeSubscription=de.EMPTY;constructor(){d(ft).load(Yr);let e=this.panel,n=d(In,{optional:true}),t=d(new Lr("tabindex"),{optional:true}),a=e.accordion?e.accordion._stateChanges.pipe(ye(h=>!!(h.hideToggle||h.togglePosition))):ht;this.tabIndex=parseInt(t||"")||0,this._parentChangeSubscription=Gt(e.opened,e.closed,a,e._inputChanges.pipe(ye(h=>!!(h.hideToggle||h.disabled||h.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(ye(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,"program")),n&&(this.expandedHeight=n.expandedHeight,this.collapsedHeight=n.collapsedHeight);}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle();}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return !this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:jt(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,n){e?this._focusMonitor.focusVia(this._element,e,n):this._element.nativeElement.focus(n);}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this);});}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element);}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=R({type:i,selectors:[["mat-expansion-panel-header"]],hostAttrs:["role","button",1,"mat-expansion-panel-header","mat-focus-indicator"],hostVars:13,hostBindings:function(n,t){n&1&&P("click",function(){return t._toggle()})("keydown",function(h){return t._keydown(h)}),n&2&&(re("id",t.panel._headerId)("tabindex",t.disabled?-1:t.tabIndex)("aria-controls",t._getPanelId())("aria-expanded",t._isExpanded())("aria-disabled",t.panel.disabled),vt("height",t._getHeaderHeight()),I("mat-expanded",t._isExpanded())("mat-expansion-toggle-indicator-after",t._getTogglePosition()==="after")("mat-expansion-toggle-indicator-before",t._getTogglePosition()==="before"));},inputs:{expandedHeight:"expandedHeight",collapsedHeight:"collapsedHeight",tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:sn(e)]},ngContentSelectors:Xn,decls:5,vars:3,consts:[[1,"mat-content"],[1,"mat-expansion-indicator"],["xmlns","http://www.w3.org/2000/svg","viewBox","0 -960 960 960","aria-hidden","true","focusable","false"],["d","M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"]],template:function(n,t){n&1&&(Ie(Un),Xe(0,"span",0),G(1),G(2,1),G(3,2),rt(),D(4,Yn,3,0,"span",1)),n&2&&(I("mat-content-hide-toggle",!t._showToggle()),p(4),x(t._showToggle()?4:-1));},styles:[`.mat-expansion-panel-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 24px;
  border-radius: inherit;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-header {
  transition: height 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header::before {
  border-radius: inherit;
}
.mat-expansion-panel-header {
  height: var(--mat-expansion-header-collapsed-state-height, 48px);
  font-family: var(--mat-expansion-header-text-font, var(--mat-sys-title-medium-font));
  font-size: var(--mat-expansion-header-text-size, var(--mat-sys-title-medium-size));
  font-weight: var(--mat-expansion-header-text-weight, var(--mat-sys-title-medium-weight));
  line-height: var(--mat-expansion-header-text-line-height, var(--mat-sys-title-medium-line-height));
  letter-spacing: var(--mat-expansion-header-text-tracking, var(--mat-sys-title-medium-tracking));
}
.mat-expansion-panel-header.mat-expanded {
  height: var(--mat-expansion-header-expanded-state-height, 64px);
}
.mat-expansion-panel-header[aria-disabled=true] {
  color: var(--mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-expansion-panel-header:not([aria-disabled=true]) {
  cursor: pointer;
}
.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
  background: var(--mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
@media (hover: none) {
  .mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
    background: var(--mat-expansion-container-background-color, var(--mat-sys-surface));
  }
}
.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused, .mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused {
  background: var(--mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
.mat-expansion-panel-header._mat-animation-noopable {
  transition: none;
}
.mat-expansion-panel-header:focus, .mat-expansion-panel-header:hover {
  outline: none;
}
.mat-expansion-panel-header.mat-expanded:focus, .mat-expansion-panel-header.mat-expanded:hover {
  background: inherit;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before {
  flex-direction: row-reverse;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 16px 0 0;
}
[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 0 0 16px;
}

.mat-content {
  display: flex;
  flex: 1;
  flex-direction: row;
  overflow: hidden;
}
.mat-content.mat-content-hide-toggle {
  margin-right: 8px;
}
[dir=rtl] .mat-content.mat-content-hide-toggle {
  margin-right: 0;
  margin-left: 8px;
}
.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-left: 24px;
  margin-right: 0;
}
[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-right: 24px;
  margin-left: 0;
}

.mat-expansion-panel-header-title {
  color: var(--mat-expansion-header-text-color, var(--mat-sys-on-surface));
}

.mat-expansion-panel-header-title,
.mat-expansion-panel-header-description {
  display: flex;
  flex-grow: 1;
  flex-basis: 0;
  margin-right: 16px;
  align-items: center;
}
[dir=rtl] .mat-expansion-panel-header-title,
[dir=rtl] .mat-expansion-panel-header-description {
  margin-right: 0;
  margin-left: 16px;
}
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description {
  color: inherit;
}

.mat-expansion-panel-header-description {
  flex-grow: 2;
  color: var(--mat-expansion-header-description-color, var(--mat-sys-on-surface-variant));
}

.mat-expansion-panel-animations-enabled .mat-expansion-indicator {
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator {
  transform: rotate(180deg);
}
.mat-expansion-indicator::after {
  border-style: solid;
  border-width: 0 2px 2px 0;
  content: "";
  padding: 3px;
  transform: rotate(45deg);
  vertical-align: middle;
  color: var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));
  display: var(--mat-expansion-legacy-header-indicator-display, none);
}
.mat-expansion-indicator svg {
  width: 24px;
  height: 24px;
  margin: 0 -8px;
  vertical-align: middle;
  fill: var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));
  display: var(--mat-expansion-header-indicator-display, inline-block);
}

@media (forced-colors: active) {
  .mat-expansion-panel-content {
    border-top: 1px solid;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
}
`],encapsulation:2})}return i})();var Pn=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=$({type:i});static \u0275inj=U({imports:[En,si$1,xe]})}return i})();var Zn=["input"],Jn=["formField"],ei=["*"],Ne=class{source;value;constructor(c,e){this.source=c,this.value=e;}},ti={provide:Ih,useExisting:un(()=>et),multi:true},Bn=new b("MatRadioGroup"),ni=new b("mat-radio-default-options",{providedIn:"root",factory:()=>({color:"accent",disabledInteractive:false})}),et=(()=>{class i{_changeDetector=d(Se);_value=null;_name=d(Ke).getId("mat-radio-group-");_selected=null;_isInitialized=false;_labelPosition="after";_disabled=false;_required=false;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new V;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames();}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e==="before"?"before":"after",this._markRadiosForCheck();}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton());}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=true);}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton();}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck();}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck();}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck();}_disabledInteractive=false;ngAfterContentInit(){this._isInitialized=true,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null);});}ngOnDestroy(){this._buttonChanges?.unsubscribe();}_touch(){this.onTouched&&this.onTouched();}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck();});}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(n=>{n.checked=this.value===n.value,n.checked&&(this._selected=n);}));}_emitChangeEvent(){this._isInitialized&&this.change.emit(new Ne(this._selected,this._value));}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck());}writeValue(e){this.value=e,this._changeDetector.markForCheck();}registerOnChange(e){this._controlValueAccessorChangeFn=e;}registerOnTouched(e){this.onTouched=e;}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck();}static \u0275fac=function(n){return new(n||i)};static \u0275dir=L({type:i,selectors:[["mat-radio-group"]],contentQueries:function(n,t,a){if(n&1&&gn(a,He,5),n&2){let h;fe(h=he())&&(t._radios=h);}},hostAttrs:["role","radiogroup",1,"mat-mdc-radio-group"],inputs:{color:"color",name:"name",labelPosition:"labelPosition",value:"value",selected:"selected",disabled:[2,"disabled","disabled",Q],required:[2,"required","required",Q],disabledInteractive:[2,"disabledInteractive","disabledInteractive",Q]},outputs:{change:"change"},exportAs:["matRadioGroup"],features:[Be([ti,{provide:Bn,useExisting:i}])]})}return i})(),He=(()=>{class i{_elementRef=d(O);_changeDetector=d(Se);_focusMonitor=d(Bn$1);_radioDispatcher=d(tt$1);_defaultOptions=d(ni,{optional:true});_ngZone=d(A);_renderer=d(Te);_uniqueId=d(Ke).getId("mat-radio-");_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=false;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck());}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)));}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||"after"}set labelPosition(e){this._labelPosition=e;}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e);}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e;}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||"accent"}set color(e){this._color=e;}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e;}_disabledInteractive;change=new V;radioGroup;get inputId(){return `${this.id||this._uniqueId}-input`}_checked=false;_disabled=false;_required=false;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=Ye();_injector=d(B);constructor(){d(ft).load(Yr);let e=d(Bn,{optional:true}),n=d(new Lr("tabindex"),{optional:true});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??false,n&&(this.tabIndex=sn(n,0));}focus(e,n){n?this._focusMonitor.focusVia(this._inputElement,n,e):this._inputElement.nativeElement.focus(e);}_markForCheck(){this._changeDetector.markForCheck();}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,n)=>{e!==this.id&&n===this.name&&(this.checked=false);});}ngDoCheck(){this._updateTabIndex();}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,true).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch();}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,"click",this._onInputClick);});}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener();}_emitChangeEvent(){this.change.emit(new Ne(this,this._value));}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let n=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=true,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),n&&this.radioGroup._emitChangeEvent());}}_onTouchTargetClick(e){this._onInputInteraction(e),(!this.disabled||this.disabledInteractive)&&this._inputElement?.nativeElement.focus();}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck());}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault();};_updateTabIndex(){let e=this.radioGroup,n;if(!e||!e.selected||this.disabled?n=this.tabIndex:n=e.selected===this?this.tabIndex:-1,n!==this._previousTabIndex){let t=this._inputElement?.nativeElement;t&&(t.setAttribute("tabindex",n+""),this._previousTabIndex=n,ze(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===t&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===t&&this._inputElement.nativeElement.blur());});},{injector:this._injector}));}}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=R({type:i,selectors:[["mat-radio-button"]],viewQuery:function(n,t){if(n&1&&ot(Zn,5)(Jn,7,O),n&2){let a;fe(a=he())&&(t._inputElement=a.first),fe(a=he())&&(t._rippleTrigger=a.first);}},hostAttrs:[1,"mat-mdc-radio-button"],hostVars:19,hostBindings:function(n,t){n&1&&P("focus",function(){return t._inputElement.nativeElement.focus()}),n&2&&(re("id",t.id)("tabindex",null)("aria-label",null)("aria-labelledby",null)("aria-describedby",null),I("mat-primary",t.color==="primary")("mat-accent",t.color==="accent")("mat-warn",t.color==="warn")("mat-mdc-radio-checked",t.checked)("mat-mdc-radio-disabled",t.disabled)("mat-mdc-radio-disabled-interactive",t.disabledInteractive)("_mat-animation-noopable",t._noopAnimations));},inputs:{id:"id",name:"name",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],disableRipple:[2,"disableRipple","disableRipple",Q],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:sn(e)],checked:[2,"checked","checked",Q],value:"value",labelPosition:"labelPosition",disabled:[2,"disabled","disabled",Q],required:[2,"required","required",Q],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",Q]},outputs:{change:"change"},exportAs:["matRadioButton"],ngContentSelectors:ei,decls:13,vars:17,consts:[["formField",""],["input",""],["mat-internal-form-field","",3,"labelPosition"],[1,"mdc-radio"],["aria-hidden","true",1,"mat-mdc-radio-touch-target",3,"click"],["type","radio","aria-invalid","false",1,"mdc-radio__native-control",3,"change","id","checked","disabled","required"],["aria-hidden","true",1,"mdc-radio__background"],[1,"mdc-radio__outer-circle"],[1,"mdc-radio__inner-circle"],["mat-ripple","","aria-hidden","true",1,"mat-radio-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mat-ripple-element","mat-radio-persistent-ripple"],[1,"mdc-label",3,"for"]],template:function(n,t){n&1&&(Ie(),_(0,"div",2,0)(2,"div",3)(3,"div",4),P("click",function(h){return t._onTouchTargetClick(h)}),v(),_(4,"input",5,1),P("change",function(h){return t._onInputInteraction(h)}),v(),_(6,"div",6),Z(7,"div",7)(8,"div",8),v(),_(9,"div",9),Z(10,"div",10),v()(),_(11,"label",11),G(12),v()()),n&2&&(w("labelPosition",t.labelPosition),p(2),I("mdc-radio--disabled",t.disabled),p(2),w("id",t.inputId)("checked",t.checked)("disabled",t.disabled&&!t.disabledInteractive)("required",t.required),re("name",t.name)("value",t.value)("aria-label",t.ariaLabel)("aria-labelledby",t.ariaLabelledby)("aria-describedby",t.ariaDescribedby)("aria-disabled",t.disabled&&t.disabledInteractive?"true":null),p(5),w("matRippleTrigger",t._rippleTrigger.nativeElement)("matRippleDisabled",t._isRippleDisabled())("matRippleCentered",true),p(2),w("for",t.inputId));},dependencies:[fr,fS],styles:[`.mat-mdc-radio-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-radio-button .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--mat-radio-state-layer-size, 40px) - 20px) / 2);
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]):not(:focus) ~ .mdc-radio__background::before {
  opacity: 0.04;
  transform: scale(1);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-unselected-hover-icon-color, var(--mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-selected-hover-icon-color, var(--mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-selected-hover-icon-color, var(--mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-unselected-pressed-icon-color, var(--mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-selected-pressed-icon-color, var(--mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-selected-pressed-icon-color, var(--mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--mat-radio-state-layer-size, 40px);
  height: var(--mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-radio-button .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-radio-button .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-radio-button .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--mat-radio-state-layer-size, 40px);
  height: var(--mat-radio-state-layer-size, 40px);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:focus + .mdc-radio__background::before {
  transform: scale(1);
  opacity: 0.12;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-disabled-unselected-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface, currentColor));
  opacity: var(--mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-unselected-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-selected-icon-color, var(--mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-selected-icon-color, var(--mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-selected-focus-icon-color, var(--mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-selected-focus-icon-color, var(--mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled {
  pointer-events: auto;
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-disabled-unselected-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface, currentColor));
  opacity: var(--mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-radio-button label {
  cursor: pointer;
}
.mat-mdc-radio-button label:empty {
  display: none;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  background-color: var(--mat-radio-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before {
  background-color: var(--mat-radio-checked-ripple-color, var(--mat-sys-primary));
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before {
  background-color: var(--mat-radio-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-radio-button .mat-internal-form-field {
  color: var(--mat-radio-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-radio-label-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-radio-label-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-radio-label-text-size, var(--mat-sys-body-medium-size));
  letter-spacing: var(--mat-radio-label-text-tracking, var(--mat-sys-body-medium-tracking));
  font-weight: var(--mat-radio-label-text-weight, var(--mat-sys-body-medium-weight));
}
.mat-mdc-radio-button .mdc-radio--disabled + label {
  color: var(--mat-radio-disabled-label-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-radio-button .mat-radio-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.mat-mdc-radio-button .mat-radio-ripple > .mat-ripple-element {
  opacity: 0.14;
}
.mat-mdc-radio-button .mat-radio-ripple::before {
  border-radius: 50%;
}
.mat-mdc-radio-button .mdc-radio > .mdc-radio__native-control:focus:enabled:not(:checked) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-unselected-focus-icon-color, var(--mat-sys-on-surface));
}
.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-radio-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-radio-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--mat-radio-touch-target-size, 48px);
  width: var(--mat-radio-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--mat-radio-touch-target-display, block);
}
[dir=rtl] .mat-mdc-radio-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})}return i})(),Vn=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=$({type:i});static \u0275inj=U({imports:[hr,He,xe]})}return i})();var di=["trigger"],si=["panel"],ci=[[["mat-select-trigger"]],"*"],mi=["mat-select-trigger","*"];function pi(i,c){if(i&1&&(_(0,"span",4),K(1),v()),i&2){let e=h();p(),st(e.placeholder);}}function _i(i,c){i&1&&G(0);}function hi(i,c){if(i&1&&(_(0,"span",11),K(1),v()),i&2){let e=h(2);p(),st(e.triggerValue);}}function ui(i,c){if(i&1&&(_(0,"span",5),D(1,_i,1,0)(2,hi,2,1,"span",11),v()),i&2){let e=h();p(),x(e.customTrigger?1:2);}}function gi(i,c){if(i&1){let e=me();_(0,"div",12,1),P("keydown",function(t){W(e);let a=h();return q(a._handleKeydown(t))}),G(2,1),v();}if(i&2){let e=h();Tt(e.panelClass),I("mat-select-panel-animations-enabled",!e._animationsDisabled)("mat-primary",e._parentFormField?.color==="primary")("mat-accent",e._parentFormField?.color==="accent")("mat-warn",e._parentFormField?.color==="warn")("mat-undefined",!e._parentFormField?.color),re("id",e.id+"-panel")("aria-multiselectable",e.multiple)("aria-label",e.ariaLabel||null)("aria-labelledby",e._getPanelAriaLabelledby());}}var fi=new b("mat-select-scroll-strategy",{providedIn:"root",factory:()=>{let i=d(B);return ()=>Uo(i)}}),bi=new b("MAT_SELECT_CONFIG"),Ci=new b("MatSelectTrigger"),tt=class{source;value;constructor(c,e){this.source=c,this.value=e;}},Fn=(()=>{class i{_viewportRuler=d(Ln$1);_changeDetectorRef=d(Se);_elementRef=d(O);_dir=d(Ct,{optional:true});_idGenerator=d(Ke);_renderer=d(Te);_parentFormField=d(_b,{optional:true});ngControl=d(Kr,{self:true,optional:true});_liveAnnouncer=d(G_);_defaultOptions=d(bi,{optional:true});_animationsDisabled=Ye();_popoverLocation;_initialized=new E;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"}];_scrollOptionIntoView(e){let n=this.options.toArray()[e];if(n){let t=this.panel.nativeElement,a=Jue(e,this.options,this.optionGroups),h=n._getHostElement();e===0&&a===1?t.scrollTop=0:t.scrollTop=efe(h.offsetTop,h.offsetHeight,t.scrollTop,t.offsetHeight);}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0);}_getChangeEvent(e){return new tt(this,e)}_scrollStrategyFactory=d(fi);_panelOpen=false;_compareWith=(e,n)=>e===n;_uid=this._idGenerator.getId("mat-select-");_triggerAriaLabelledBy=null;_previousControl;_destroy=new E;_errorStateTracker;stateChanges=new E;disableAutomaticLabeling=true;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId("mat-select-value-");_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||"";get focused(){return this._focused||this._panelOpen}_focused=false;controlType="mat-select";trigger;panel;_overlayDir;panelClass;disabled=false;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e);}_disableRipple=j(false);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties();}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??false;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next();}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(Oc.required)??false}set required(e){this._required=e,this.stateChanges.next();}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e;}_multiple=false;disableOptionCentering=this._defaultOptions?.disableOptionCentering??false;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection();}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e);}_value;ariaLabel="";ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e;}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next();}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e;}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<"u"?this._defaultOptions.panelWidth:"auto";canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??false;optionSelectionChanges=ji$1(()=>{let e=this.options;return e?e.changes.pipe(ct(e),pt(()=>Gt(...e.map(n=>n.onSelectionChange)))):this._initialized.pipe(pt(()=>this.optionSelectionChanges))});openedChange=new V;_openedStream=this.openedChange.pipe(ye(e=>e),ee(()=>{}));_closedStream=this.openedChange.pipe(ye(e=>!e),ee(()=>{}));selectionChange=new V;valueChange=new V;constructor(){let e=d(NM),n=d(ub,{optional:true}),t=d(fb,{optional:true}),a=d(new Lr("tabindex"),{optional:true}),h=d(U_,{optional:true});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Rh(e,this.ngControl,t,n,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=a==null?0:parseInt(a)||0,this._popoverLocation=h?.usePopover===false?null:"inline",this.id=this.id;}ngOnInit(){this._selectionModel=new L$1(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(be(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges());});}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(be(this._destroy)).subscribe(e=>{e.added.forEach(n=>n.select()),e.removed.forEach(n=>n.deselect());}),this.options.changes.pipe(ct(null),be(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection();});}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),n=this.ngControl;if(e!==this._triggerAriaLabelledBy){let t=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?t.setAttribute("aria-labelledby",e):t.removeAttribute("aria-labelledby");}n&&(this._previousControl!==n.control&&(this._previousControl!==void 0&&n.disabled!==null&&n.disabled!==this.disabled&&(this.disabled=n.disabled),this._previousControl=n.control),this.updateErrorState());}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass));}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete();}toggle(){this.panelOpen?this.close():this.open();}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=true,this._overlayDir.positionChange.pipe(Oe(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled();}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(true)));}close(){this._panelOpen&&(this._panelOpen=false,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?"rtl":"ltr"),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(false)));}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{n(),clearTimeout(t),this._cleanupDetach=void 0;};let e=this.panel.nativeElement,n=this._renderer.listen(e,"animationend",a=>{a.animationName==="_mat-select-exit"&&(this._cleanupDetach?.(),this._detachOverlay());}),t=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay();},200);e.classList.add("mat-select-panel-exit");}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck();}writeValue(e){this._assignValue(e);}registerOnChange(e){this._onChange=e;}registerOnTouched(e){this._onTouched=e;}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next();}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return "";if(this._multiple){let e=this._selectionModel.selected.map(n=>n.viewValue);return this._isRtl()&&e.reverse(),e.join(", ")}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState();}_isRtl(){return this._dir?this._dir.value==="rtl":false}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e));}_handleClosedKeydown(e){let n=e.keyCode,t=n===40||n===38||n===37||n===39,a=n===13||n===32,h=this._keyManager;if(!h.isTyping()&&a&&!jt(e)||(this.multiple||e.altKey)&&t)e.preventDefault(),this.open();else if(!this.multiple){let k=this.selected;h.onKeydown(e);let S=this.selected;S&&k!==S&&this._liveAnnouncer.announce(S.viewValue,1e4);}}_handleOpenKeydown(e){let n=this._keyManager,t=e.keyCode,a=t===40||t===38,h=n.isTyping();if(a&&e.altKey)e.preventDefault(),this.close();else if(!h&&(t===13||t===32)&&n.activeItem&&!jt(e))e.preventDefault(),n.activeItem._selectViaInteraction();else if(!h&&this._multiple&&t===65&&e.ctrlKey){e.preventDefault();let k=this.options.some(S=>!S.disabled&&!S.selected);this.options.forEach(S=>{S.disabled||(k?S.select():S.deselect());});}else {let k=n.activeItemIndex;n.onKeydown(e),this._multiple&&a&&e.shiftKey&&n.activeItem&&n.activeItemIndex!==k&&n.activeItem._selectViaInteraction();}}_handleOverlayKeydown(e){e.keyCode===27&&!jt(e)&&(e.preventDefault(),this.close());}_onFocus(){this.disabled||(this._focused=true,this.stateChanges.next());}_onBlur(){this._focused=false,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next());}get empty(){return !this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next();});}_setSelectionByValue(e){if(this.options.forEach(n=>n.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(n=>this._selectOptionByValue(n)),this._sortValues();else {let n=this._selectOptionByValue(e);n?this._keyManager.updateActiveItem(n):this.panelOpen||this._keyManager.updateActiveItem(-1);}this._changeDetectorRef.markForCheck();}_selectOptionByValue(e){let n=this.options.find(t=>{if(this._selectionModel.isSelected(t))return  false;try{return (t.value!=null||this.canSelectNullableOptions)&&this._compareWith(t.value,e)}catch{return  false}});return n&&this._selectionModel.select(n),n}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,true):false}_skipPredicate=e=>this.panelOpen?false:e.disabled;_getOverlayWidth(e){return this.panelWidth==="auto"?(e instanceof j_?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?"":this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck();}_initKeyManager(){this._keyManager=new K_(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?"rtl":"ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close());}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction();});}_resetOptions(){let e=Gt(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(be(e)).subscribe(n=>{this._onSelect(n.source,n.isUserInput),n.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus());}),Gt(...this.options.map(n=>n._stateChanges)).pipe(be(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next();});}_onSelect(e,n){let t=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(t!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),n&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),n&&this.focus())),t!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next();}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((n,t)=>this.sortComparator?this.sortComparator(n,t,e):e.indexOf(n)-e.indexOf(t)),this.stateChanges.next();}}_propagateChanges(e){let n;this.multiple?n=this.selected.map(t=>t.value):n=this.selected?this.selected.value:e,this._value=n,this.valueChange.emit(n),this._onChange(n),this.selectionChange.emit(this._getChangeEvent(n)),this._changeDetectorRef.markForCheck();}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let n=0;n<this.options.length;n++)if(!this.options.get(n).disabled){e=n;break}this._keyManager.setActiveItem(e);}else this._keyManager.setActiveItem(this._selectionModel.selected[0]);}_canOpen(){return !this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e);}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,n=e?e+" ":"";return this.ariaLabelledby?n+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||"";return this.ariaLabelledby&&(e+=" "+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let n=this._elementRef.nativeElement;e.length?n.setAttribute("aria-describedby",e.join(" ")):n.removeAttribute("aria-describedby");}onContainerClick(e){let n=yt(e);n&&(n.tagName==="MAT-OPTION"||n.classList.contains("cdk-overlay-backdrop")||n.closest(".mat-mdc-select-panel"))||(this.focus(),this.open());}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=R({type:i,selectors:[["mat-select"]],contentQueries:function(n,t,a){if(n&1&&gn(a,Ci,5)(a,pS,5)(a,rj,5),n&2){let h;fe(h=he())&&(t.customTrigger=h.first),fe(h=he())&&(t.options=h),fe(h=he())&&(t.optionGroups=h);}},viewQuery:function(n,t){if(n&1&&ot(di,5)(si,5)(TP,5),n&2){let a;fe(a=he())&&(t.trigger=a.first),fe(a=he())&&(t.panel=a.first),fe(a=he())&&(t._overlayDir=a.first);}},hostAttrs:["role","combobox","aria-haspopup","listbox",1,"mat-mdc-select"],hostVars:21,hostBindings:function(n,t){n&1&&P("keydown",function(h){return t._handleKeydown(h)})("focus",function(){return t._onFocus()})("blur",function(){return t._onBlur()}),n&2&&(re("id",t.id)("tabindex",t.disabled?-1:t.tabIndex)("aria-controls",t.panelOpen?t.id+"-panel":null)("aria-expanded",t.panelOpen)("aria-label",t.ariaLabel||null)("aria-required",t.required.toString())("aria-disabled",t.disabled.toString())("aria-invalid",t.errorState)("aria-activedescendant",t._getAriaActiveDescendant()),I("mat-mdc-select-disabled",t.disabled)("mat-mdc-select-invalid",t.errorState)("mat-mdc-select-required",t.required)("mat-mdc-select-empty",t.empty)("mat-mdc-select-multiple",t.multiple)("mat-select-open",t.panelOpen));},inputs:{userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],panelClass:"panelClass",disabled:[2,"disabled","disabled",Q],disableRipple:[2,"disableRipple","disableRipple",Q],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:sn(e)],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",Q],placeholder:"placeholder",required:[2,"required","required",Q],multiple:[2,"multiple","multiple",Q],disableOptionCentering:[2,"disableOptionCentering","disableOptionCentering",Q],compareWith:"compareWith",value:"value",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],errorStateMatcher:"errorStateMatcher",typeaheadDebounceInterval:[2,"typeaheadDebounceInterval","typeaheadDebounceInterval",sn],sortComparator:"sortComparator",id:"id",panelWidth:"panelWidth",canSelectNullableOptions:[2,"canSelectNullableOptions","canSelectNullableOptions",Q]},outputs:{openedChange:"openedChange",_openedStream:"opened",_closedStream:"closed",selectionChange:"selectionChange",valueChange:"valueChange"},exportAs:["matSelect"],features:[Be([{provide:gb,useExisting:i},{provide:ij,useExisting:i}]),et$1],ngContentSelectors:mi,decls:11,vars:10,consts:[["fallbackOverlayOrigin","cdkOverlayOrigin","trigger",""],["panel",""],["cdk-overlay-origin","",1,"mat-mdc-select-trigger",3,"click"],[1,"mat-mdc-select-value"],[1,"mat-mdc-select-placeholder","mat-mdc-select-min-line"],[1,"mat-mdc-select-value-text"],[1,"mat-mdc-select-arrow-wrapper"],[1,"mat-mdc-select-arrow"],["viewBox","0 0 24 24","width","24px","height","24px","focusable","false","aria-hidden","true"],["d","M7 10l5 5 5-5z"],["cdk-connected-overlay","","cdkConnectedOverlayHasBackdrop","","cdkConnectedOverlayBackdropClass","cdk-overlay-transparent-backdrop",3,"detach","backdropClick","overlayKeydown","cdkConnectedOverlayDisableClose","cdkConnectedOverlayPanelClass","cdkConnectedOverlayScrollStrategy","cdkConnectedOverlayOrigin","cdkConnectedOverlayPositions","cdkConnectedOverlayWidth","cdkConnectedOverlayFlexibleDimensions","cdkConnectedOverlayUsePopover"],[1,"mat-mdc-select-min-line"],["role","listbox","tabindex","-1",1,"mat-mdc-select-panel","mdc-menu-surface","mdc-menu-surface--open",3,"keydown"]],template:function(n,t){if(n&1&&(Ie(ci),_(0,"div",2,0),P("click",function(){return t.open()}),_(3,"div",3),D(4,pi,2,1,"span",4)(5,ui,3,1,"span",5),v(),_(6,"div",6)(7,"div",7),Yi$1(),_(8,"svg",8),Z(9,"path",9),v()()()(),Ze$1(10,gi,3,16,"ng-template",10),P("detach",function(){return t.close()})("backdropClick",function(){return t.close()})("overlayKeydown",function(h){return t._handleOverlayKeydown(h)})),n&2){let a=Le(1);p(3),re("id",t._valueId),p(),x(t.empty?4:5),p(6),w("cdkConnectedOverlayDisableClose",true)("cdkConnectedOverlayPanelClass",t._overlayPanelClass)("cdkConnectedOverlayScrollStrategy",t._scrollStrategy)("cdkConnectedOverlayOrigin",t._preferredOverlayOrigin||a)("cdkConnectedOverlayPositions",t._positions)("cdkConnectedOverlayWidth",t._overlayWidth)("cdkConnectedOverlayFlexibleDimensions",true)("cdkConnectedOverlayUsePopover",t._popoverLocation);}},dependencies:[j_,TP],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--mat-select-enabled-trigger-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-select-trigger-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-select-trigger-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-select-trigger-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-select-trigger-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-select-trigger-text-tracking, var(--mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--mat-select-invalid-arrow-color, var(--mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--mat-select-enabled-arrow-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--mat-select-focused-arrow-color, var(--mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--mat-select-disabled-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--mat-select-panel-background-color, var(--mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--mat-select-placeholder-text-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})}return i})();var Ln=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=$({type:i});static \u0275inj=U({imports:[Ii$1,cfe,xe,Fn$1,Vc,cfe]})}return i})();var yi=["switch"],xi=["*"];function wi(i,c){i&1&&(_(0,"span",11),Yi$1(),_(1,"svg",13),Z(2,"path",14),v(),_(3,"svg",15),Z(4,"path",16),v()());}var ki=new b("mat-slide-toggle-default-options",{providedIn:"root",factory:()=>({disableToggleValue:false,hideIcon:false,disabledInteractive:false})}),Ge=class{source;checked;constructor(c,e){this.source=c,this.checked=e;}},nt=(()=>{class i{_elementRef=d(O);_focusMonitor=d(Bn$1);_changeDetectorRef=d(Se);defaults=d(ki);_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=false;_createChangeEvent(e){return new Ge(this,e)}_labelId;get buttonId(){return `${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus();}_noopAnimations=Ye();_focused=false;name=null;id;labelPosition="after";ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=false;color;disabled=false;disableRipple=false;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck();}hideIcon;disabledInteractive;change=new V;toggleChange=new V;get inputId(){return `${this.id||this._uniqueId}-input`}constructor(){d(ft).load(Yr);let e=d(new Lr("tabindex"),{optional:true}),n=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=n.color||"accent",this.id=this._uniqueId=d(Ke).getId("mat-mdc-slide-toggle-"),this.hideIcon=n.hideIcon??false,this.disabledInteractive=n.disabledInteractive??false,this._labelId=this._uniqueId+"-label";}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,true).subscribe(e=>{e==="keyboard"||e==="program"?(this._focused=true,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=false,this._onTouched(),this._changeDetectorRef.markForCheck();});});}ngOnChanges(e){e.required&&this._validatorOnChange();}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef);}writeValue(e){this.checked=!!e;}registerOnChange(e){this._onChange=e;}registerOnTouched(e){this._onTouched=e;}validate(e){return this.required&&e.value!==true?{required:true}:null}registerOnValidatorChange(e){this._validatorOnChange=e;}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck();}toggle(){this.checked=!this.checked,this._onChange(this.checked);}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked));}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new Ge(this,this.checked))));}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=R({type:i,selectors:[["mat-slide-toggle"]],viewQuery:function(n,t){if(n&1&&ot(yi,5),n&2){let a;fe(a=he())&&(t._switchElement=a.first);}},hostAttrs:[1,"mat-mdc-slide-toggle"],hostVars:13,hostBindings:function(n,t){n&2&&(Xt("id",t.id),re("tabindex",null)("aria-label",null)("name",null)("aria-labelledby",null),Tt(t.color?"mat-"+t.color:""),I("mat-mdc-slide-toggle-focused",t._focused)("mat-mdc-slide-toggle-checked",t.checked)("_mat-animation-noopable",t._noopAnimations));},inputs:{name:"name",id:"id",labelPosition:"labelPosition",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],required:[2,"required","required",Q],color:"color",disabled:[2,"disabled","disabled",Q],disableRipple:[2,"disableRipple","disableRipple",Q],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:sn(e)],checked:[2,"checked","checked",Q],hideIcon:[2,"hideIcon","hideIcon",Q],disabledInteractive:[2,"disabledInteractive","disabledInteractive",Q]},outputs:{change:"change",toggleChange:"toggleChange"},exportAs:["matSlideToggle"],features:[Be([{provide:Ih,useExisting:un(()=>i),multi:true},{provide:Na,useExisting:i,multi:true}]),et$1],ngContentSelectors:xi,decls:14,vars:27,consts:[["switch",""],["mat-internal-form-field","",3,"labelPosition"],["role","switch","type","button",1,"mdc-switch",3,"click","tabIndex","disabled"],[1,"mat-mdc-slide-toggle-touch-target"],[1,"mdc-switch__track"],[1,"mdc-switch__handle-track"],[1,"mdc-switch__handle"],[1,"mdc-switch__shadow"],[1,"mdc-elevation-overlay"],[1,"mdc-switch__ripple"],["mat-ripple","",1,"mat-mdc-slide-toggle-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-switch__icons"],[1,"mdc-label",3,"click","for"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--on"],["d","M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--off"],["d","M20 13H4v-2h16v2z"]],template:function(n,t){if(n&1&&(Ie(),_(0,"div",1)(1,"button",2,0),P("click",function(){return t._handleClick()}),Z(3,"div",3)(4,"span",4),_(5,"span",5)(6,"span",6)(7,"span",7),Z(8,"span",8),v(),_(9,"span",9),Z(10,"span",10),v(),D(11,wi,5,0,"span",11),v()()(),_(12,"label",12),P("click",function(h){return h.stopPropagation()}),G(13),v()()),n&2){let a=Le(2);w("labelPosition",t.labelPosition),p(),I("mdc-switch--selected",t.checked)("mdc-switch--unselected",!t.checked)("mdc-switch--checked",t.checked)("mdc-switch--disabled",t.disabled)("mat-mdc-slide-toggle-disabled-interactive",t.disabledInteractive),w("tabIndex",t.disabled&&!t.disabledInteractive?-1:t.tabIndex)("disabled",t.disabled&&!t.disabledInteractive),re("id",t.buttonId)("name",t.name)("aria-label",t.ariaLabel)("aria-labelledby",t._getAriaLabelledBy())("aria-describedby",t.ariaDescribedby)("aria-required",t.required||null)("aria-checked",t.checked)("aria-disabled",t.disabled&&t.disabledInteractive?"true":null),p(9),w("matRippleTrigger",a)("matRippleDisabled",t.disableRipple||t.disabled)("matRippleCentered",true),p(),x(t.hideIcon?-1:11),p(),w("for",t.buttonId),re("id",t._labelId);}},dependencies:[fr,fS],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--mat-slide-toggle-track-height, 32px);
  border-radius: var(--mat-slide-toggle-track-shape, var(--mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--mat-slide-toggle-track-outline-color, var(--mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--mat-slide-toggle-disabled-unselected-track-outline-color, var(--mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--mat-slide-toggle-unselected-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--mat-slide-toggle-unselected-hover-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--mat-slide-toggle-unselected-focus-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--mat-slide-toggle-unselected-pressed-track-color, var(--mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--mat-slide-toggle-disabled-unselected-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--mat-slide-toggle-selected-track-color, var(--mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--mat-slide-toggle-selected-hover-track-color, var(--mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--mat-slide-toggle-selected-focus-track-color, var(--mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--mat-slide-toggle-selected-pressed-track-color, var(--mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--mat-slide-toggle-disabled-selected-track-color, var(--mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--mat-slide-toggle-handle-width);
  height: var(--mat-slide-toggle-handle-height);
  border-radius: var(--mat-slide-toggle-handle-shape, var(--mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--mat-slide-toggle-selected-handle-size, 24px);
  height: var(--mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--selected:enabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-handle-color, var(--mat-sys-on-primary));
}
.mdc-switch--selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-hover-handle-color, var(--mat-sys-primary-container));
}
.mdc-switch--selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-focus-handle-color, var(--mat-sys-primary-container));
}
.mdc-switch--selected:enabled:active .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-pressed-handle-color, var(--mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-disabled-selected-handle-color, var(--mat-sys-surface));
}
.mdc-switch--unselected:enabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-handle-color, var(--mat-sys-outline));
}
.mdc-switch--unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-hover-handle-color, var(--mat-sys-on-surface-variant));
}
.mdc-switch--unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-focus-handle-color, var(--mat-sys-on-surface-variant));
}
.mdc-switch--unselected:enabled:active .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-pressed-handle-color, var(--mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-disabled-unselected-handle-color, var(--mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--mat-slide-toggle-state-layer-size, 40px);
  height: var(--mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-slide-toggle-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mdc-switch--unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-slide-toggle-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mdc-switch--unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-unselected-pressed-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-selected-hover-state-layer-color, var(--mat-sys-primary));
  opacity: var(--mat-slide-toggle-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mdc-switch--selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-selected-focus-state-layer-color, var(--mat-sys-primary));
  opacity: var(--mat-slide-toggle-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mdc-switch--selected:enabled:active .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-selected-pressed-state-layer-color, var(--mat-sys-primary));
  opacity: var(--mat-slide-toggle-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--mat-slide-toggle-unselected-icon-color, var(--mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--mat-slide-toggle-disabled-unselected-icon-color, var(--mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--mat-slide-toggle-selected-icon-size, 16px);
  height: var(--mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--mat-slide-toggle-selected-icon-color, var(--mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--mat-slide-toggle-disabled-selected-icon-color, var(--mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--mat-slide-toggle-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-slide-toggle-label-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-slide-toggle-label-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-slide-toggle-label-text-size, var(--mat-sys-body-medium-size));
  letter-spacing: var(--mat-slide-toggle-label-text-tracking, var(--mat-sys-body-medium-tracking));
  font-weight: var(--mat-slide-toggle-label-text-weight, var(--mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--mat-slide-toggle-disabled-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})}return i})(),zn=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=$({type:i});static \u0275inj=U({imports:[nt,xe]})}return i})();var it=class{_document;_textarea;constructor(c,e){this._document=e;let n=this._textarea=this._document.createElement("textarea"),t=n.style;t.position="fixed",t.top=t.opacity="0",t.left="-999em",n.setAttribute("aria-hidden","true"),n.value=c,n.readOnly=true,(this._document.fullscreenElement||this._document.body).appendChild(n);}copy(){let c=this._textarea,e=false;try{if(c){let n=this._document.activeElement;c.select(),c.setSelectionRange(0,c.value.length),e=this._document.execCommand("copy"),n&&n.focus();}}catch{}return e}destroy(){let c=this._textarea;c&&(c.remove(),this._textarea=void 0);}},Nn=(()=>{class i{_document=d(F$1);copy(e){let n=this.beginCopy(e),t=n.copy();return n.destroy(),t}beginCopy(e){return new it(e,this._document)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=M({token:i,factory:i.\u0275fac})}return i})();function Mi(i,c){if(i&1&&Z(0,"markdown",2),i&2){let e=h();w("src",e.data.src);}}function Ei(i,c){if(i&1&&Z(0,"markdown",3),i&2){let e=h();w("data",e.dataSnippet);}}function Ti(i,c){if(i&1){let e=me();_(0,"lf-button",7),P("buttonClick",function(){W(e);let t=h();return q(t.copy())}),v();}}var Hn=(()=>{class i{constructor(){this.data=d(tv,{optional:true})??{},this.snackbarService=d(Mz),this.clipboard=d(Nn),this.dataSnippet="",this.data?.data&&(this.dataSnippet=`\`\`\`ts
// Configure the demo page and copy the config to your application:
${this.data.data}
\`\`\``,setTimeout(()=>{window.dispatchEvent(new Event("resize"));},150));}copy(){this.data.showCopy&&this.data.data&&(this.clipboard.copy(this.data.data),this.snackbarService.openSnackbar("Copied","Close"));}static{this.\u0275fac=function(n){return new(n||i)};}static{this.\u0275cmp=R({type:i,selectors:[["app-markdown"]],decls:8,vars:3,consts:[["mat-dialog-title",""],[1,"lf-dialog-content"],[3,"src"],[3,"data"],["align","end",1,"lf-dialog-actions"],["label","Close","mat-dialog-close",""],["appearance","filled","color","primary","matIcon","content_copy","cssClass","ml-4","label","Copy"],["appearance","filled","color","primary","matIcon","content_copy","cssClass","ml-4","label","Copy",3,"buttonClick"]],template:function(n,t){n&1&&(_(0,"h2",0),K(1),v(),_(2,"mat-dialog-content",1),D(3,Mi,1,1,"markdown",2)(4,Ei,1,1,"markdown",3),v(),_(5,"mat-dialog-actions",4),Z(6,"lf-button",5),D(7,Ti,1,0,"lf-button",6),v()),n&2&&(p(),st(t.data.title),p(2),x(t.data.src&&!t.data.data?3:!t.data.src&&t.data.data?4:-1),p(4),x(t.data.showCopy?7:-1));},dependencies:[ooe,toe,noe,roe,ioe,Qr$1,Hn$1],styles:[".lf-dialog-content[_ngcontent-%COMP%]{padding:0 24px 16px!important}.lf-dialog-content[_ngcontent-%COMP%]     pre{max-height:400px;margin:0!important;overflow-x:hidden}@media screen and (max-width:800px){.lf-dialog-content[_ngcontent-%COMP%]     pre{overflow-x:auto}}.lf-dialog-actions[_ngcontent-%COMP%]{padding:0 24px 16px!important}"]});}}return i})();var Oi=()=>["/documentation"],Ii=i=>({menuButton:i,isLeftButton:true,isNavButton:false}),Di=i=>({menuButton:i,isLeftButton:false,isNavButton:false}),Pi=i=>({menuButton:i,isLeftButton:false,isNavButton:true}),Bi=i=>({navigationLink:i}),Vi=()=>["center","right"],Ai=(i,c)=>c.key;function Ri(i,c){if(i&1){let e=me();_(0,"div",9),P("click",function(){let t=W(e).$implicit,a=h();return q(a.setTheme(t.key))}),_(1,"div",10),Z(2,"div",11),_(3,"div",12),Z(4,"div",13),v()()();}if(i&2){let e=c.$implicit,n=h();I("light",!e.dark)("dark",e.dark)("active",n.themeKey()===e.key),w("title",e.label),p(2),w("ngClass",e.primary),p(2),w("ngClass",e.accent);}}function Fi(i,c){if(i&1){let e=me();_(0,"p")(1,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(2);return a.scaffoldService.updateScaffoldProperty("loadingOverlayConfig",{gradient:t}),q(a.showContainerLoading())}),K(2," Gradient loading spinner "),v(),Oo(),v();}i&2&&(p(),w("ngModel",c.gradient),No());}function Li(i,c){if(i&1&&We(0,18),i&2){let e=c.$implicit;h(5);let n=Le(34);w("ngTemplateOutlet",n)("ngTemplateOutletContext",Kt(2,Di,e));}}function zi(i,c){if(i&1){let e=me();_(0,"h4"),K(1,"Left Button (Icon only)"),v(),We(2,18),_(3,"h4"),K(4,"Right Buttons (Label has priority over icon)"),v(),Nt(5,Li,1,4,"ng-container",18,$u),_(7,"lf-button",19),P("buttonClick",function(){W(e);let t=h(4);return q(t.addHeaderButton(false))}),v();}if(i&2){let e=h(2);h(2);let n=Le(34);p(2),w("ngTemplateOutlet",n)("ngTemplateOutletContext",Kt(2,Ii,e.leftMenuButton)),p(3),Pt(e.rightMenuButtons);}}function Ni(i,c){if(i&1){let e=me();_(0,"p"),K(1),v(),_(2,"mat-form-field")(3,"mat-label"),K(4,"Label"),v(),_(5,"input",16),P("ngModelChange",function(t){W(e);let a=h(5);return q(a.updateInputConfig("label",t))}),v(),Oo(),v(),_(6,"mat-form-field")(7,"mat-label"),K(8,"Material Icon"),v(),_(9,"input",16),P("ngModelChange",function(t){W(e);let a=h(5);return q(a.updateInputConfig("matIconSubmit",t))}),v(),Oo(),v();}if(i&2){let e=h(3),n=h(2);p(),Me("\xA0Value: ",n.inputValue()||""),p(4),w("ngModel",e.inputConfig.label),No(),p(4),w("ngModel",e.inputConfig.matIconSubmit),No();}}function Hi(i,c){if(i&1){let e=me();_(0,"h3"),K(1,"Header Input Field"),v(),_(2,"p")(3,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(4);return q(a.updateInputConfig("enable",t))}),K(4," Enable "),v(),Oo(),v(),D(5,Ni,10,3);}if(i&2){let e=h(2);p(3),w("ngModel",e.inputConfig.enable),No(),p(2),x(e.inputConfig.enable?5:-1);}}function Gi(i,c){if(i&1){let e=me();_(0,"p")(1,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("headerConfig",{loading:t}))}),K(2," Loading "),v(),Oo(),v(),_(3,"p")(4,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("headerConfig",{showRouteLoading:t}))}),K(5," Show header loading on navigation "),v(),Oo(),v(),_(6,"p")(7,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("headerConfig",{gradient:t}))}),K(8," Gradient "),v(),Oo(),v(),_(9,"mat-form-field")(10,"mat-label"),K(11,"Image Logo (url)"),v(),_(12,"input",16),P("ngModelChange",function(t){W(e);let a=h(3);return a.scaffoldService.updateScaffoldProperty("headerConfig",{imgLogo:t}),q(a.headerImgLogoChange(t))}),v(),Oo(),v(),_(13,"mat-form-field")(14,"mat-label"),K(15,"Titel"),v(),_(16,"input",16),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("headerConfig",{title:t}))}),v(),Oo(),v(),_(17,"mat-form-field")(18,"mat-label"),K(19,"Subtitel"),v(),_(20,"input",16),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("headerConfig",{subtitle:t}))}),v(),Oo(),v(),_(21,"h3"),K(22,"Header Menu Buttons"),v(),_(23,"mat-expansion-panel")(24,"mat-expansion-panel-header"),K(25,"Edit Buttons"),v(),Ze$1(26,zi,8,4,"ng-template",17),v(),D(27,Hi,6,2);}if(i&2){let e=h();p(),w("ngModel",e.loading),No(),p(3),w("ngModel",e.showRouteLoading),No(),p(3),w("ngModel",e.gradient),No(),p(5),w("ngModel",e.imgLogo),No(),p(4),w("ngModel",e.title),No(),p(4),w("ngModel",e.subtitle),No(),p(7),x(e.inputConfig?27:-1);}}function qi(i,c){if(i&1){let e=me();_(0,"h2"),K(1,"Header"),v(),_(2,"span",14),P("click",function(){W(e);let t=h(2);return q(t.openMarkdownDialog("HeaderConfig","headerConfig.md"))}),K(3," View HeaderConfig "),v(),_(4,"p"),K(5," The header is a fixed responsive toolbar with a customizable logo, title, subtitle, menu-buttons and an input field. "),v(),_(6,"p")(7,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(2);return q(a.scaffoldService.updateScaffoldProperty("headerConfig",{enable:t}))}),K(8," Enable "),v(),Oo(),v(),D(9,Gi,28,7),Z(10,"mat-divider");}if(i&2){let e=c;p(7),w("ngModel",e.enable),No(),p(2),x(e.enable?9:-1);}}function ji(i,c){if(i&1){let e=me();_(0,"p")(1,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("contentTitleCardConfig",{showBackButton:t}))}),K(2," Show back button "),v(),Oo(),v(),_(3,"mat-form-field")(4,"mat-label"),K(5,"Label"),v(),_(6,"input",16),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("contentTitleCardConfig",{label:t}))}),v(),Oo(),v();}if(i&2){let e=h();p(),w("ngModel",e.showBackButton),No(),p(5),w("ngModel",e.label),No();}}function Wi(i,c){if(i&1){let e=me();_(0,"h2"),K(1,"Title Card"),v(),_(2,"span",14),P("click",function(){W(e);let t=h(2);return q(t.openMarkdownDialog("ContentTitleCardConfig","contentTitleCardConfig.md"))}),K(3," View ContentTitleCardConfig "),v(),_(4,"p"),K(5," The title card is a card below the header that can display a custom label such as a page title and also has a back button. "),v(),_(6,"p")(7,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(2);return q(a.scaffoldService.updateScaffoldProperty("contentTitleCardConfig",{enable:t}))}),K(8," Enable "),v(),Oo(),v(),D(9,ji,7,2),Z(10,"mat-divider");}if(i&2){let e=c;p(7),w("ngModel",e.enable),No(),p(2),x(e.enable?9:-1);}}function Ki(i,c){if(i&1&&We(0,18),i&2){let e=c.$implicit;h(5);let n=Le(34);w("ngTemplateOutlet",n)("ngTemplateOutletContext",Kt(2,Pi,e));}}function Qi(i,c){if(i&1){let e=me();Nt(0,Ki,1,4,"ng-container",18,$u),_(2,"lf-button",19),P("buttonClick",function(){W(e);let t=h(4);return q(t.addNavButton())}),v();}if(i&2){let e=h(2);Pt(e.buttons);}}function Ui(i,c){if(i&1){let e=me();_(0,"p")(1,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("navbarConfig",{showAllLabels:t}))}),K(2," Always show labels "),v(),Oo(),v(),_(3,"mat-expansion-panel")(4,"mat-expansion-panel-header"),K(5,"Edit Nav Button"),v(),Ze$1(6,Qi,3,0,"ng-template",17),v();}if(i&2){let e=h();p(),w("ngModel",e.showAllLabels),No();}}function Xi(i,c){if(i&1){let e=me();_(0,"h2"),K(1,"Navbar"),v(),_(2,"span",14),P("click",function(){W(e);let t=h(2);return q(t.openMarkdownDialog("NavbarConfig","navbarConfig.md"))}),K(3," View NavbarConfig "),v(),_(4,"p"),K(5," The navbar is a fixed navigation element that is positioned vertically left on desktop and responsively moves to the bottom horizontally on mobile. It can show up to 5 navigation items. "),v(),_(6,"p")(7,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(2);return q(a.scaffoldService.updateScaffoldProperty("navbarConfig",{enable:t}))}),K(8," Enable "),v(),Oo(),v(),D(9,Ui,7,1),Z(10,"mat-divider");}if(i&2){let e=c;p(7),w("ngModel",e.enable),No(),p(2),x(e.enable?9:-1);}}function Yi(i,c){if(i&1){let e=me();_(0,"p")(1,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("drawerConfig",{open:t}))}),K(2," Open "),v(),Oo(),v(),_(3,"p")(4,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("drawerConfig",{fixed:t}))}),K(5," Fixed "),v(),Oo(),v(),_(6,"p"),K(7," Content can either be set by using content projection "),_(8,"code"),K(9,"<ng-content drawerContent>"),v(),K(10," or by using the component portal "),_(11,"code"),K(12,"scaffoldService.drawerPortal"),v(),K(13," . "),v(),_(14,"lf-button",20),P("buttonClick",function(){W(e);let t=h(3);return q(t.updateDrawerContent(true))}),v(),_(15,"lf-button",21),P("buttonClick",function(){W(e);let t=h(3);return q(t.updateDrawerContent(false))}),v();}if(i&2){let e=h();p(),w("ngModel",e.open),No(),p(3),w("ngModel",e.fixed),No();}}function $i(i,c){if(i&1){let e=me();_(0,"h2"),K(1,"Drawer"),v(),_(2,"span",14),P("click",function(){W(e);let t=h(2);return q(t.openMarkdownDialog("DrawerConfig","drawerConfig.md"))}),K(3," View DrawerConfig "),v(),_(4,"p"),K(5," The drawer is a collapsible element that allows you to place custom dynamic side content. It is responsive and changes to overlay mode on mobile. "),v(),_(6,"p")(7,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(2);return q(a.scaffoldService.updateScaffoldProperty("drawerConfig",{enable:t}))}),K(8," Enable "),v(),Oo(),v(),D(9,Yi,16,2),Z(10,"mat-divider");}if(i&2){let e=c;p(7),w("ngModel",e.enable),No(),p(2),x(e.enable?9:-1);}}function Zi(i,c){if(i&1&&We(0,18),i&2){let e=c.$implicit;h(5);let n=Le(36);w("ngTemplateOutlet",n)("ngTemplateOutletContext",Kt(2,Bi,e));}}function Ji(i,c){if(i&1){let e=me();Nt(0,Zi,1,4,"ng-container",18,$u),_(2,"lf-button",22),P("buttonClick",function(){W(e);let t=h(4);return q(t.addFooterLink())}),v();}if(i&2){let e=h(2);Pt(e.links);}}function ea(i,c){if(i&1){let e=me();_(0,"mat-form-field")(1,"mat-label"),K(2,"Image Logo (url)"),v(),_(3,"input",16),P("ngModelChange",function(t){W(e);let a=h(3);return a.scaffoldService.updateScaffoldProperty("footerConfig",{imgLogo:t}),q(a.footerImgLogoChange(t))}),v(),Oo(),v(),_(4,"mat-form-field")(5,"mat-label"),K(6,"Copyright"),v(),_(7,"input",16),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("footerConfig",{copyright:t}))}),v(),Oo(),v(),_(8,"h3"),K(9,"Footer Links"),v(),_(10,"mat-expansion-panel")(11,"mat-expansion-panel-header"),K(12," Edit Links (Route has priority over link) "),v(),Ze$1(13,Ji,3,0,"ng-template",17),v();}if(i&2){let e=h();p(3),w("ngModel",e.imgLogo),No(),p(4),w("ngModel",e.copyright),No();}}function ta(i,c){if(i&1){let e=me();_(0,"h2"),K(1,"Footer"),v(),_(2,"span",14),P("click",function(){W(e);let t=h(2);return q(t.openMarkdownDialog("FooterConfig","footerConfig.md"))}),K(3," View FooterConfig "),v(),_(4,"p"),K(5,"The footer is a simple bottom element with a logo, navigation links and the copyright."),v(),_(6,"p")(7,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(2);return q(a.scaffoldService.updateScaffoldProperty("footerConfig",{enable:t}))}),K(8," Enable "),v(),Oo(),v(),D(9,ea,14,2),Z(10,"mat-divider");}if(i&2){let e=c;p(7),w("ngModel",e.enable),No(),p(2),x(e.enable?9:-1);}}function na(i,c){if(i&1&&(_(0,"mat-icon",24),K(1),v()),i&2){let e=h(2);p(),Me(" ",e.matIcon," ");}}function ia(i,c){if(i&1&&(_(0,"mat-option",6),K(1),v()),i&2){let e=c.$implicit;w("value",e),p(),Me(" ",e," ");}}function aa(i,c){i&1&&(_(0,"div",25),K(1," The button centres itself under this box (lfFloatingButtonAnchor) "),v());}function oa(i,c){if(i&1){let e=me();_(0,"p")(1,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("floatingButtonConfig",{sticky:t}))}),K(2," Sticky "),v(),Oo(),v(),_(3,"p")(4,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("floatingButtonConfig",{secondaryButton:t?a.secondaryButton:void 0}))}),K(5," Split "),v(),Oo(),v(),_(6,"mat-form-field")(7,"mat-label"),K(8,"Event id"),v(),_(9,"input",16),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("floatingButtonConfig",{id:t}))}),v(),Oo(),v(),_(10,"mat-form-field")(11,"mat-label"),K(12,"Label"),v(),_(13,"input",16),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("floatingButtonConfig",{label:t}))}),v(),Oo(),v(),_(14,"mat-form-field",23)(15,"mat-label"),K(16,"Material Icon"),v(),_(17,"input",16),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("floatingButtonConfig",{matIcon:t}))}),v(),Oo(),D(18,na,2,1,"mat-icon",24),v(),_(19,"mat-form-field")(20,"mat-label"),K(21,"Tooltip"),v(),_(22,"input",16),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("floatingButtonConfig",{tooltip:t}))}),v(),Oo(),v(),_(23,"mat-form-field")(24,"mat-label"),K(25,"Position"),v(),_(26,"mat-select",15),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.scaffoldService.updateScaffoldProperty("floatingButtonConfig",{horizontalPosition:t}))}),Nt(27,ia,2,2,"mat-option",6,$u),v(),Oo(),v(),_(29,"p")(30,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(3);return q(a.floatingButtonAnchorDemo.set(t))}),K(31," Anchor "),v(),Oo(),v(),D(32,aa,2,0,"div",25);}if(i&2){let e=h(),n=h(2);p(),w("ngModel",e.sticky),No(),p(3),w("ngModel",!!e.secondaryButton),No(),p(5),w("ngModel",e.id),No(),p(4),w("ngModel",e.label),No(),p(4),w("ngModel",e.matIcon),No(),p(),x(e.matIcon?18:-1),p(4),w("ngModel",e.tooltip),No(),p(4),w("ngModel",e.horizontalPosition),No(),p(),Pt(NO(10,Vi)),p(3),w("ngModel",n.floatingButtonAnchorDemo()),No(),p(2),x(n.floatingButtonAnchorDemo()?32:-1);}}function ra(i,c){if(i&1){let e=me();_(0,"h2"),K(1,"Floating Button"),v(),_(2,"span",14),P("click",function(){W(e);let t=h(2);return q(t.openMarkdownDialog("FloatingButtonConfig","floatingButtonConfig.md"))}),K(3," View FloatingButtonConfig "),v(),_(4,"p"),K(5," The floating button is a fixed action button that scrolls to the top on default, but you can also add an id for custom actions. By adding a label, the button will expand into a rounded rectangle shape. "),v(),_(6,"p")(7,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h(2);return q(a.scaffoldService.updateScaffoldProperty("floatingButtonConfig",{enable:t}))}),K(8," Enable "),v(),Oo(),v(),D(9,oa,33,11),Z(10,"mat-divider");}if(i&2){let e=c;p(7),w("ngModel",e.enable),No(),p(2),x(e.enable?9:-1);}}function la(i,c){if(i&1){let e=me();_(0,"p")(1,"mat-checkbox",15),Zs("ngModelChange",function(t){let a=W(e).$implicit;return Nl(a.checked,t)||(a.checked=t),q(t)}),P("ngModelChange",function(){W(e);let t=h(3);return q(t.selectBottomBarItem())}),K(2),v(),Oo(),v();}if(i&2){let e=c.$implicit;p(),Ys("ngModel",e.checked),No(),p(),Me(" ",e.label," ");}}function da(i,c){if(i&1){let e=me();_(0,"h2",26),K(1,"Bottom Bar"),v(),_(2,"span",14),P("click",function(){W(e);let t=h(2);return q(t.openMarkdownDialog("BottomBarConfig","bottomBarConfig.md"))}),K(3," View BottomBarConfig "),v(),_(4,"p"),K(5," The bottom bar is a fixed element at the bottom of the page and above the mobile navbar (if enabled). It can be used to handle custom bulk actions for selected items in large lists. "),v(),_(6,"p"),K(7,"(select items to test the bottom bar)"),v(),Nt(8,la,3,2,"p",null,$u);}if(i&2){let e=h(2);p(8),Pt(e.bottomBarDemoList());}}function sa(i,c){if(i&1){let e=me();_(0,"h2"),K(1,"Scaffold"),v(),_(2,"span",14),P("click",function(){W(e);let t=h();return q(t.openMarkdownDialog("ScaffoldConfig","scaffoldConfig.md"))}),K(3," View ScaffoldConfig "),v(),_(4,"p"),K(5," The "),_(6,"code"),K(7,"<lf-scaffold>"),v(),K(8," component is the global wrapper element that contains all UI elements and displays them based on the provided "),_(9,"code"),K(10,"ScaffoldConfig"),v(),K(11," . "),v(),_(12,"p")(13,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h();return q(a.scaffoldService.updateScaffoldProperty("scrollPositionRestoration",t))}),K(14," Reset scroll position after navigation "),v(),Oo(),v(),D(15,Fi,3,1,"p"),Z(16,"mat-divider"),D(17,qi,11,2),D(18,Wi,11,2),D(19,Xi,11,2),D(20,$i,11,2),D(21,ta,11,2),D(22,ra,11,2),D(23,da,10,0);}if(i&2){let e,n,t,a,h$1,k,S,z,K=h();p(13),w("ngModel",c.scrollPositionRestoration),No(),p(2),x((e=K.loadingOverlayConfig())?15:-1,e),p(2),x((n=K.headerConfig())?17:-1,n),p(),x((t=K.contentTitleCardConfig())?18:-1,t),p(),x((a=K.navbarConfig())?19:-1,a),p(),x((h$1=K.drawerConfig())?20:-1,h$1),p(),x((k=K.footerConfig())?21:-1,k),p(),x((S=K.floatingButtonConfig())?22:-1,S),p(),x((z=K.bottomBarConfig())?23:-1,z);}}function ca(i,c){if(i&1&&(_(0,"mat-icon",24),K(1),v()),i&2){let e=h(2).menuButton;p(),st(e.matIcon);}}function ma(i,c){if(i&1){let e=me();_(0,"div",27)(1,"mat-form-field")(2,"mat-label"),K(3,"Event id"),v(),_(4,"input",16),P("ngModelChange",function(t){W(e);let a=h(),h$1=a.menuButton,k=a.isLeftButton,S=a.isNavButton,z=h();return q(z.updateHeaderButton(h$1,k,S,"id",t))}),v(),Oo(),v(),_(5,"mat-form-field")(6,"mat-label"),K(7,"Label"),v(),_(8,"input",28),P("ngModelChange",function(t){W(e);let a=h(),h$1=a.menuButton,k=a.isLeftButton,S=a.isNavButton,z=h();return q(z.updateHeaderButton(h$1,k,S,"label",t))}),v(),Oo(),v(),_(9,"mat-form-field",23)(10,"mat-label"),K(11,"Material Icon"),v(),_(12,"input",16),P("ngModelChange",function(t){W(e);let a=h(),h$1=a.menuButton,k=a.isLeftButton,S=a.isNavButton,z=h();return q(z.updateHeaderButton(h$1,k,S,"matIcon",t))}),v(),Oo(),D(13,ca,2,1,"mat-icon",24),v(),_(14,"mat-form-field")(15,"mat-label"),K(16,"Tooltop"),v(),_(17,"input",16),P("ngModelChange",function(t){W(e);let a=h(),h$1=a.menuButton,k=a.isLeftButton,S=a.isNavButton,z=h();return q(z.updateHeaderButton(h$1,k,S,"tooltip",t))}),v(),Oo(),v(),_(18,"lf-button",29),P("buttonClick",function(){W(e);let t=h(),a=t.menuButton,h$1=t.isLeftButton,k=t.isNavButton,S=h();return q(S.removeHeaderButton(a,h$1,k))}),v()();}if(i&2){let e=h(),n=e.menuButton,t=e.isLeftButton;p(4),w("ngModel",n.id),No(),p(4),w("disabled",t)("ngModel",n.label),No(),p(4),w("ngModel",n.matIcon),No(),p(),x(n.matIcon?13:-1),p(4),w("ngModel",n.tooltip),No();}}function pa(i,c){if(i&1&&D(0,ma,19,6,"div",27),i&2){let e=c.menuButton;x(e?0:-1);}}function _a(i,c){if(i&1){let e=me();_(0,"div",27)(1,"mat-form-field")(2,"mat-label"),K(3,"Label"),v(),_(4,"input",16),P("ngModelChange",function(t){W(e);let a=h().navigationLink,h$1=h();return q(h$1.updateFooterLink(a,"label",t))}),v(),Oo(),v(),_(5,"mat-form-field")(6,"mat-label"),K(7,"Route (internal)"),v(),_(8,"input",16),P("ngModelChange",function(t){W(e);let a=h().navigationLink,h$1=h();return q(h$1.updateFooterLink(a,"routerLink",t))}),v(),Oo(),v(),_(9,"mat-form-field")(10,"mat-label"),K(11,"Link (external)"),v(),_(12,"input",16),P("ngModelChange",function(t){W(e);let a=h().navigationLink,h$1=h();return q(h$1.updateFooterLink(a,"href",t))}),v(),Oo(),v(),_(13,"mat-slide-toggle",15),P("ngModelChange",function(t){W(e);let a=h().navigationLink,h$1=h();return q(h$1.updateFooterLink(a,"externalTab",t))}),K(14," External Tab "),v(),Oo(),_(15,"lf-button",30),P("buttonClick",function(){W(e);let t=h().navigationLink,a=h();return q(a.removeFooterLink(t))}),v()();}if(i&2){let e=h().navigationLink;p(4),w("ngModel",e.label),No(),p(4),w("ngModel",e.routerLink),No(),p(4),w("ngModel",e.href),No(),p(),w("ngModel",e.externalTab),No();}}function ha(i,c){if(i&1&&D(0,_a,16,4,"div",27),i&2){let e=c.navigationLink;x(e?0:-1);}}var Gn=(()=>{class i{constructor(){this.scaffoldService=d(Bh),this.themeService=d(Xfe),this.dialogService=d(Zfe),this.logger=d(rs),this.scaffoldConfig=Mi$1(this.scaffoldService.scaffoldConfig$,{initialValue:null}),this.loadingOverlayConfig=pe(()=>this.scaffoldConfig()?.loadingOverlayConfig||{}),this.headerConfig=pe(()=>this.scaffoldConfig()?.headerConfig||{}),this.navbarConfig=pe(()=>this.scaffoldConfig()?.navbarConfig||{}),this.drawerConfig=pe(()=>this.scaffoldConfig()?.drawerConfig||{}),this.footerConfig=pe(()=>this.scaffoldConfig()?.footerConfig||{}),this.contentTitleCardConfig=pe(()=>this.scaffoldConfig()?.contentTitleCardConfig||{}),this.secondaryButton={id:"floatingButton_secondary",matIcon:"expand_less",tooltip:"More actions",menuButtons:[{id:"floatingButton_print",matIcon:"print",label:"Print"},{id:"floatingButton_share",matIcon:"share",label:"Share"}]},this.floatingButtonConfig=pe(()=>this.scaffoldConfig()?.floatingButtonConfig||{}),this.bottomBarConfig=pe(()=>this.scaffoldConfig()?.bottomBarConfig||{}),this.floatingButtonAnchorDemo=j(false),this.bottomBarDemoList=j([{checked:false,label:"Demo item 1"},{checked:false,label:"Demo item 2"},{checked:false,label:"Demo item 3"}]),this.themes=[{label:"Pink, light",key:"",primary:"pink",accent:"blue",dark:false},{label:"Pink, dark",key:"theme2",primary:"pink",accent:"blue",dark:true},{label:"Blue, light",key:"theme3",primary:"blue",accent:"pink",dark:false},{label:"Blue, dark",key:"theme4",primary:"blue",accent:"pink",dark:true}],this.theme=Mi$1(this.themeService.currentTheme$),this.inputValue=Mi$1(this.scaffoldService.headerInputChangeValue$),this.isM2=pe(()=>(this.theme()??"").startsWith("m2")),this.themeKey=pe(()=>(this.theme()??"").replace(/^m2-?/,"")),this.scaffoldService.scaffoldConfig$.pipe(Oe(1),nv()).subscribe(e=>{e&&this.scaffoldService.updateScaffoldProperty("contentTitleCardConfig",{label:"Demo"});}),this.scaffoldService.buttonClickEventValue$.pipe(nv()).subscribe(e=>{e==="bottom-bar_submit"?this.bottomBarButtonClicked():e==="bottom-bar_close"&&this.bottomBarCloseClicked();}),d(qe).onDestroy(()=>this.scaffoldService.updateScaffoldProperty("bottomBarConfig",{enable:false}));}copyConfig(){let e=(t,a)=>{if(!(a===""||a===null||a===void 0||a===false)&&!(a&&typeof a=="object"&&"enable"in a&&a.enable===false)&&!(a&&typeof a=="object"&&!Array.isArray(a)&&Object.keys(a).length===0))return a},n="public scaffoldConfig: ScaffoldConfig = "+JSON.stringify(this.scaffoldConfig(),e,2).replace(/"([^"]+)":/g,"$1:").replace(/"/g,"'");this.openMarkdownDialog("Copy current config","",n,true);}openMarkdownDialog(e,n,t,a=false){this.dialogService.openCustomDialog(Hn,{autoFocus:false,data:{title:e,src:n?`md/${n}`:"",data:t,showCopy:a},maxWidth:"1000px"});}showContainerLoading(){this.scaffoldService.updateScaffoldProperty("loading",true),setTimeout(()=>{this.scaffoldService.updateScaffoldProperty("loading",false);},2e3);}updateInputConfig(e,n){this.scaffoldService.updateScaffoldProperty("headerConfig",{inputConfig:J(y({},this.headerConfig()?.inputConfig),{[e]:n})});}headerImgLogoChange(e){e?this.scaffoldService.updateScaffoldProperty("headerConfig",{svgLogo:""}):this.scaffoldService.updateScaffoldProperty("headerConfig",{svgLogo:"logo"});}footerImgLogoChange(e){e?this.scaffoldService.updateScaffoldProperty("footerConfig",{svgLogo:""}):this.scaffoldService.updateScaffoldProperty("footerConfig",{svgLogo:"logo"});}setTheme(e){this.themeService.setTheme(this.themeClass(e,this.isM2()),true);}setMaterialVersion(e){this.themeService.setTheme(this.themeClass(this.themeKey(),e),true);}themeClass(e,n){return n?e?`m2-${e}`:"m2":e}addHeaderButton(e){e?e&&!this.headerConfig()?.leftMenuButton&&this.scaffoldService.updateScaffoldProperty("headerConfig",{leftMenuButton:{id:""}}):this.scaffoldService.updateScaffoldProperty("headerConfig",{rightMenuButtons:[...this.headerConfig().rightMenuButtons||[],{id:""}]});}removeHeaderButton(e,n,t){t?this.scaffoldService.updateScaffoldProperty("navbarConfig",{buttons:this.navbarConfig().buttons?.filter(a=>a!==e)}):n?n&&this.headerConfig()?.leftMenuButton===e&&this.scaffoldService.updateScaffoldProperty("headerConfig",{leftMenuButton:void 0}):this.scaffoldService.updateScaffoldProperty("headerConfig",{rightMenuButtons:this.headerConfig().rightMenuButtons?.filter(a=>a!==e)});}updateHeaderButton(e,n,t,a,h){t?this.scaffoldService.updateScaffoldProperty("navbarConfig",{buttons:this.navbarConfig()?.buttons?.map(k=>k===e?J(y({},k),{[a]:h}):k)}):n?n&&this.headerConfig()?.leftMenuButton===e&&this.scaffoldService.updateScaffoldProperty("headerConfig",{leftMenuButton:J(y({},this.headerConfig().leftMenuButton),{[a]:h})}):this.scaffoldService.updateScaffoldProperty("headerConfig",{rightMenuButtons:this.headerConfig()?.rightMenuButtons?.map(k=>k===e?J(y({},k),{[a]:h}):k)});}addNavButton(){this.scaffoldService.updateScaffoldProperty("navbarConfig",{buttons:[...this.navbarConfig().buttons||[],{id:""}]});}addFooterLink(){this.scaffoldService.updateScaffoldProperty("footerConfig",{links:[...this.footerConfig().links||[],{}]});}removeFooterLink(e){this.scaffoldService.updateScaffoldProperty("footerConfig",{links:this.footerConfig().links?.filter(n=>n!==e)});}updateFooterLink(e,n,t){this.scaffoldService.updateScaffoldProperty("footerConfig",{links:this.footerConfig()?.links?.map(a=>a===e?J(y({},a),{[n]:t}):a)});}updateDrawerContent(e){this.scaffoldService.drawerPortal=e?null:F;}async bottomBarButtonClicked(){let e=this.bottomBarDemoList().filter(t=>t.checked).length,n=await this.dialogService.openConfirmDialog({title:"Selection:",message:`You have selected ${e} items`,closeLabel:"Close",confirmLabel:"Confirm"});this.logger.log("[Start - ConfirmDialog]",n);}bottomBarCloseClicked(){this.bottomBarDemoList.update(e=>e.map(n=>J(y({},n),{checked:false}))),this.updateBottomBar();}selectBottomBarItem(){this.updateBottomBar();}updateBottomBar(){let e=this.bottomBarDemoList().filter(n=>n.checked).length;e>0?this.scaffoldService.updateScaffoldProperty("bottomBarConfig",{enable:true,message:`${e} selected`,closeButtonId:"bottom-bar_close",buttons:[{id:"bottom-bar_submit",label:"Submit"}]}):this.scaffoldService.updateScaffoldProperty("bottomBarConfig",{enable:false});}static{this.\u0275fac=function(n){return new(n||i)};}static{this.\u0275cmp=R({type:i,selectors:[["app-start"]],decls:37,vars:6,consts:[["menuButtonFormTemplate",""],["navigationLinkTemplate",""],[1,"lf-startpage"],[1,"lf-link",3,"routerLink"],["appearance","filled","color","accent","matIcon","content_copy","label","Copy current config",3,"buttonClick"],[1,"version-selector","mb-4","gap-4",3,"change","value"],[3,"value"],[1,"theme-selector"],[1,"theme-button",3,"light","dark","active","title"],[1,"theme-button",3,"click","title"],[1,"preview"],[1,"header",3,"ngClass"],[1,"body"],[1,"accent",3,"ngClass"],[1,"link",3,"click"],[3,"ngModelChange","ngModel"],["matInput","",3,"ngModelChange","ngModel"],["matExpansionPanelContent",""],[3,"ngTemplateOutlet","ngTemplateOutletContext"],["appearance","filled","color","accent","label","Add button",3,"buttonClick"],["appearance","filled","color","accent","cssClass","mr-2","label","Navigation",3,"buttonClick"],["appearance","filled","color","primary","label","Not found",3,"buttonClick"],["appearance","filled","color","accent","label","Add link",3,"buttonClick"],[1,"lf-form-field-small"],["matPrefix",""],["lfFloatingButtonAnchor","",1,"anchor-demo"],["id","test"],[1,"flex-row","mb-2"],["matInput","",3,"ngModelChange","disabled","ngModel"],["matIcon","delete","color","warn","tooltip","Remove button",3,"buttonClick"],["matIcon","delete","color","warn","tooltip","Remove link",3,"buttonClick"]],template:function(n,t){if(n&1&&(_(0,"div",2)(1,"h1"),K(2,"Demo"),v(),_(3,"p"),K(4," This is a simple demo page for the Angular Scaffold library "),_(5,"code"),K(6,"@lukfel/ng-scaffold."),v(),Z(7,"br"),K(8," Play around with the individual UI elements and copy the configuration to your Angular application. For more technical information see the "),_(9,"a",3),K(10,"Documentation"),v(),K(11," . "),v(),_(12,"lf-button",4),P("buttonClick",function(){return t.copyConfig()}),v(),Z(13,"mat-divider"),_(14,"h2"),K(15,"Themes"),v(),_(16,"p"),K(17,"The library ships both a Material 3 and a Material 2 theming API."),v(),_(18,"mat-radio-group",5),P("change",function(h){return t.setMaterialVersion(h.value)}),_(19,"mat-radio-button",6),K(20,"Material 3"),v(),_(21,"mat-radio-button",6),K(22,"Material 2"),v()(),_(23,"p"),K(24," Define multiple themes and change them dynamically by using the library's "),_(25,"code"),K(26,"ThemeService"),v(),K(27," or manually setting the corresponding css class of the theme. "),v(),_(28,"div",7),Nt(29,Ri,5,9,"div",8,Ai),v(),Z(31,"mat-divider"),D(32,sa,24,9),v(),Ze$1(33,pa,1,1,"ng-template",null,0,On$1)(35,ha,1,1,"ng-template",null,1,On$1)),n&2){let a;p(9),w("routerLink",NO(5,Oi)),p(9),w("value",t.isM2()),p(),w("value",false),p(2),w("value",true),p(8),Pt(t.themes),p(3),x((a=t.scaffoldConfig())?32:-1,a);}},dependencies:[wc,ki$1,Fc,Nc,Th,Pc,Pn,Je,Dn,Ze,Vc,Ah,Lc,mb,FM,PM,Vn,et,He,Ln,Fn,pS,hS,Rb,zn,nt,Ri$1,Ai$1,vS,_S,an,Di$1,ehe,Qr$1],styles:[".lf-startpage[_ngcontent-%COMP%]{max-width:960px;margin:auto}.lf-startpage[_ngcontent-%COMP%]   a[href][_ngcontent-%COMP%], .lf-startpage[_ngcontent-%COMP%]   .link[_ngcontent-%COMP%]{cursor:pointer;color:var(--color-primary);text-decoration:unset}.lf-startpage[_ngcontent-%COMP%]   a[href][_ngcontent-%COMP%]:hover, .lf-startpage[_ngcontent-%COMP%]   .link[_ngcontent-%COMP%]:hover{text-decoration:underline}.lf-startpage[_ngcontent-%COMP%]   mat-divider[_ngcontent-%COMP%]{margin:64px 0}.lf-startpage[_ngcontent-%COMP%]   .version-selector[_ngcontent-%COMP%]{display:flex}.lf-startpage[_ngcontent-%COMP%]   .theme-selector[_ngcontent-%COMP%]{display:flex;gap:24px}.lf-startpage[_ngcontent-%COMP%]   .theme-button[_ngcontent-%COMP%]{width:48px;height:40px;border-radius:var(--border-radius);overflow:hidden;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 4px #0000001a;transition:all .2s;cursor:pointer}.lf-startpage[_ngcontent-%COMP%]   .theme-button.light[_ngcontent-%COMP%]{background-color:#fdfdfd}.lf-startpage[_ngcontent-%COMP%]   .theme-button.dark[_ngcontent-%COMP%]{background-color:#1e1e1e}.lf-startpage[_ngcontent-%COMP%]   .theme-button[_ngcontent-%COMP%]:hover{transform:scale(1.1)}.lf-startpage[_ngcontent-%COMP%]   .theme-button.active[_ngcontent-%COMP%]{outline:2px solid var(--color-primary);outline-offset:2px}.lf-startpage[_ngcontent-%COMP%]   .theme-button[_ngcontent-%COMP%]   .preview[_ngcontent-%COMP%]{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;overflow:hidden}.lf-startpage[_ngcontent-%COMP%]   .theme-button[_ngcontent-%COMP%]   .preview[_ngcontent-%COMP%]   .header[_ngcontent-%COMP%]{width:100%;height:8px}.lf-startpage[_ngcontent-%COMP%]   .theme-button[_ngcontent-%COMP%]   .preview[_ngcontent-%COMP%]   .body[_ngcontent-%COMP%]{flex:1;display:flex;align-items:center;justify-content:center}.lf-startpage[_ngcontent-%COMP%]   .theme-button[_ngcontent-%COMP%]   .preview[_ngcontent-%COMP%]   .accent[_ngcontent-%COMP%]{width:16px;height:8px;border-radius:var(--border-radius)}.lf-startpage[_ngcontent-%COMP%]   .theme-button[_ngcontent-%COMP%]   .preview[_ngcontent-%COMP%]   .pink[_ngcontent-%COMP%]{background-color:#e91e63}.lf-startpage[_ngcontent-%COMP%]   .theme-button[_ngcontent-%COMP%]   .preview[_ngcontent-%COMP%]   .blue[_ngcontent-%COMP%]{background-color:#2196f3}.lf-startpage[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{margin:0 8px 8px 0}.lf-startpage[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]     .mat-mdc-form-field-subscript-wrapper{display:none}.lf-startpage[_ngcontent-%COMP%]   .lf-form-field-small[_ngcontent-%COMP%]     .mat-mdc-form-field-infix{width:112px!important}.lf-startpage[_ngcontent-%COMP%]   .lf-link[_ngcontent-%COMP%]{text-decoration:unset;color:var(--color-primary)}.lf-startpage[_ngcontent-%COMP%]   .lf-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.lf-startpage[_ngcontent-%COMP%]   .flex-row[_ngcontent-%COMP%]{display:flex!important;flex-flow:row wrap;align-items:center}.anchor-demo[_ngcontent-%COMP%]{width:50%;padding:16px;margin-bottom:16px;border:1px dashed var(--mat-sys-outline)}"]});}}return i})();var Qr=[{path:"",component:Gn}];export{Qr as START_ROUTES};