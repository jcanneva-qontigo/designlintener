# Design Review Report

**Repository:** https://dev.azure.com/SimCorpCloud/OrderManager/_git/OrderManagerCloud
**Branch:** main
**Date:** 2026-03-01T08:28:34.964Z
**Files analyzed:** 843
**Duration:** 191.7s

## Alignment Score: 🔴 0/100

| Metric | Count |
|--------|-------|
| **Errors** | 5 |
| **Warnings** | 72 |
| **Info** | 2291 |
| **Total** | 2368 |

### Findings by Category

| Category | Count |
|----------|-------|
| colors | 1671 |
| layout | 663 |
| surfaces | 22 |
| accessibility | 9 |
| design-tokens | 2 |
| iconography | 1 |

## ♿ Accessibility (9)

### 🟡 Element with role="tab" lacks an accessible name (WCAG 4.1.2) (wcag-4.1.2)
> 💡 **Suggestion:** Add aria-label or aria-labelledby to the element with role="tab"

**Affected files (3):**

- `ui/src/app/action-center/action-center.component.html:21`
- `ui/src/app/action-center/action-center.component.html:35`
- `ui/src/app/action-center/action-center.component.html:50`

```
e="alerts"
        id="alerts"
        tabindex="0"
        role="tab"
        [ngClass]="{ active: activeTab === 'alerts' }"
        (click)="selectTab('alerts
```

### 🟡 SVG elements should have an accessible name via <title>, aria-label, or aria-labelledby (WCAG 1.1.1) (wcag-1.1.1)
> 💡 **Suggestion:** Add aria-label="description" or include a <title> element inside the SVG

- `ui/src/app/shared/components/context-menu/context-menu-item.component.html:6`

```
xt-line @angular-eslint/template/no-inline-styles -->
      <svg
        xmlns="http://www.w3.org/2000/svg"
        [attr.style]="'fill:var(' + fillVar + ')'"
```

### 🔴 Tabs use role="tab" but are missing aria-selected and are not contained within a role="tablist" container, which is required for proper accessibility. (WCAG 2.1.1 Keyboard / ARIA Authoring Practices for Tabs)
> 💡 **Suggestion:** Wrap the tab elements in a container with role="tablist" and add aria-selected="true|false" to each tab based on active state.

- `ui/src/app/action-center/action-center.component.html:20`

### 🔴 Tabs use (keyup) to trigger selection without filtering for Enter or Space keys, which can cause unexpected behavior for screen reader users. (WCAG 2.1.1 Keyboard)
> 💡 **Suggestion:** Update keyup handler to only activate on Enter or Space keys for proper keyboard accessibility.

- `ui/src/app/action-center/action-center.component.html:20`

### 🔴 Icon inside button has aria-label but the button also has visible text, which can cause redundant announcements for screen readers. (WCAG 1.3.1 Info and Relationships)
> 💡 **Suggestion:** Remove aria-label from the icon when the button already has descriptive text, or apply aria-hidden="true" to the icon.

- `ui/src/app/action-center/change-request/change-request-grid/reject-modal/reject-modal.component.html:18`

### 🔴 Button uses (keyup) event to trigger action without filtering for Enter or Space keys, which can cause unexpected behavior and does not fully meet keyboard accessibility requirements. (WCAG 2.1.1 Keyboard)
> 💡 **Suggestion:** Restrict the keyup handler to activate only on Enter or Space keys or remove it if redundant since (click) already handles activation.

- `ui/src/app/action-center/placement-rejection/placement-rejection.component.html:15`

### 🔴 Button uses (keyup) event without key filtering, which can cause multiple unintended activations and does not meet keyboard accessibility best practices. (WCAG 2.1.1 Keyboard)
> 💡 **Suggestion:** Add key filtering for Enter or Space keys or remove the redundant keyup handler.

- `ui/src/app/action-center/placement-rejection/placement-rejection.component.html:33`

## 🎨 Design-tokens (2)

### 🟡 Button uses hardcoded utility classes for padding and margin (padding-sm, margin-xs, margin-bottom-m) instead of design tokens. (Supernova Design Token Usage)
> 💡 **Suggestion:** Replace hardcoded spacing classes with design token-based spacing variables or approved utility classes from the design system.

- `ui/src/app/action-center/change-request/amend-allocation-grid/custom-status-panel/amend-allocation-btn.component.html:5`

### 🟡 Button uses hardcoded utility classes for margin and alignment (margin-xs, margin-bottom-m, display-flex) instead of design token-based spacing. (Supernova Design Token Usage)
> 💡 **Suggestion:** Use design token-based spacing utilities or component props for layout instead of hardcoded classes.

- `ui/src/app/action-center/change-request/assignment-requests/assignment-requests-toolbar/assignment-requests-toolbar.component.html:3`

## 🖼️ Iconography (1)

### 🟡 Icon component includes an unnecessary 'type="icon"' attribute, which is not part of the documented API for om-sc-icon and may cause inconsistent rendering. (Supernova Storybook: om-sc-icon usage)
> 💡 **Suggestion:** Remove the 'type' attribute and rely on the standard om-sc-icon usage as per design system guidelines.

- `ui/src/app/action-center/shaping-opportunities/aggregation-opportunities/aggregation-rules/aggregation-rules.component.html:47`

## 🧩 Surfaces (22)

### 🟡 Native HTML "select" element used instead of design system component(s): SelectChangeEventName, SelectChangeEvent, SelectSearchEventName, SelectSearchEvent, SelectBase, SelectDropdown, SelectInput, SelectItem, ScCalendarSelectionModeEvent, SelectField, SelectPill, SelectEditorColumn, ColumnSelector, TypeSelector, WorkspaceTabSelectEventName, WorkspaceTabSelectEvent, SelectTreeDropdown, SelectTree, SelectTreeUtils, Select, ScSelectEvent, ScTabSelectEvent, EnumerableSelectionModule, SelectableEnumerable, MultiSelectorChangeEventName, MultiSelectorChangeEvent, MultiSelector, ScreenNavigatorSelectEventName, ScreenNavigatorSelectEvent, TabSelectEventName, TabSelectEvent
> 💡 **Suggestion:** Consider using SelectChangeEventName from the design system

**Affected files (9):**

- `ui/src/app/main-blotter/tabs/tab-settings-dialog/tab-settings.component.ts:53`
- `ui/src/app/order-forms/shared/instrument-agnostic-portfolio-breakdown-form/instrument-agnostic-portfolio-breakdown-form.component.ts:95`
- `ui/src/app/order-forms/trade-details/trades-grid/trades-grid.component.ts:54`
- `ui/src/assets/help/Resources/Scripts/jquery.min.js:539`
- `ui/src/assets/help/Resources/Scripts/jquery.min.js:1980`
- `ui/src/assets/help/csh.js:1487`
- `ui/src/assets/help/csh.js:2930`
- `ui/src/assets/help/omhelp.js:1533`
- `ui/src/assets/help/omhelp.js:2974`

```
d!: AgGridAngular<TTab, ColDef>;

  @Output() public readonly gridSelectionChange = new EventEmitter<SelectionChangedEvent>();

  public id!: string | number;

  public tabLabelSet = new Set<string>()
```

### 🟡 Native HTML "button" element used instead of design system component(s): Button, IconButton, SplitButton, TextButton, SkeletonButton, CalendarGridButton, FormattingPanelButton, AutoFilterButton, StatusIconButton, ToolPanelButtons, RadioButtonGroup, RadioButton
> 💡 **Suggestion:** Consider using Button from the design system

**Affected files (6):**

- `ui/src/assets/help/Resources/Scripts/MadCapAll.js:3454`
- `ui/src/assets/help/Resources/Scripts/MadCapAll.js:3455`
- `ui/src/assets/help/Resources/Scripts/MadCapAll.js:3729`
- `ui/src/assets/help/Resources/Scripts/MadCapAll.js:10350`
- `ui/src/assets/help/Resources/Scripts/MadCapAll.js:10355`
- `ui/src/assets/help/Resources/Scripts/MadCapAll.js:10688`

```
var f = nt(),
      e = $("<span class='CloseTopicPopupButtonContainer'><\/span>"),
      u = $("<button tabindex='1' class='CloseTopicPopupButton CloseTopicOuter' aria-label='" + f + "'><\/button>
```

### 🟡 Native HTML "textarea" element used instead of design system component(s): TextareaInputBase, TextareaInput, TextareaField, TextArea
> 💡 **Suggestion:** Consider using TextareaInputBase from the design system

**Affected files (6):**

- `ui/src/assets/help/Resources/Scripts/MadCapAll.js:733`
- `ui/src/assets/help/Resources/Scripts/jquery.min.js:1952`
- `ui/src/assets/help/csh.js:2902`
- `ui/src/assets/help/csh.js:6263`
- `ui/src/assets/help/omhelp.js:2946`
- `ui/src/assets/help/omhelp.js:6289`

```
(n) {
    var t = $('<div>'),
      i = t.html(n.html().replace(/<br>/g, '\n')).text();
    t = $('<textarea>');
    n.parent().append(t);
    t.val(i).select();
    document.execCommand('copy');
```

### 🟡 Native HTML "input" element used instead of design system component(s): CheckboxInput, DatePickerInput, DateRangeInput, DateTimeInput, NumberInputBase, NumberInput, NumberRangeInput, PlusMinusInput, PseudoTextInput, RadioInput, SelectInput, TextInputBase, TextInput, TextareaInputBase, TextareaInput, DropzoneInput, FormInputBase, ScInputEvent, OverwriteInput
> 💡 **Suggestion:** Consider using CheckboxInput from the design system

- `ui/src/assets/help/Resources/Scripts/plugins.min.js:102`

```
try {
            o = n.clone().attr({ type: 'text' });
          } catch (l) {
            o = c('<input>').attr(c.extend(g(this), { type: 'text' }));
          }
          o.removeAttr('name').data
```

## 📐 Layout (660)

### ℹ️ Hardcoded spacing value "0px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (92):**

- `ui/src/app/action-center/shaping-opportunities/aggregation-opportunities/create-block/create-block.component.scss:2`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:555`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:929`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1532`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2891`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2967`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2998`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3034`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3066`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3084`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3098`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3147`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3172`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3211`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3229`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3290`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3351`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3398`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3479`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3511`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3544`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3612`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3651`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3674`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3724`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3992`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4117`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4182`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4205`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4255`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:556`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:930`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1533`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2894`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2970`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3001`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3037`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3069`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3087`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3101`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3150`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3175`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3214`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3232`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3293`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3354`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3401`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3482`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3514`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3547`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3615`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3654`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3677`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3727`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3995`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4120`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4185`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4208`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4258`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:218`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:261`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:478`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:479`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:919`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:920`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:921`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:922`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1008`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1009`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:567`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:698`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:567`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:698`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:455`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:455`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:212`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:213`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:214`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:215`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:385`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:386`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:583`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:700`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:701`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:787`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:788`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1529`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1530`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1531`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1532`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:226`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:227`

```
.agg-button {
  margin-bottom: 0px;
}
```

### ℹ️ Hardcoded spacing value "6px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (12):**

- `ui/src/app/order-forms/irs-capture-form/trade-details/irs-trade-details.component.scss:44`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1565`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1573`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1566`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1574`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:106`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:376`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:450`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:492`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:376`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:450`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:492`

```
11;
}
.leg-title-container {
  grid-auto-flow: column;
  grid-column: 1 / -1;
  display: flex;
  gap: 6px;
}
.tenor {
  width: 25%;
}
.leg-title {
  width: fit-content;
}
```

### ℹ️ Hardcoded spacing value "10px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (122):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:49`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:103`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:117`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:202`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:307`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:527`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:562`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:595`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:602`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:609`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:882`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:889`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2741`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2852`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2876`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2983`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3050`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3130`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3194`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3306`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3423`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3494`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3571`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3634`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3763`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3919`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3978`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4030`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4165`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:50`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:104`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:118`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:203`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:308`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:528`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:563`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:596`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:603`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:610`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:883`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:890`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2744`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2855`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2879`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2986`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3053`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3133`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3197`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3309`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3426`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3497`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3574`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3637`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3766`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3922`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3981`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4033`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4168`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:25`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:226`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:241`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:391`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:476`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:477`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:588`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:655`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:709`
- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:216`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:273`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:318`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:330`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:422`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:775`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:795`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:855`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:273`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:318`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:330`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:422`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:775`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:795`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:855`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:148`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:471`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:482`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:483`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:491`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:492`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:148`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:471`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:482`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:483`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:491`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:492`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:132`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:218`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:219`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:256`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:257`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:258`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:259`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:279`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:361`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:362`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:413`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:660`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:661`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:699`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:785`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:786`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:989`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1126`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1147`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1280`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1301`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1434`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1455`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1678`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1679`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1734`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1775`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1858`

```
dding: 0;
	margin: 0;
	width: 100%;
	box-sizing: border-box;
}

#searchResultsDropdown li
{
	padding: 10px;
	cursor: pointer;
	border-bottom: 1px solid #eee;
}

#searchResultsDropdown li:hover
{
	back
```

### ℹ️ Hardcoded spacing value "20px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (27):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:109`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:116`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:583`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1011`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1017`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:110`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:117`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:584`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1012`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1018`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:187`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:312`
- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:82`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:470`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:493`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:559`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:470`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:493`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:559`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:116`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:117`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1774`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1910`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1911`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2023`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2024`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2025`

```
nt-size: 12px;
}

.dataTables_filter
{
	margin-top: 10px;
}

.alignleft
{
	float: left;
	margin-left: 20px;
	padding: 0 0 10px 0;
}

.alignright
{
	float: right;
	margin-right: 20px;
	padding-top: 10p
```

### ℹ️ Hardcoded spacing value "5px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (116):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:123`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:133`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:185`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:194`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:491`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:514`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:949`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1197`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1202`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1553`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2883`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2931`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2988`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3004`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3014`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3025`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3056`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3136`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3200`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3253`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3312`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3367`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3428`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3459`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3500`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3577`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3640`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3711`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3769`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3820`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3925`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3984`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4037`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4081`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4171`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4242`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:124`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:134`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:186`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:195`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:492`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:515`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:950`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1198`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1203`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1554`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2886`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2934`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2991`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3007`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3017`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3028`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3059`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3139`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3203`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3256`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3315`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3370`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3431`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3462`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3503`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3580`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3643`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3714`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3772`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3823`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3928`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3987`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4040`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4084`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4174`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4245`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:56`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:111`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:451`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:452`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:467`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:587`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:630`
- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:98`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:393`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:455`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:497`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:833`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:1084`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:393`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:455`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:497`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:833`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:1084`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:155`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:167`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:223`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:501`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:554`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:607`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:155`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:167`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:223`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:501`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:554`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:607`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:442`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:496`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:755`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:756`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:773`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:774`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:942`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1066`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1220`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1374`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1629`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1800`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1908`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1909`

```
ght;
	margin-right: 20px;
	padding-top: 10px;
}

.CompanyNote
{
	border: solid 1px #000000;
	padding: 5px;
	background-color: #fffacd;
	display: none;
}

p
{
	font-size: var(--FontSize);
	font-weight:
```

### ℹ️ Hardcoded spacing value "13px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (8):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:153`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:162`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:177`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:631`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:154`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:163`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:178`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:632`

```
ground: transparent;
	page-break-inside: avoid;
}

h2
{
	font-size: 1em;
	font-weight: bold;
	margin: 13px 0 10px 0;
	mc-next-tag: p;
	color: black;
}

h3
{
	font-size: 1em;
	font-weight: bold;
	margi
```

### ℹ️ Hardcoded spacing value "15px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (50):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:184`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:193`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:336`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:337`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2614`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2623`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:185`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:194`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:337`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:338`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2617`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2626`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:216`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:330`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:181`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:181`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:216`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:217`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:260`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:805`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:806`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:807`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:808`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:853`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:854`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:855`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:856`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:857`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1091`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1092`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1093`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1094`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1095`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1245`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1246`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1247`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1248`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1249`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1399`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1400`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1401`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1402`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1403`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1724`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1725`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1726`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1727`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:59`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:60`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1075`

```
aHead);
	margin: 13px 0 10px 0;
	mc-next-tag: p;
}

div.a_Code
{
	background-color: #c6d9f1;
	margin: 15px 0px 15px 10px;
	padding: 5px 10px;
	page-break-before: avoid;
	page-break-inside: avoid;
}

d
```

### ℹ️ Hardcoded spacing value "4px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (20):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:211`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:350`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:483`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1106`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1113`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1114`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2312`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2322`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:212`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:351`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:484`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1107`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1114`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1115`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2313`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2323`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:1014`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:1096`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:1014`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:1096`

```
ode
{
	font-family: monospace;
	font-size: 1 em;
	line-height: 100%;
	/*margin: 0 26px 0 0;
	padding: 4px 8px 0 8px;*/
}

p.UIMessage
{
	font-family: 'Roboto Mono', 'Lucida Console';
	font-size: 1 em;
```

### ℹ️ Hardcoded spacing value "8px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (6):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:220`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:221`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:225`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:225`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1912`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1913`

```
oboto Mono', 'Lucida Console';
	font-size: 1 em;
	font-weight: normal;
	font-style: italic;
	padding: 8px;
	background-color: #e3e3e3;
	margin: 0 40px 0 0;
}

p.TableText,
td p,
td p.TableText
{
	line
```

### ℹ️ Hardcoded spacing value "14px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (13):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:349`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3350`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3399`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3725`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4118`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4256`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:350`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3353`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3402`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3728`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4121`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4259`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:576`

```
rning,
div.a_Table_Hint
{
	border-top: 1px solid #000000;
	border-bottom: 1px solid #000000;
	margin: 14px 0;
	padding: 4px 0;
}

div.a_Note_Warning_Tip::before
{
	content: "Note";
	/* content: "Hinwe
```

### ℹ️ Hardcoded spacing value "18px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (10):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:484`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2968`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3035`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:485`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2971`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3038`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:100`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:357`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:100`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:357`

```
td div.a_Note_Warning_Tip p,
td div.a_Warning p,
td div.a_Hint p
{
	margin: 4px 0 0 0;
	line-height: 18px;
}

div.a_Note_Warning_Tip p,
div.a_Warning p,
div.a_Hint p
{
	margin: 5px 0 0 0;
}

div.a_Li
```

### ℹ️ Hardcoded spacing value "40px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (12):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:550`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:588`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1243`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1273`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:551`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:589`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1244`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1274`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:339`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:612`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:339`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:612`

```
ffset: 1px;
}

img
{
	mc-thumbnail-max-height: auto;
	max-width: 800px;
}

img.InList
{
	margin-left: 40px;
}

img.large
{
	margin-left: 0px;
	max-width: 100%;
}

div.MCMiniTocBox_0
{
	border-top: non
```

### ℹ️ Hardcoded spacing value "1px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (21):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:890`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2932`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4082`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:891`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2935`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4085`
- `ui/src/assets/help/Resources/Scripts/jquery.min.js:2660`
- `ui/src/assets/help/Resources/Scripts/jquery.min.js:2662`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:561`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:834`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:856`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:561`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:834`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:856`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:447`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:447`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:789`
- `ui/src/assets/help/csh.js:3617`
- `ui/src/assets/help/csh.js:3619`
- `ui/src/assets/help/omhelp.js:3654`
- `ui/src/assets/help/omhelp.js:3656`

```
HoverBackColor);
}

MadCap|relationshipsHeading
{
	color: #001550;
	margin-top: 10px;
	margin-bottom: 1px;
	font-size: 1em;
	font-weight: bold;
	mc-label: 'Related topics';
}

MadCap|relationshipsHead
```

### ℹ️ Hardcoded spacing value "16px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (5):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:930`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:931`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:211`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:270`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:270`

```
ted setup tasks';
}

MadCap|relationshipsItem
{
	font-size: 0.9em;
	margin-bottom: 0px;
	line-height: 16px;
}

ol
{
	padding: 0 0 0 1.8em;
	margin: 0;
	list-style-position: outside;
}

ul
{
	padding:
```

### ℹ️ Hardcoded spacing value "24px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:950`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:951`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:560`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:560`

```
ding: 0 0 0 1.6em;
	margin: 0;
	list-style-position: outside;
}

li
{
	margin-top: 5px;
	line-height: 24px;
}

ol ol
{
	list-style-type: Upper-alpha;
}

ol ol ol
{
	list-style-type: Upper-roman;
}

ol
```

### ℹ️ Hardcoded spacing value "3px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (14):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1071`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2786`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2796`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2808`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2819`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1072`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2789`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2799`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2811`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2822`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:296`
- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:228`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:1077`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:1077`

```
hidden: hidden;
}

.search-filter-content ul li
{
	margin: 0;
	margin-bottom: 0 !important;
	padding: 3px;
	mc-hidden: hidden;
}

div.search-filter-content ul li:hover
{
	font-weight: normal;
	color:
```

### ℹ️ Hardcoded spacing value "26px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1207`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1208`

```
own
{
	margin-bottom: 5px;
}

span.MCDropDownHead
{
	padding: 5px 0;
}

.dropDownBody
{
	margin-left: 26px;
	overflow: hidden;
}

.MCDropDown_Closed .MCDropDownHotSpot_.MCHotSpotImage
{
	margin: 0;
	b
```

### ℹ️ Hardcoded spacing value "30px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (9):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1236`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1275`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2479`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1237`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1276`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2482`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:334`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:334`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:89`

```
mc-hidden: hidden;
}

p.lb1,
p.lb2,
p.lb3,
p.lb4,
p.lb5
{
	margin-bottom: 0;
	mc-auto-number-offset: 30px;
	mc-auto-number-position: outside-head;
}

p.lb1
{
	mc-auto-number-format: '{size 15px}{colo
```

### ℹ️ Hardcoded spacing value "70px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1248`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1295`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1249`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1296`

```
format: '{size 15px}{color #001550}•{/color}{/size}   ';
	margin-left: 40px;
}

p.lb2
{
	margin-left: 70px;
	mc-auto-number-format: '{ }{size 15px}○{/size}   ';
}

p.lb3
{
	margin-left: 100px;
	mc-aut
```

### ℹ️ Hardcoded spacing value "100px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (6):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1254`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1316`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1255`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1317`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:275`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:275`

```
2
{
	margin-left: 70px;
	mc-auto-number-format: '{ }{size 15px}○{/size}   ';
}

p.lb3
{
	margin-left: 100px;
	mc-auto-number-format: '{ }{ }{size 15px}▪{/size}   ';
}

p.lb4
{
	margin-left: 130px;
	mc
```

### ℹ️ Hardcoded spacing value "130px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1260`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1337`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1261`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1338`

```
margin-left: 100px;
	mc-auto-number-format: '{ }{ }{size 15px}▪{/size}   ';
}

p.lb4
{
	margin-left: 130px;
	mc-auto-number-format: '{ }{ }{ }{size 15px}•{/size}   ';
}

p.lb5
{
	margin-left: 160px;
```

### ℹ️ Hardcoded spacing value "160px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1266`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1358`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1267`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1359`

```
rgin-left: 130px;
	mc-auto-number-format: '{ }{ }{ }{size 15px}•{/size}   ';
}

p.lb5
{
	margin-left: 160px;
	mc-auto-number-format: '{ }{ }{ }{ }{size 15px}○{/size}   ';
}

p.ln1_s,
p.ln1
{
	margin-l
```

### ℹ️ Hardcoded spacing value "12px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (10):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2311`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4334`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2312`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4337`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1006`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1007`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:194`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:271`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:194`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:271`

```
l;
		font-size: 8pt;
	}

	p.FrontMatterHead
	{
		font-size: 0.7em;
		font-weight: bold;
		margin-top: 12px;
		margin-bottom: 4px;
		margin-left: 0;
		font-family: Arial;
	}

	p.FrontMatterBody
	{
		fo
```

### ℹ️ Hardcoded spacing value "9px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2355`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2367`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2358`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2370`

```
td > span
	{
		vertical-align: bottom;
	}
*/
	p.TableText,
	td p.TableText,
	td,
	td p
	{
		margin: 9px 0 0 0;
		line-height: 1.3em;
	}

	td > div.a_List_in_table
	{
		margin-left: 0;
	}

	td div.a_
```

### ℹ️ Hardcoded spacing value "11px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (24):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3057`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3201`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3313`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3429`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3501`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3578`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3641`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3770`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:3926`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:4172`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3060`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3204`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3316`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3432`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3504`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3581`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3644`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3773`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:3929`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:4175`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:191`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:629`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:191`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:629`

```
able.RowHeaderTable td
{
	border: 1px solid var(--BorderColorTable);
	padding: 5px 5px;
	/*font-size: 11px !important;*/
	font-size: var(--FontTableBody) !important;
	vertical-align: top;
}

table.Row
```

### ℹ️ Hardcoded spacing value "2px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (19):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:204`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:313`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:609`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:411`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:411`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:990`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1148`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1302`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1456`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1561`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1562`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1563`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1564`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1680`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1681`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1859`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1914`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1915`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1948`

```
h3.title a
{
	text-decoration: none;
	font-weight: normal;
}

#resultList h3.title
{
	margin-bottom: 2px;
	line-height: 1.1em;
}

#resultList > li
{
	list-style: none;
	margin-bottom: 16px;
}

#resul
```

### ℹ️ Hardcoded spacing value "25px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (7):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:217`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:337`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:282`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:283`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:804`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:927`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1723`

```
{
	list-style: none;
	margin-bottom: 16px;
}

#resultList .glossary
{
	padding: 15px;
	margin-bottom: 25px;
	-webkit-box-shadow: 0px 1px 4px 0px #cccccc;
	-moz-box-shadow: 0px 1px 4px 0px #cccccc;
	bo
```

### ℹ️ Hardcoded spacing value "17px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (8):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:549`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:736`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:764`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:736`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:764`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:142`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:142`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1682`

```
tion-wrapper
{
	border-bottom: solid 3px #e1e1e1;
	padding-top: 2em;
	margin-bottom: 1em;
	font-size: 17px;
	color: #45494C;
}

.results-questions-block > div:last-of-type
{
	border-bottom: none;
	mar
```

### ℹ️ Hardcoded spacing value "32px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (4):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:137`
- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:138`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:149`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:149`

```
}

.mc-wrapper .mc-controls-direction a {
	position: absolute;
	top: 50%;
	margin-top: -16px;
	width: 32px;
	height: 32px;
	text-indent: -9999px;
	z-index: auto;
    cursor: pointer;
}

.mc-wrapper .m
```

### ℹ️ Hardcoded spacing value "400px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:776`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:776`

```
}

.comments
{
	
}

.comments .comment
{
	border-bottom: 2px solid #ddd;
	padding: 10px;
	max-width: 400px;
}

.comments .comment:last-child
{
	border-bottom: none;
}

.comments .comment .comment
{
```

### ℹ️ Hardcoded spacing value "45px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (3):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:786`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:786`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:658`

```
.comments .comment:last-child
{
	border-bottom: none;
}

.comments .comment .comment
{
	margin-left: 45px;
}

.comments .username
{
	color: #749AB6;
	font-family: Georgia;
	font-weight: bold;
	font-s
```

### ℹ️ Hardcoded spacing value "350px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:70`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:70`

```
10001;
	position: absolute;
	top: 50%;
	left: 50%;
	margin-top: -200px;
	margin-left: -175px;
	width: 350px;
	-webkit-border-radius: 3px;
	-moz-border-radius: 3px;
	border-radius: 3px;
	-webkit-box-sh
```

### ℹ️ Hardcoded spacing value "50px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:108`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:108`

```
color: #FFF;
	font-size: 13px;
	font-weight: bold;
	height: 36px;
	line-height: 36px;
	padding-left: 50px;
	border-bottom: solid 1px #2B2B2B;
	background: #5A5A5A url("Images/login-dialog-icon.png")
```

### ℹ️ Hardcoded spacing value "95px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (3):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:983`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:422`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1088`

```
ient(#f3f3f3 0%,#f3f3f3 100%);
		-pie-background: linear-gradient(#f3f3f3, #f3f3f3);
		padding-right: 95px;
	}

	.search-filter-content
	{
		top: 2em;
		background-color: transparent;
	}

	.search-bar
```

### ℹ️ Hardcoded spacing value "1050px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:636`

```
sparent);
}

/* Pulse.htm */

html.pulseTopic .main-section .row.outer-row
{
	padding: 0;
	max-width: 1050px;
}

/* Google Custom Search Styles */

.gsc-results
{
	line-height: normal;
}

.body-contai
```

### ℹ️ Hardcoded spacing value "7px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (3):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1548`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1550`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1551`

```
color: #ffffff;
}

.search-auto-complete li a
{
	color: #000000;
	font-weight: normal;
	padding-left: 7px;
	padding-right: 27px;
	padding-top: 7px;
	padding-bottom: 7px;
}

.search-auto-complete li.au
```

### ℹ️ Hardcoded spacing value "27px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1549`

```
earch-auto-complete li a
{
	color: #000000;
	font-weight: normal;
	padding-left: 7px;
	padding-right: 27px;
	padding-top: 7px;
	padding-bottom: 7px;
}

.search-auto-complete li.auto-result-item a
{
```

### ℹ️ Hardcoded spacing value "176px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:88`

```
background: #292929;
		height: 60px;
	}

	.title-bar-layout a.logo
	{
		top: 0;
		margin: 0;
		width: 176px;
		height: 30px;
		background: transparent url('Images/SimCorpLogo.png') no-repeat center ce
```

### ℹ️ Hardcoded spacing value "35px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:238`

```
position: absolute;
		top: 50%;
		transform: translateY(-50%);
		margin: 0;
		left: auto;
		right: 35px;
	}

	.title-bar-layout .central-account-wrapper
	{
		display: none;
	}

	.menu-icon-containe
```

### ℹ️ Hardcoded spacing value "250px" — consider using a design system spacing token
> 💡 **Suggestion:** Use a spacing token from the design system

**Affected files (4):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:407`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:413`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:421`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:427`

```
ne;
    z-index: 1; }
    .position-left.reveal-for-medium ~ .off-canvas-content {
      margin-left: 250px; }
  .position-right.reveal-for-medium {
    -ms-transform: none;
        transform: none;
```

## 🎨 Colors (1631)

### 🟡 Hardcoded color "#f1f1f1" should use design token "--color-gray-20"
> 💡 **Suggestion:** Replace "#f1f1f1" with var(--color-gray-20)

**Affected files (6):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:9`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:528`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1122`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:10`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:529`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1123`

```
tp://www.madcapsoftware.com/Schemas/MadCap.xsd);

:root
{
	--LinkColor: #195d97;
	--HoverBackColor: #f1f1f1;
	--LinkVisited: #884488;
	--h1Color: #0a395c;
	--FontSize: 16px;
	--FontTableHeader: 13px;
```

### ℹ️ Hardcoded color "#884488" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:10`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:11`

```
om/Schemas/MadCap.xsd);

:root
{
	--LinkColor: #195d97;
	--HoverBackColor: #f1f1f1;
	--LinkVisited: #884488;
	--h1Color: #0a395c;
	--FontSize: 16px;
	--FontTableHeader: 13px;
	--FontTableBody: 12px;
```

### ℹ️ Hardcoded color "#0a395c" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:11`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:20`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:12`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:21`

```
);

:root
{
	--LinkColor: #195d97;
	--HoverBackColor: #f1f1f1;
	--LinkVisited: #884488;
	--h1Color: #0a395c;
	--FontSize: 16px;
	--FontTableHeader: 13px;
	--FontTableBody: 12px;
	--SmallFontTableHeade
```

### ℹ️ Hardcoded color "#001550" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (66):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:17`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:888`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1242`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1281`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1288`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1302`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1309`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1323`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1330`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1344`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1351`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1365`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1372`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1421`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1603`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1651`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1664`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1677`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1690`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1991`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1997`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2106`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2151`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2158`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2174`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2181`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2197`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2204`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2220`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2227`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2243`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2250`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2533`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:18`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:889`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1243`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1282`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1289`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1303`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1310`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1324`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1331`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1345`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1352`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1366`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1373`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1422`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1604`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1652`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1665`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1678`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1691`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1992`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1998`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2107`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2152`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2159`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2175`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2182`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2198`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2205`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2221`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2228`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2244`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2251`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2536`

```
bleBody: 12px;
	--SmallFontTableHeader: 11px;
	--SmallFontTableBody: 11px;
	--FontColorTableHeader: #001550;
	--BorderColorTable: #767676;
	--ParaHead: #15446c;
	--ColorTableHeader: #0a395c;
	--Search
```

### ℹ️ Hardcoded color "#767676" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:18`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:19`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:135`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:135`

```
leHeader: 11px;
	--SmallFontTableBody: 11px;
	--FontColorTableHeader: #001550;
	--BorderColorTable: #767676;
	--ParaHead: #15446c;
	--ColorTableHeader: #0a395c;
	--SearchHighlightColor1: #ffff00;
	--S
```

### ℹ️ Hardcoded color "#15446c" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:19`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:20`

```
llFontTableBody: 11px;
	--FontColorTableHeader: #001550;
	--BorderColorTable: #767676;
	--ParaHead: #15446c;
	--ColorTableHeader: #0a395c;
	--SearchHighlightColor1: #ffff00;
	--SearchHighlightColor2:
```

### ℹ️ Hardcoded color "#ffff00" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:21`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:22`

```
rColorTable: #767676;
	--ParaHead: #15446c;
	--ColorTableHeader: #0a395c;
	--SearchHighlightColor1: #ffff00;
	--SearchHighlightColor2: #66ffff;
	--SearchHighlightColor3: #ffccff;
	--SearchHighlightCol
```

### ℹ️ Hardcoded color "#66ffff" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:22`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:23`

```
#15446c;
	--ColorTableHeader: #0a395c;
	--SearchHighlightColor1: #ffff00;
	--SearchHighlightColor2: #66ffff;
	--SearchHighlightColor3: #ffccff;
	--SearchHighlightColor4: #ccffcc;
	--SearchHighlightCol
```

### ℹ️ Hardcoded color "#ffccff" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:23`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:24`

```
5c;
	--SearchHighlightColor1: #ffff00;
	--SearchHighlightColor2: #66ffff;
	--SearchHighlightColor3: #ffccff;
	--SearchHighlightColor4: #ccffcc;
	--SearchHighlightColor5: #66ccff;
	--SearchHighlightCol
```

### ℹ️ Hardcoded color "#ccffcc" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:24`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:25`

```
00;
	--SearchHighlightColor2: #66ffff;
	--SearchHighlightColor3: #ffccff;
	--SearchHighlightColor4: #ccffcc;
	--SearchHighlightColor5: #66ccff;
	--SearchHighlightColor6: #ccccff;
	--SearchHighlightCol
```

### ℹ️ Hardcoded color "#66ccff" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:25`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:26`

```
ff;
	--SearchHighlightColor3: #ffccff;
	--SearchHighlightColor4: #ccffcc;
	--SearchHighlightColor5: #66ccff;
	--SearchHighlightColor6: #ccccff;
	--SearchHighlightColor7: #ffff99;
	--SearchHighlightCol
```

### ℹ️ Hardcoded color "#ccccff" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:26`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:27`

```
ff;
	--SearchHighlightColor4: #ccffcc;
	--SearchHighlightColor5: #66ccff;
	--SearchHighlightColor6: #ccccff;
	--SearchHighlightColor7: #ffff99;
	--SearchHighlightColor8: #ff99ff;
	--SearchHighlightCol
```

### 🟡 Hardcoded color "#ffff99" should use design token "--color-auxiliary-brewerBrown-10"
> 💡 **Suggestion:** Replace "#ffff99" with var(--color-auxiliary-brewerBrown-10)

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:27`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:28`

```
cc;
	--SearchHighlightColor5: #66ccff;
	--SearchHighlightColor6: #ccccff;
	--SearchHighlightColor7: #ffff99;
	--SearchHighlightColor8: #ff99ff;
	--SearchHighlightColor9: #ffcc33;
	--SearchHighlightCol
```

### ℹ️ Hardcoded color "#ff99ff" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:28`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:29`

```
ff;
	--SearchHighlightColor6: #ccccff;
	--SearchHighlightColor7: #ffff99;
	--SearchHighlightColor8: #ff99ff;
	--SearchHighlightColor9: #ffcc33;
	--SearchHighlightColor10: #66ff00;
	mc-hidden: hidden;
```

### ℹ️ Hardcoded color "#ffcc33" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:29`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:30`

```
ff;
	--SearchHighlightColor7: #ffff99;
	--SearchHighlightColor8: #ff99ff;
	--SearchHighlightColor9: #ffcc33;
	--SearchHighlightColor10: #66ff00;
	mc-hidden: hidden;
}

#searchResultsDropdown
{
	positi
```

### ℹ️ Hardcoded color "#66ff00" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:30`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:31`

```
9;
	--SearchHighlightColor8: #ff99ff;
	--SearchHighlightColor9: #ffcc33;
	--SearchHighlightColor10: #66ff00;
	mc-hidden: hidden;
}

#searchResultsDropdown
{
	position: absolute;
	z-index: 1000;
	backg
```

### ℹ️ Hardcoded color "#ddd" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:39`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:40`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:774`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:774`

```
ResultsDropdown
{
	position: absolute;
	z-index: 1000;
	background-color: white;
	border: 1px solid #ddd;
	list-style-type: none;
	padding: 0;
	margin: 0;
	width: 100%;
	box-sizing: border-box;
}

#se
```

### ℹ️ Hardcoded color "#eee" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:51`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:52`

```
der-box;
}

#searchResultsDropdown li
{
	padding: 10px;
	cursor: pointer;
	border-bottom: 1px solid #eee;
}

#searchResultsDropdown li:hover
{
	background-color: #b9bec1;
}

#searchResultsDropdown li
```

### ℹ️ Hardcoded color "#b9bec1" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (12):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:56`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:57`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1031`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1032`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1189`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1190`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1343`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1344`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1498`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1499`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1845`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1846`

```
r: pointer;
	border-bottom: 1px solid #eee;
}

#searchResultsDropdown li:hover
{
	background-color: #b9bec1;
}

#searchResultsDropdown li div.title
{
	color: blue;
	font-size: 1em;
}

#searchResultsDr
```

### ℹ️ Hardcoded color "#fafcfe" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:79`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:80`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:80`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:81`

```
on: fixed;
	bottom: 0;
	right: 0;
	width: 75%;
	height: 40px;
	margin-bottom: 0;
	background-color: #fafcfe;
	border-top: solid 2px #fafcfe;
	float: right;
}

.Indent
{
	margin-left: 20mm;
}

body
{
```

### ℹ️ Hardcoded color "#000000" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (47):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:122`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:305`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:347`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:348`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1005`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1010`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1179`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1191`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1386`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:123`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:306`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:348`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:349`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1006`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1011`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1180`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1192`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1387`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:117`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:963`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:189`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:238`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:317`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:329`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:377`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:378`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:189`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:238`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:317`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:329`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:377`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:378`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:478`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:481`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:478`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:481`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:410`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:446`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:447`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:502`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1546`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1712`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1780`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1785`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1790`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1795`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:162`

```
ight
{
	float: right;
	margin-right: 20px;
	padding-top: 10px;
}

.CompanyNote
{
	border: solid 1px #000000;
	padding: 5px;
	background-color: #fffacd;
	display: none;
}

p
{
	font-size: var(--FontSiz
```

### ℹ️ Hardcoded color "#fffacd" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:124`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:125`

```
padding-top: 10px;
}

.CompanyNote
{
	border: solid 1px #000000;
	padding: 5px;
	background-color: #fffacd;
	display: none;
}

p
{
	font-size: var(--FontSize);
	font-weight: normal;
	line-height: 24p
```

### ℹ️ Hardcoded color "#c6d9f1" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (16):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:183`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:192`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:682`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:714`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1873`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1881`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1894`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2418`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:184`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:193`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:683`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:715`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1874`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1882`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1895`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2421`

```
color: var(--ParaHead);
	margin: 13px 0 10px 0;
	mc-next-tag: p;
}

div.a_Code
{
	background-color: #c6d9f1;
	margin: 15px 0px 15px 10px;
	padding: 5px 10px;
	page-break-before: avoid;
	page-break-ins
```

### 🟡 Hardcoded color "#e3e3e3" should use design token "--color-gray-25"
> 💡 **Suggestion:** Replace "#e3e3e3" with var(--color-gray-25)

**Affected files (6):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:221`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:709`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2412`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:222`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:710`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2415`

```
le';
	font-size: 1 em;
	font-weight: normal;
	font-style: italic;
	padding: 8px;
	background-color: #e3e3e3;
	margin: 0 40px 0 0;
}

p.TableText,
td p,
td p.TableText
{
	line-height: 1.25em;
}

p.Tabl
```

### ℹ️ Hardcoded color "#ffd700" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:304`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1387`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:305`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1388`

```
lor) !important;
	mc-hidden: hidden;
}

div.a_InternalComment
{
	display: block;
	background-color: #ffd700;
	border: solid 1px #000000;
	page-break-after: avoid;
	padding: 10px;
	mc-conditions: 'SimC
```

### ℹ️ Hardcoded color "#525558" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1003`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1004`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:477`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:477`

```
font-weight: bold;
	text-decoration: none;
}

MadCap|breadcrumbsProxy
{
	font-size: 0.8em;
	color: #525558;
	mc-breadcrumbs-count: 7;
	border: none 2px #000000;
}

div.MCBreadcrumbsBox_0
{
	color: #0
```

### ℹ️ Hardcoded color "#bebfbf" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1023`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1086`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1024`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1087`

```
idenav-container
{
	padding: 20px 0 0 3px;
	mc-hidden: hidden;
}

.sidenav-wrapper
{
	border-right: #BEBFBF 1px solid;
	mc-hidden: hidden;
}

.sidenav_content
{
	margin: 0 50px 60px 50px;
	mc-hidden:
```

### ℹ️ Hardcoded color "#a5a5a5" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1047`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1048`

```
dden;
}

.search-filter-wrapper div:hover
{
	color: var(--LinkColor) !important;
	border: solid 1px #a5a5a5;
	background-color: var(--HoverBackColor);
	mc-hidden: hidden;
}

.search-bar .search-filter
```

### ℹ️ Hardcoded color "#ffffff" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (561):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1061`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1062`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1377`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1605`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1606`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2079`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2099`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2542`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2544`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1062`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1063`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1378`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1606`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1607`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2080`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2100`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2545`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2547`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:24`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:25`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:26`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:27`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:28`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:29`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:30`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:53`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:54`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:55`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:56`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:57`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:58`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:59`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:67`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:68`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:69`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:70`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:71`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:72`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:73`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:81`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:82`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:83`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:84`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:85`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:86`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:87`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:95`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:96`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:97`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:98`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:99`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:100`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:101`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:109`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:110`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:111`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:112`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:113`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:114`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:115`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:123`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:124`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:125`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:126`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:127`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:128`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:129`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:137`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:138`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:139`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:140`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:141`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:142`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:143`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:151`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:152`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:153`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:154`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:155`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:156`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:157`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:165`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:166`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:167`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:168`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:169`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:170`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:171`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:179`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:180`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:181`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:182`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:183`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:184`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:185`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:198`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:203`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:213`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:35`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:36`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:37`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:38`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:39`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:40`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:41`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:59`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:60`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:61`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:62`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:63`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:64`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:65`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:73`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:74`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:75`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:76`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:77`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:78`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:79`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:87`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:88`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:89`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:90`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:91`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:92`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:93`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:101`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:102`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:103`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:104`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:105`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:106`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:107`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:115`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:116`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:117`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:118`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:119`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:120`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:121`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:129`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:130`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:131`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:132`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:133`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:134`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:135`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:143`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:144`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:145`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:146`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:147`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:148`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:149`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:157`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:158`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:159`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:160`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:161`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:162`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:163`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:171`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:172`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:173`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:174`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:175`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:176`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:177`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:185`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:186`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:187`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:188`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:189`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:190`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:191`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:199`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:200`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:201`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:202`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:203`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:204`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:205`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:225`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:230`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:240`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:33`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:60`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:98`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:118`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:660`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:816`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:817`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:818`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:819`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:820`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:821`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:822`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:862`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:863`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:864`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:865`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:866`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:867`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:868`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:903`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:904`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:905`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:906`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:907`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:908`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:909`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:936`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:937`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:938`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:939`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:940`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:941`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:942`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:971`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:972`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:973`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:974`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:975`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:976`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:977`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1014`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1015`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1016`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1017`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1018`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1019`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1020`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1028`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1029`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1030`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1031`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1032`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1033`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1034`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1063`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1064`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1065`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1066`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1067`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1068`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1069`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1098`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1099`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1100`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1101`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1102`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1103`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1104`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1133`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1134`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1135`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1136`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1137`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1138`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1139`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1168`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1169`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1170`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1171`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1172`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1173`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1174`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1203`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1204`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1205`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1206`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1207`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1208`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1209`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1238`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1239`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1240`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1241`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1242`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1243`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1244`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1273`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1274`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1275`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1276`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1277`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1278`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1279`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1308`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1309`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1310`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1311`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1312`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1313`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1314`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1373`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1378`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1389`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:37`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:38`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:39`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:40`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:41`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:42`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:43`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:66`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:67`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:68`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:69`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:70`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:71`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:72`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:80`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:81`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:82`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:83`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:84`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:85`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:86`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:94`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:95`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:96`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:97`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:98`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:99`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:100`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:108`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:109`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:110`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:111`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:112`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:113`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:114`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:122`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:123`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:124`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:125`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:126`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:127`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:128`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:136`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:137`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:138`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:139`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:140`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:141`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:142`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:150`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:151`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:152`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:153`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:154`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:155`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:156`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:164`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:165`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:166`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:167`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:168`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:169`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:170`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:178`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:179`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:180`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:181`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:182`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:183`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:184`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:192`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:193`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:194`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:195`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:196`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:197`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:198`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:211`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:216`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:226`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:272`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:316`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:328`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:333`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:334`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:335`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:394`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:401`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:423`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:272`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:316`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:328`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:333`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:334`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:335`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:394`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:401`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:423`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:100`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:407`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:408`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:409`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:410`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:411`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:412`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:413`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:539`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:540`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:541`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:542`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:543`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:544`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:545`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:646`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:647`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:648`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:649`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:650`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:651`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:652`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:753`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:754`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:755`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:756`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:757`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:758`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:759`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:842`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1011`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1016`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1132`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1133`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1134`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1135`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1136`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1137`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1138`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1240`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:91`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:397`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:398`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:399`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:400`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:401`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:402`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:403`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:525`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:526`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:527`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:528`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:529`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:530`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:531`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:632`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:633`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:634`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:635`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:636`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:637`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:638`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:739`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:740`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:741`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:742`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:743`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:744`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:745`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:750`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:931`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:936`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1032`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1033`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1034`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1035`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1036`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1037`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1038`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1221`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:113`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:196`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:503`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:692`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:716`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:839`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:840`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:841`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:842`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:843`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:844`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:845`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:888`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:889`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:890`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:891`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:892`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:893`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:894`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1209`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1210`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1211`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1212`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1213`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1214`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1215`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1363`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1364`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1365`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1366`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1367`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1368`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1369`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1518`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1519`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1520`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1521`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1522`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1523`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1524`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1541`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1713`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2118`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2168`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2173`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:270`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:437`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:438`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:439`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:440`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:441`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:442`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:443`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:586`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:587`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:588`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:589`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:590`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:591`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:592`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:713`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:714`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:715`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:716`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:717`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:718`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:719`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:840`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:841`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:842`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:843`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:844`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:845`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:846`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:945`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1116`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1121`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1257`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1258`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1259`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1260`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1261`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1262`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1263`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1410`

```
rtant;
	background-color: transparent;
	mc-hidden: hidden;
}

.search-filter-content
{
	background: #ffffff !important;
	border: 1px solid #FFFFFF;
	color: var(--LinkColor) !important;
	mc-hidden: hid
```

### ℹ️ Hardcoded color "#848a90" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (13):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1177`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1179`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1189`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1191`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1178`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1180`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1190`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1192`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1225`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1120`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1999`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2000`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1395`

```
ight: 0;
	border-style: solid;
	border-width: 0 9px 9px 9px;
	border-color: transparent transparent #848a90 transparent;
	line-height: 0;
	_border-color: #000000 #000000 #848a90 #000000;
	_filter: pro
```

### ℹ️ Hardcoded color "#0000ff" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1495`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1496`

```
-decoration: underline;
		font-size: 1em;
		color: blue !important;
	}

	span.Hyperlink
	{
		color: #0000FF;
		text-decoration: underline;
	}

	a > span.SCDcUsermanuals,
	span.SCDcUsermanuals > a
	{
```

### ℹ️ Hardcoded color "#a9a9a9" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:1920`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:1921`

```
deIndent > p.Code
	{
		line-height: 1.1em;
		margin: 0;
		padding: 0.2em;
	}

	p.Footer
	{
		color: #a9a9a9;
		white-space: normal;
		font-size: 1em;
	}

	/*	p.FrontMatter
	{
		margin-left: 0;
	}
	*/
```

### ℹ️ Hardcoded color "#7f7f7f" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (12):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2279`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2287`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2298`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2684`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2691`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2699`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2280`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2288`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2299`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2687`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2694`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2702`

```
boto Mono', 'Lucida Console';
		margin-left: 0;
		font-size: 0.8em;
	}

	.RunningHeader
	{
		color: #7F7F7F;
		margin-left: 0;
		font-family: Arial;
		font-size: 8pt;
	}

	.RunningHeaderRight
	{
		col
```

### ℹ️ Hardcoded color "#000" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (12):**

- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2839`
- `ui/src/assets/help/Content/Resources/Stylesheets/SimCorpSn.css:2846`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2842`
- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2849`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:154`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:288`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1383`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1394`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:461`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:503`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:461`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:503`

```
e td.text p
{
	font-weight: normal !important;
	font-size: var(--FontTableBody) !important;
	color: #000 !important;
}

table td.text
{
	font-weight: normal !important;
	font-size: var(--FontTableBody
```

### ℹ️ Hardcoded color "#195d97" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (10):**

- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:9`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:463`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:659`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:463`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:659`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:580`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:591`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:606`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2035`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2054`

```
ttp://www.madcapsoftware.com/Schemas/MadCap.xsd);

.micro-response-1513626055 :root
{
	--LinkColor: #195d97;
	--HoverBackColor: #f1f1f1;
	--LinkVisited: #884488;
	--h1Color: #0a395c;
	--FontSize: 16px
```

### ℹ️ Hardcoded color "#eff6fc" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

- `ui/src/assets/help/MicroContent/Stylesheets/micro-response-1513626055.css:2830`

```
/*SRNA for highlighting the table rows*/

.micro-response-1513626055 table tr:hover
{
	background: #eff6fc;
}

.micro-response-1513626055 table td
{
	vertical-align: text-top;
}

.micro-response-1513
```

### ℹ️ Hardcoded color "#215" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

- `ui/src/assets/help/Resources/Scripts/MadCapAll.js:3455`

```
r = $("<button tabindex='3' class='CloseTopicPopupButton CloseTopicInner' aria-label='" + f + "'>&#215;<\/button>");
    u.on('focus', function () {
      r.focus();
    });
    r.on('click', functi
```

### ℹ️ Hardcoded color "#ececec" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (382):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:23`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:24`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:25`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:26`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:27`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:28`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:29`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:30`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:52`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:53`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:54`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:55`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:56`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:57`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:58`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:59`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:66`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:67`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:68`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:69`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:70`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:71`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:72`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:73`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:80`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:81`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:82`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:83`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:84`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:85`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:86`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:87`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:94`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:95`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:96`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:97`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:98`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:99`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:100`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:101`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:108`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:109`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:110`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:111`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:112`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:113`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:114`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:115`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:122`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:123`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:124`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:125`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:126`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:127`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:128`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:129`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:136`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:137`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:138`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:139`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:140`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:141`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:142`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:143`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:150`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:151`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:152`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:153`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:154`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:155`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:156`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:157`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:164`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:165`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:166`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:167`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:168`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:169`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:170`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:171`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:178`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:179`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:180`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:181`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:182`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:183`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:184`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:185`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:34`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:35`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:36`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:37`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:38`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:39`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:40`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:41`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:58`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:59`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:60`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:61`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:62`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:63`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:64`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:65`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:72`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:73`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:74`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:75`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:76`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:77`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:78`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:79`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:86`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:87`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:88`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:89`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:90`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:91`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:92`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:93`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:100`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:101`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:102`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:103`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:104`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:105`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:106`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:107`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:114`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:115`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:116`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:117`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:118`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:119`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:120`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:121`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:128`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:129`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:130`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:131`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:132`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:133`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:134`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:135`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:142`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:143`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:144`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:145`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:146`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:147`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:148`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:149`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:156`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:157`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:158`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:159`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:160`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:161`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:162`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:163`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:170`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:171`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:172`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:173`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:174`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:175`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:176`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:177`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:184`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:185`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:186`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:187`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:188`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:189`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:190`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:191`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:198`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:199`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:200`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:201`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:202`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:203`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:204`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:205`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:935`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:936`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:937`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:938`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:939`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:940`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:941`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:942`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:970`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:971`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:972`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:973`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:974`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:975`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:976`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:977`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1013`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1014`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1015`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1016`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1017`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1018`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1019`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1020`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1027`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1028`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1029`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1030`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1031`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1032`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1033`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1034`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1062`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1063`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1064`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1065`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1066`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1067`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1068`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1069`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1097`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1098`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1099`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1100`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1101`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1102`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1103`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1104`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1132`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1133`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1134`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1135`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1136`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1137`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1138`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1139`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1167`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1168`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1169`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1170`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1171`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1172`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1173`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1174`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1202`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1203`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1204`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1205`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1206`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1207`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1208`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1209`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1237`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1238`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1239`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1240`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1241`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1242`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1243`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1244`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1272`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1273`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1274`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1275`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1276`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1277`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1278`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1279`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1307`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1308`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1309`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1310`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1311`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1312`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1313`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1314`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:36`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:37`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:38`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:39`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:40`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:41`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:42`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:43`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:65`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:66`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:67`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:68`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:69`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:70`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:71`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:72`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:79`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:80`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:81`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:82`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:83`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:84`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:85`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:86`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:93`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:94`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:95`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:96`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:97`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:98`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:99`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:100`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:107`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:108`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:109`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:110`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:111`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:112`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:113`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:114`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:121`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:122`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:123`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:124`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:125`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:126`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:127`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:128`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:135`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:136`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:137`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:138`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:139`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:140`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:141`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:142`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:149`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:150`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:151`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:152`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:153`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:154`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:155`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:156`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:163`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:164`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:165`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:166`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:167`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:168`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:169`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:170`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:177`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:178`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:179`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:180`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:181`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:182`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:183`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:184`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:191`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:192`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:193`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:194`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:195`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:196`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:197`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:198`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:585`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:585`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:872`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:877`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:882`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:780`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:785`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:790`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1598`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1603`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1608`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:975`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:980`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:985`

```
tons.mc-component
	{
		
	}

	.mc-component .button
	{
		background-repeat: no-repeat;
		background: #ececec;
		background: -moz-linear-gradient(top, #ffffff 0%, #ececec 100%);
		background: -webkit-gr
```

### ℹ️ Hardcoded color "#e5eff7" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (12):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:208`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:218`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:235`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Print.css:245`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1384`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1395`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:221`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:231`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:462`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:504`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:462`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:504`

```
mc-component .toolbar-button-drop-down.select-language-drop-down ul li:hover
	{
		background-color: #E5EFF7;
	}

	.mc-component .toolbar-button-drop-down.select-skin-drop-down
	{
		background-color: #
```

### ℹ️ Hardcoded color "#e1e1e1" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (13):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Mobile.css:223`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:546`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:923`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:924`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:925`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:926`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1400`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1401`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Tablet.css:236`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:557`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:570`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:557`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:570`

```
i:hover
	{
		background-color: #E5EFF7;
	}

	.mc-component .button-separator
	{
		background-color: #e1e1e1;
	}
}
```

### ℹ️ Hardcoded color "#dadada" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (5):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:16`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:384`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:397`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:763`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:778`

```
]
{
	-webkit-appearance: none;
}

.search,
.search-bar
{
	width: 100%;
	position: relative;
	color: #DADADA;
	margin: 0 auto;
}

.search-bar .search-field
{
	text-align: left;
	width: 100%;
	height: 2
```

### ℹ️ Hardcoded color "#5f5f5f" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:34`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:54`

```
ing: border-box;
	border: none;
	border-radius: 25px;
	font: inherit;
	background: #FFFFFF;
	color: #5F5F5F;
	position: relative;
}

.search-bar .search-field::-webkit-search-cancel-button
{
	display:
```

### ℹ️ Hardcoded color "#888888" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:97`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:463`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:490`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1613`

```
right: 0;
	top: 2em;
	line-height: normal;
	text-align: left;
	overflow: auto;
	z-index: 1;
	color: #888888;
	background-color: #ffffff;
	white-space: nowrap;
}

.search-filter-content ul
{
	list-styl
```

### ℹ️ Hardcoded color "#bed230" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (3):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:137`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:121`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:219`

```
tom-right-radius: 25px;
	border-top-left-radius: 0px;
	border-bottom-left-radius: 0px;
	background: #bed230 url('../Images/SearchIcon.png') no-repeat center center;
	cursor: pointer;
	box-sizing: bord
```

### 🟡 Hardcoded color "#cccccc" should use design token "--color-gray-35"
> 💡 **Suggestion:** Replace "#cccccc" with var(--color-gray-35)

**Affected files (24):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:218`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:219`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:220`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:401`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:402`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:403`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:784`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:785`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:786`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:832`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:833`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:834`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:873`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:874`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:875`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:707`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:708`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:709`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:801`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:802`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:803`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:850`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:851`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:852`

```
#resultList .glossary
{
	padding: 15px;
	margin-bottom: 25px;
	-webkit-box-shadow: 0px 1px 4px 0px #cccccc;
	-moz-box-shadow: 0px 1px 4px 0px #cccccc;
	box-shadow: 0px 1px 4px 0px #cccccc;
	line-heig
```

### ℹ️ Hardcoded color "#666" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (5):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:276`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:282`
- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:81`
- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:92`
- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:206`

```
est
{
	display: block;
}

.search-result-highlight
{
	font-weight: bold;
}

.activityInfo
{
	color: #666;
}

.activityInfo a:link,
.activityInfo a:visited
{
	color: #666;
}

a.activityText:link,
a.act
```

### ℹ️ Hardcoded color "#999" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:295`

```
ivityText:visited
{
	color: #000;
}

.activityTime
{
	font-style: italic;
	font-size: 11px;
	color: #999;
	margin-left: 3px;
}

#pagination
{
	height: 2.5em;
	line-height: 2.5em;
}

#pagination a
{
	m
```

### ℹ️ Hardcoded color "#fafafc" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (5):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:309`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1902`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1903`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1904`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1905`

```
5em;
	line-height: 2.5em;
}

#pagination a
{
	min-width: 34px;
	cursor: pointer;
	border: solid 1px #fafafc;
	color: #0185D1;
	font-size: 1em;
	margin: 20px 5px;
	padding: 2px 8px;
	text-decoration: n
```

### ℹ️ Hardcoded color "#0185d1" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (3):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:310`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1906`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1942`

```
: 2.5em;
}

#pagination a
{
	min-width: 34px;
	cursor: pointer;
	border: solid 1px #fafafc;
	color: #0185D1;
	font-size: 1em;
	margin: 20px 5px;
	padding: 2px 8px;
	text-decoration: none;
}

#paginati
```

### ℹ️ Hardcoded color "#e2e2e6" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:320`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:325`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1921`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1927`

```
8px;
	text-decoration: none;
}

#pagination a#selected
{
	font-weight: bold;
	border-top: solid 1px #e2e2e6;
}

#pagination a:hover
{
	border-top: solid 1px #e2e2e6;
}

#search-results
{
	padding-top:
```

### ℹ️ Hardcoded color "#3d3d3d" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:416`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:722`

```
left: auto;
}

div.central-dropdown-content > a
{
	display: block;
	text-decoration: none;
	color: #3d3d3d;
	font-size: 14px;
}

div.central-dropdown-content > a:hover
{
	text-decoration: underline;
```

### ℹ️ Hardcoded color "#6c6c6c" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (5):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:458`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:470`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1003`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:625`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:625`

```
middle;
	margin-left: 5px;
	margin-right: 5px;
}

.central-account-text
{
	font-size: 14px;
	color: #6C6C6C;
	text-decoration: none;
}

.central-account-text:after
{
	content: "";
	border: solid 3px t
```

### ℹ️ Hardcoded color "#a7a7a7" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:481`

```
: 10px;
	margin-left: 10px;
	margin-bottom: 0px;
	margin-top: 0px;
	width: auto;
	background-color: #A7A7A7;
	border: 0px;
	height: 1px;
}

.central-logout-link
{
	cursor: pointer;
}

.central-display
```

### ℹ️ Hardcoded color "#076685" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (3):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:501`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:619`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:638`

```
!important;
}

.results-title
{
	font-size: 24px;
	font-weight: bold;
	margin-bottom: 1em;
	color: #076685;
}

.results-status
{
	display: block;
	font-size: 14px;
	font-weight: bold;
}

.results-sta
```

### ℹ️ Hardcoded color "#fa4d55" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:514`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:515`

```
font-size: 14px;
	font-weight: bold;
}

.results-status > div.failed
{
	width: max-content;
	color: #fa4d55;
	border: solid 1px #fa4d55;
	padding-top: 1em;
	padding-bottom: 1em;
	padding-right: 1em;
```

### ℹ️ Hardcoded color "#4dba6e" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (3):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:526`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:527`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:714`

```
ding-left: 1em;
	margin-bottom: 1em;
}

.results-status > div.passed
{
	width: max-content;
	color: #4dba6e;
	border: solid 1px #4dba6e;
	padding-top: 1em;
	padding-bottom: 1em;
	padding-right: 1em;
```

### ℹ️ Hardcoded color "#45494c" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (3):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:541`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:550`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:696`

```
lts-score
{
	font-size: 21px;
	font-weight: bold;
	margin-bottom: 1em;
	width: max-content;
	color: #45494C;
}

.results-question-wrapper
{
	border-bottom: solid 3px #e1e1e1;
	padding-top: 2em;
	margi
```

### ℹ️ Hardcoded color "#ededed" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (3):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:625`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2021`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2022`

```
text-align: left;
	color: #076685;
}

.elearning-progress-bar
{
	box-sizing: initial;
	border: 1px #ededed solid;
	border-radius: 0px;
	width: 200px;
	margin-left: 3em;
	margin-right: 3em;
	height: 5
```

### ℹ️ Hardcoded color "#e0e1e2" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:631`

```
radius: 0px;
	width: 200px;
	margin-left: 3em;
	margin-right: 3em;
	height: 5px;
	background-color: #e0e1e2;
	display: inline-block;
	overflow: hidden;
}

.elearning-progress-bar-inner
{
	background-c
```

### ℹ️ Hardcoded color "#ff0000" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:667`
- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:669`

```
{
	color: #ffffff;
	padding: 0.5em;
	margin-bottom: 1em;
}

.elearning-incomplete-warning
{
	color: #ff0000;
	background-color: transparent;
	border: solid 1px #ff0000;
	font-size: 14px;
	font-weight:
```

### ℹ️ Hardcoded color "#404040" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:702`

```
ning a
{
	color: #45494C;
	font-weight: normal;
}

.elearning-maxed-attempts-warning
{
	background: #404040;
	font-size: 14px;
}

.resultsQuestionFeedback
{
	font-size: 14px;
	margin-bottom: 10px;
}
```

### ℹ️ Hardcoded color "#707070" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (32):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Components/Styles.css:1364`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:990`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:991`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:990`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:991`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:205`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:210`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:215`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:220`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:225`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:230`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:804`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:809`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:814`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:819`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:824`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:1000`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:915`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1706`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1707`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:890`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:895`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:900`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:905`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:910`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:915`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:920`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:925`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:930`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:935`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:940`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1105`

```
at center center;
	background-size: 16px 16px;
}

.mc-component .toolbar-button-drop-down
{
	color: #707070;
	border-left: solid 4px transparent;
	border-right: solid 4px transparent;
	border-top: sol
```

### ℹ️ Hardcoded color "#fff" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (28):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:64`
- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:212`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:435`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:477`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:574`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:575`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:576`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:586`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:588`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:626`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:898`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:1004`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:435`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:477`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:574`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:575`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:576`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:586`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:588`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:626`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:898`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:1004`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:103`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:169`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:221`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:103`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:169`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:221`

```
round-image: url(Images/MCSlider_loader.gif);
    background-repeat:no-repeat;
    background-color:#fff;
    background-position: center center;
	height: 100%;
	width: 100%;
	position: absolute;
	top
```

### ℹ️ Hardcoded color "#ccc" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (5):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:229`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:834`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:856`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:834`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:856`

```
ter;
	margin-top: -30px;
}

.mc-thumbnail a img {
	margin: 0 3px;
	padding: 3px;
	border: solid 1px #ccc;
	width: 50px;
    cursor: pointer;
}

.mc-thumbnail a:hover img,
.mc-thumbnail a.active img {
```

### ℹ️ Hardcoded color "#5280dd" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

- `ui/src/assets/help/Skins/Default/Stylesheets/Slideshow.css:236`

```
cursor: pointer;
}

.mc-thumbnail a:hover img,
.mc-thumbnail a.active img {
	border: solid 1px #5280DD;
}
```

### ℹ️ Hardcoded color "#ebebeb" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (3):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:186`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:186`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1773`

```
.MCTextPopupHotSpot
{
	
}

.MCTextPopup_Closed.MCTextPopupHotSpot
{
	
}

.MCTextPopupBody
{
	color: #EBEBEB;
	font-weight: normal;
	line-height: 1.5em;
	background-color: #000000;
	width: 200px;
	padd
```

### ℹ️ Hardcoded color "#8b8b8b" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (16):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:192`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:193`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:439`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:440`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:441`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:481`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:482`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:483`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:192`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:193`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:439`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:440`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:441`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:481`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:482`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:483`

```
em;
	background-color: #000000;
	width: 200px;
	padding: 11px 15px;
	-webkit-box-shadow: 0 4px 10px #8B8B8B;
	-moz-box-shadow: 0 4px 10px #8B8B8B;
	box-shadow: 0px 2px 8px 0px rgba(0,0,0,.4);
	border:
```

### ℹ️ Hardcoded color "#dcdcdc" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:223`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:223`

```
: none;
}

.MCTextPopupArrow
{
	content: "";
	border: solid 13px transparent;
	border-bottom-color: #DCDCDC;
	border-bottom-width: 13px;
	border-top: none;
	position: absolute;
	top: 0;
	left: 50%;
	m
```

### ℹ️ Hardcoded color "#333333" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (18):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:281`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:282`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:283`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:281`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:282`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:283`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:74`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:75`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:76`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:96`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:97`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:98`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:74`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:75`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:76`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:96`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:97`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:98`

```
0px;
	bottom: 100px;
	-moz-border-radius: 5px;
	border-radius: 5px;
	-webkit-box-shadow: 0 4px 10px #333333;
	-moz-box-shadow: 0 4px 10px #333333;
	box-shadow: 0 4px 10px #333333;
	filter: alpha( opac
```

### ℹ️ Hardcoded color "#999999" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:413`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:413`

```
float: right;
	width: 20px;
	height: 18px;
	padding-top: 2px;
	margin-top: -2px;
	background-color: #999999;
	-moz-border-radius: 3px;
	-webkit-border-radius: 3px;
	border-radius: 3px;
}

.MCDialogBod
```

### ℹ️ Hardcoded color "#555555" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:421`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:421`

```
oz-border-radius: 3px;
	-webkit-border-radius: 3px;
	border-radius: 3px;
}

.MCDialogBody
{
	color: #555555;
	padding: 10px;
	background-color: #FFFFFF;
	-moz-border-radius: 4px;
	-webkit-border-radiu
```

### ℹ️ Hardcoded color "#749ab6" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:761`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:791`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:761`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:791`

```
-comments-wrapper.hidden
{
	display: none;
}

.feedback-comments-wrapper .comments-header
{
	color: #749AB6;
	font-size: 2em;
	font-weight: bold;
	margin: 17px 0;
}

.comments
{
	
}

.comments .commen
```

### ℹ️ Hardcoded color "#888" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (16):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:806`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:815`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:806`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:815`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:173`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:174`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:175`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:202`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:203`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:204`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:173`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:174`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:175`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:202`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:203`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:204`

```
eedback-anonymous-enabled .comments .username
{
	display: inline;
}

.comments .timestamp
{
	color: #888;
	font-family: Georgia;
	font-size: 11px;
	font-weight: normal;
	font-style: italic;
}

.commen
```

### ℹ️ Hardcoded color "#f00" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (8):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:864`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:864`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:210`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:281`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:282`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:210`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:281`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:282`

```
border-radius: 4px;
	border-radius: 4px;
}

.comment-form-wrapper .field-error
{
	border: solid 1px #F00;
	background-color: #FEE7E7;
}

.comment-form-wrapper .comment-submit
{
	
}

/**/

.mc-template
```

### ℹ️ Hardcoded color "#fee7e7" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (6):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:865`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:865`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:211`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:283`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:211`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:283`

```
er-radius: 4px;
}

.comment-form-wrapper .field-error
{
	border: solid 1px #F00;
	background-color: #FEE7E7;
}

.comment-form-wrapper .comment-submit
{
	
}

/**/

.mc-template
{
	display: none;
}

#mc
```

### ℹ️ Hardcoded color "#d3d3d3" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.css:1027`
- `ui/src/assets/help/Skins/Default/Stylesheets/TextEffects.micro-content.css:1027`

```
ont-size: 22px;
}

button.CloseTopicPopupButton:hover,
button.CloseTopicPopupButton:focus
{
	color: #D3D3D3;
}

.CloseTopicPopupButtonContainer
{
	position: absolute;
	width: 100%;
}

button.mc-dropdo
```

### ℹ️ Hardcoded color "#2b2b2b" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (6):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:109`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:198`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:226`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:109`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:198`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:226`

```
ont-weight: bold;
	height: 36px;
	line-height: 36px;
	padding-left: 50px;
	border-bottom: solid 1px #2B2B2B;
	background: #5A5A5A url("Images/login-dialog-icon.png") no-repeat 18px center;
	/* Old bro
```

### ℹ️ Hardcoded color "#5a5a5a" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (16):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:110`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:112`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:114`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:116`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:118`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:120`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:122`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:136`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:110`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:112`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:114`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:116`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:118`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:120`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:122`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:136`

```
ght: 36px;
	line-height: 36px;
	padding-left: 50px;
	border-bottom: solid 1px #2B2B2B;
	background: #5A5A5A url("Images/login-dialog-icon.png") no-repeat 18px center;
	/* Old browsers */
	background:
```

### ℹ️ Hardcoded color "#cecece" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:147`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:147`

```
order-radius: 0 0 3px 3px;
	padding: 17px;
}

.login-dialog-content .profile-item-wrapper
{
	color: #CECECE;
	margin-bottom: 10px;
	height: 32px;
	line-height: 32px;
}

.login-dialog-content .profile-
```

### ℹ️ Hardcoded color "#191919" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:168`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:168`

```
alog-content .profile-item-wrapper input[type=text]
{
	margin: 0;
	padding: 5px;
	border: solid 1px #191919;
	background: #FFF;
	-webkit-border-radius: 3px;
	-moz-border-radius: 3px;
	border-radius: 3
```

### 🟡 Hardcoded color "#4a4a4a" should use design token "--color-gray-75"
> 💡 **Suggestion:** Replace "#4a4a4a" with var(--color-gray-75)

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:195`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:195`

```
fications-wrapper .email-notifications-group
{
	margin-right: 0;
	padding: 12px;
	background-color: #4A4A4A;
	background-repeat: no-repeat;
	background-position: center center;
	border: solid 1px #2B2
```

### 🟡 Hardcoded color "#595959" should use design token "--color-gray-65"
> 💡 **Suggestion:** Replace "#595959" with var(--color-gray-65)

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:234`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:234`

```
A4A 100%);
	/* FF3.6+ */
	background: -webkit-gradient(linear, left top, left bottom, color-stop(0%,#595959), color-stop(100%,#4A4A4A));
	/* Chrome,Safari4+ */
	background: -webkit-linear-gradient(top
```

### ℹ️ Hardcoded color "#0f0" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:268`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:273`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:268`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:273`

```
margin: 0;
	padding: 0;
	border: 0;
}

.login-dialog .status-message-box
{
	display: none;
	color: #0F0;
	text-align: center;
	margin-top: 16px;
	padding: 12px;
	background-color: #DCFEDC;
	border: s
```

### ℹ️ Hardcoded color "#dcfedc" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:272`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:272`

```
lay: none;
	color: #0F0;
	text-align: center;
	margin-top: 16px;
	padding: 12px;
	background-color: #DCFEDC;
	border: solid 1px #0F0;
	-webkit-border-radius: 3px;
	-moz-border-radius: 3px;
	border-rad
```

### ℹ️ Hardcoded color "#7d858a" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.css:313`
- `ui/src/assets/help/Skins/Default/Stylesheets/Topic.micro-content.css:313`

```
-container-sidenav
{
	bottom: 20px;
	right: 20px;
}

#mc-backlink
{
	text-decoration: none;
	color: #7d858a;
	font-size: 15px;
	font-family: Arial;
	font-weight: normal;
}

#mc-backlink > sup
{
	font-
```

### ℹ️ Hardcoded color "#d5d8da" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (4):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:290`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:790`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:791`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:301`

```
ctive
	{
		
	}

	#resultList h3.title a:active
	{
		
	}

	.central-separator
	{
		background-color: #D5D8DA;
	}

	.featured-snippets-container
	{
		
	}

	.off-canvas-wrapper-inner nav.title-bar .outer
```

### ℹ️ Hardcoded color "#f6f6f6" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (12):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:774`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:779`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:784`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:789`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:794`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:799`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:163`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:857`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:863`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:869`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:875`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:880`

```
anvas ul ul
	{
		background-color: transparent;
	}

	ul.off-canvas-list li a
	{
		background-color: #f6f6f6;
	}

	ul.off-canvas-list ul > li > a
	{
		background-color: #f6f6f6;
	}

	ul.off-canvas-list
```

### ℹ️ Hardcoded color "#f3f3f3" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (32):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:975`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:976`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:977`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:978`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:979`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:980`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:981`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Mobile.css:982`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:886`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:887`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:888`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:889`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:890`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:891`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:892`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:893`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:414`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:415`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:416`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:417`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:418`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:419`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:420`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:421`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1080`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1081`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1082`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1083`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1084`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1085`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1086`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:1087`

```
.nav-search-wrapper
	{
		
	}

	.nav-search
	{
		
	}

	.search-bar .search-field
	{
		background: #F3F3F3;
		background: -moz-linear-gradient(top, #f3f3f3 0%, #f3f3f3 100%);
		background: -webkit-gr
```

### ℹ️ Hardcoded color "#f7f8fc" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (20):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:216`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:221`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:226`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:231`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:236`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1196`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1201`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1206`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1211`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1216`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:574`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2062`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2067`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2072`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2077`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2089`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2094`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2099`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2104`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2109`

```
ver
	{
		
	}

	#resultList h3.title a:hover
	{
		
	}

	ul.sidenav li a:hover
	{
		background-color: #F7F8FC;
	}

	ul.sidenav ul > li > a:hover
	{
		background-color: #F7F8FC;
	}

	ul.sidenav ul ul > l
```

### ℹ️ Hardcoded color "#686868" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (9):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1248`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1254`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1260`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1266`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:134`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:159`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:178`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2133`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2143`

```
}

	ul.navigation a
	{
		
	}

	ul.navigation ul
	{
		background-repeat: repeat;
		background-color: #686868;
	}

	ul.navigation ul ul
	{
		background-repeat: repeat;
		background-color: #686868;
	}
```

### ℹ️ Hardcoded color "#4b4b4b" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (8):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1293`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1299`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1305`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Print.css:1311`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:265`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2188`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2203`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2218`

```
nded > a
	{
		
	}

	ul.navigation ul > li:hover
	{
		background-repeat: repeat;
		background-color: #4b4b4b;
	}

	ul.navigation ul ul > li:hover
	{
		background-repeat: repeat;
		background-color: #4b
```

### ℹ️ Hardcoded color "#292928" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:360`

```
ty Styles */

#navigation.topbar > .row
{
	height: 100%;
}

#navigation.topbar
{
	background-color: #292928;
	padding-top: 10px;
	padding-bottom: 10px;
}

/* Search */

.nav-search-wrapper
{
	flex: 1
```

### ℹ️ Hardcoded color "#d6d6d6" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (5):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:403`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:405`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:448`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1697`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1699`

```
0;
	position: relative;
	height: 2em;
	border-left: solid 0px transparent;
	border-right: ridge 1px #d6d6d6;
	border-top: solid 0px transparent;
	border-bottom: solid 2px #d6d6d6;
	border-top-left-rad
```

### ℹ️ Hardcoded color "#1c33d0" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:573`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2087`

```
: 1em;
	padding-left: 1em;
	padding-right: 1em;
	overflow: auto;
}

ul.sidenav li a:hover
{
	color: #1C33D0;
	background-color: #F7F8FC;
}

ul.sidenav ul > li > a
{
	border-bottom: none 0px #303335;
```

### ℹ️ Hardcoded color "#303335" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:579`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2030`

```
{
	color: #1C33D0;
	background-color: #F7F8FC;
}

ul.sidenav ul > li > a
{
	border-bottom: none 0px #303335;
	color: #195d97;
	font-size: 100%;
	margin-left: 1em;
	margin-top: 0px;
	padding-top: 0.3em
```

### ℹ️ Hardcoded color "#606060" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (5):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:955`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1106`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1260`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1414`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1813`

```
ne;
	width: 20px;
	height: 20px;
}

.knowledge-panel-container .micro-content-phrase span
{
	color: #606060;
	font-size: 1.3em;
	font-weight: bold;
	text-decoration: none;
}

.knowledge-panel-containe
```

### ℹ️ Hardcoded color "#2200c1" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (9):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:983`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1141`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1295`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1449`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1852`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1954`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1960`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1971`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2011`

```
micro-response
{
	max-height: none;
}

.knowledge-panel-container .micro-response-title a
{
	color: #2200c1;
	text-decoration: underline;
}

.knowledge-panel-container .micro-response-title
{
	margin-
```

### ℹ️ Hardcoded color "#0e774a" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (6):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1015`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1173`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1327`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1482`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1884`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1977`

```
.micro-response-title a:active
{
	
}

.knowledge-panel-container .micro-response-url cite
{
	color: #0e774a;
	font-size: 0.9em;
	font-style: normal;
}

.knowledge-panel-container .micro-response-url
{
```

### ℹ️ Hardcoded color "#808080" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (5):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1533`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1534`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1535`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1536`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2114`

```
ng-left: 0px;
	padding-right: 0px;
	padding-top: 0px;
	padding-bottom: 0px;
	border-left: solid 1px #808080;
	border-right: solid 1px #808080;
	border-top: solid 1px #808080;
	border-bottom: solid 1px
```

### ℹ️ Hardcoded color "#393f45" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:1764`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/Styles.css:2005`

```
ssary .term a:hover
{
	
}

#resultList .glossary .term a:active
{
	
}

h1#results-heading
{
	color: #393f45;
	font-family: Arial;
	font-size: 1.5em;
	font-weight: bold;
	font-style: normal;
}

#result
```

### ℹ️ Hardcoded color "#292929" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:80`

```
pper,
	ul.navigation
	{
		display: none;
	}

	.responsive-header
	{
		display: block;
		background: #292929;
		height: 60px;
	}

	.title-bar-layout a.logo
	{
		top: 0;
		margin: 0;
		width: 176px;
		h
```

### 🟡 Hardcoded color "#262626" should use design token "--color-gray-90"
> 💡 **Suggestion:** Replace "#262626" with var(--color-gray-90)

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:160`

```
margin-left: 0.5em;
	}

	ul.off-canvas-list li a
	{
		font-size: 1em;
		border-bottom: solid 1px #262626;
		line-height: inherit;
		color: #000000;
		background-color: #f6f6f6;
	}

	ul.off-canvas-a
```

### ℹ️ Hardcoded color "#a1a8ac" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

- `ui/src/assets/help/Skins/Fluid/Stylesheets/Tablet.css:885`

```
ul.off-canvas-list li.is-accordion-submenu-parent > a span.submenu-toggle
	{
		border-top-color: #a1a8ac;
	}

	ul.off-canvas-list li a:hover
	{
		background-color: #707070;
	}

	ul.off-canvas-list
```

### ℹ️ Hardcoded color "#fefefe" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (3):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:120`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:151`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:242`

```
li > a svg {
      display: block;
      margin: 0 auto 0.25rem; }
  .menu .active > a {
    color: #fefefe;
    background: #bed230; }

.menu-text {
  font-weight: bold;
  color: inherit;
  line-heig
```

### ℹ️ Hardcoded color "#0a0a0a" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (3):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:241`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:278`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:281`

```
scaleY(-1);
    -ms-transform: scaleY(-1);
    transform: scaleY(-1); }

.title-bar {
  background: #0a0a0a;
  color: #fefefe;
  padding: 0.5rem; }
  .title-bar::before, .title-bar::after {
    conten
```

### ℹ️ Hardcoded color "#8a8a8a" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

**Affected files (2):**

- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:283`
- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:284`

```
box-shadow: 0 7px 0 #0a0a0a, 0 14px 0 #0a0a0a; }
  .menu-icon.dark:hover::after {
    background: #8a8a8a;
    box-shadow: 0 7px 0 #8a8a8a, 0 14px 0 #8a8a8a; }

html,
body {
  height: 100%; }

.off-
```

### ℹ️ Hardcoded color "#e6e6e6" found — verify it exists in the design system
> 💡 **Suggestion:** Use a design token or CSS variable instead of a hardcoded color

- `ui/src/assets/help/Skins/Fluid/Stylesheets/foundation.6.2.3.css:355`

```
s ease;
  -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
  background: #e6e6e6; }
  [data-whatinput='mouse'] .off-canvas {
    outline: 0; }
  .off-canvas.is-open {
    -m
```
