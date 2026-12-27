# Uplands brand kit

Shared branding for web apps at **The International School of Penang (Uplands)**: colours, typography, components and the school crest, in one place, so every site looks and feels the same.

> **Uplands** · *Respect for Self. Respect for Others.*

Current version: **1.4.0** (see [Changes](#changes)).

---

## Use it in a site

Add one line inside `<head>`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/uplandsschool/uplands-brand@1/brand.css?v=1.4.0">
```

Keep `@1` so small fixes arrive automatically. The `?v=` number makes browsers fetch a fresh copy instead of an old saved one. **When your app starts using classes or colours from a newer kit version, change the `?v=` number in your link to that version.**

The repo lives in the [uplandsschool](https://github.com/uplandsschool) GitHub organisation.

Then add `class="ul-app"` to the `<body>` (or the page's outer element) and use the `ul-` classes below.

The crest:

```html
<img src="https://cdn.jsdelivr.net/gh/uplandsschool/uplands-brand@1/logo/uplands-crest-128.png" alt="Uplands School crest">
```

### Which version to link

| Link ends with | What you get | Use for |
|---|---|---|
| `@1/brand.css?v=1.4.0` | The latest **1.x** release, picked up automatically | Most sites |
| `@1.4.0/brand.css` | Exactly version 1.4.0, never changes | Sites that must never change by surprise |

A **2.0.0** release is only used by sites that switch their link to `@2`, so breaking changes never reach a site unannounced.

---

## Colours

Use the variable (`var(--ul-green)`), never the hex code.

| Token | Value | Use |
|---|---|---|
| `--ul-green` | `#2E7D4F` | Primary: buttons, links, active states |
| `--ul-green-dark` | `#1F5A38` | Hover and pressed |
| `--ul-green-bright` | `#3E9B6B` | Gradient end, status dot |
| `--ul-crest-green` | `#2E5A46` | The crest's own green |
| `--ul-mist` | `#E6F2EB` | Selected rows, badges |
| `--ul-tint` | `#EEF3F0` | Table headers, segmented controls |
| `--ul-page` | `#F5F7F6` | Page background |
| `--ul-surface` | `#FFFFFF` | Cards, sidebar, top bar |
| `--ul-hover` | `#FAFCFB` | Row hover and alternate rows *(1.1)* |
| `--ul-ink` | `#2B3430` | Headings and body text |
| `--ul-text` | `#4E5954` | Secondary text, menu items |
| `--ul-muted` | `#6B7570` | Labels and captions |
| `--ul-faint` | `#9AA3A0` | Past or disabled items only, never essential text *(1.1)* |
| `--ul-border` | `#E3E8E5` | Borders |
| `--ul-divider` | `#EEF1EF` | Hairlines |
| `--ul-warning` | `#E8A33A` | Warnings, heavy load |
| `--ul-danger` | `#C0392B` | Errors, very heavy load |

### Status colours *(1.1)*

For messages, highlighted boxes and badges. Each state has a pale background, a border and a text colour; the text meets 4.5:1 on its background and on white.

| State | Background | Border | Text |
|---|---|---|---|
| Success | `--ul-success-tint` `#EEF9F2` | `--ul-success-border` `#BFE5CF` | `--ul-success-text` `#2F5D45` |
| Warning | `--ul-warning-tint` `#FDF1DC` | `--ul-warning-border` `#F2D49B` | `--ul-warning-text` `#8A5300` |
| Error / danger | `--ul-danger-tint` `#FBE3E3` | `--ul-danger-border` `#EDB4B4` | `--ul-danger-text` `#9E2A20` |

Always say the state in words ("Saved", "Heavy week", "Couldn't save"). Colour backs the words up; it never carries the meaning alone.

**Load scale** (for workload views): `--ul-load-0` none, `--ul-load-1` light, `--ul-load-2` normal, `--ul-load-heavy` amber, `--ul-load-very-heavy` red. Heavy weeks also get a small white dot, so they never rely on colour alone.

## Typography

- **Source Serif 4** (`--ul-font-serif`): the "Uplands" wordmark, the motto, occasional headings.
- **Geist** (`--ul-font-sans`): everything else, including app names, labels, tables and buttons.
- brand.css loads both fonts. Don't add your own Google Fonts link.

## Components

| Class | What it is |
|---|---|
| `ul-shell`, `ul-sidebar`, `ul-main`, `ul-topbar`, `ul-content` | App layout: sidebar on the left, top bar, content area |
| `ul-brand`, `ul-brand__crest`, `ul-brand__name`, `ul-brand__subtitle` | Crest, "Uplands" and app name, with a hairline underneath |
| `ul-nav`, `ul-nav__item` (+ `is-active`) | Sidebar menu; the active item is a green gradient pill |
| `ul-btn`, `ul-btn--primary`, `ul-btn--outline` | Pill buttons |
| `ul-btn--danger` *(1.1)* | Red outline button for Remove / Delete |
| `ul-input`, `ul-select` | Pill-shaped form fields |
| `ul-textarea` *(1.1)* | Multi-line text box |
| `ul-field`, `ul-label`, `ul-hint`, `ul-field-error` *(1.1)* | A labelled field with hint and error text |
| `is-invalid` or `aria-invalid="true"` on a field *(1.1)* | Red border for a field with an error |
| `ul-segmented`, `ul-segmented__item` (+ `is-active`) | Pill toggle group, for example All / Year 10 / Year 11 |
| `ul-card`, `ul-card__header` | White rounded card |
| `ul-stat`, `ul-stat__label`, `ul-stat__value`, `ul-stat__note` | Summary number card |
| `ul-badge`, `ul-status` | Small green pill; "Synced" status with a dot |
| `ul-badge--neutral`, `--warning`, `--danger` *(1.1)* | Grey, amber and red badges |
| `ul-notice`, `ul-notice--success`, `--warning`, `--error` *(1.1)* | Message banner |
| `ul-empty` *(1.1)* | "Nothing here" / "Loading…" message inside a card |
| `ul-table` (+ `tr.is-selected`) | Data table |
| `ul-table--hover`, `--striped`, `--compact` *(1.1)* | Optional table extras |
| `ul-load`, `ul-load--1`, `--2`, `--heavy`, `--very-heavy` | Weekly load blocks |
| `ul-motto`, `ul-footer`, `ul-sidebar__footer` | Motto and footer lines |
| `is-need`, `is-blank` on a field *(1.2)* | Still to fill: amber if required, dashed grey if optional. Filled boxes stay white |
| `ul-legend`, `ul-legend__need`, `ul-legend__blank` *(1.2)* | Small key that explains the field colours |
| `ul-fold`, `ul-fold__head`, `ul-fold__note`, `ul-fold__summary` *(1.2)* | Card that folds to one line (on `<details>`) |
| `ul-explain` *(1.2)* | Grey "What happens" box: says what a button will do before it's clicked |
| `ul-step`, `ul-step--warning`, `ul-step--danger`, `ul-step__head`, `__num`, `__title`, `__when` *(1.2)* | Numbered job card with a coloured strip on the left |
| `ul-dialog`, `ul-dialog__header`, `__body`, `__check`, `__foot`, `ul-backdrop` *(1.2)* | Confirm box. Cancel is the default; risky actions need a tick or the email typed |
| `ul-pick`, `ul-pick__list`, `ul-pick__empty` *(1.2)* | Search-as-you-type picker |
| `ul-live` *(1.2)* | A live value from Google or a sheet inside normal text (green, not bold) |

Example sidebar header:

```html
<div class="ul-brand">
  <img class="ul-brand__crest" src="https://cdn.jsdelivr.net/gh/uplandsschool/uplands-brand@1/logo/uplands-crest-128.png" alt="Uplands School crest">
  <div class="ul-brand__text">
    <span class="ul-brand__name">Uplands</span>
    <span class="ul-brand__subtitle">Assessment Load Tracker</span>
  </div>
</div>
```

Example notice and form field *(1.1)*:

```html
<div class="ul-notice ul-notice--success" role="status"><strong>Saved.</strong> Changes apply when the page reloads.</div>

<div class="ul-field">
  <label class="ul-label" for="email">Email</label>
  <input class="ul-input" id="email" type="email" aria-describedby="email-hint">
  <span class="ul-hint" id="email-hint">Your @uplands.org address</span>
  <span class="ul-field-error"></span>   <!-- put the error text here; it hides itself when empty -->
</div>

<div class="ul-empty"><strong>No students match "Smith".</strong>Check the spelling, or search by ID.</div>
```

Use `role="alert"` on a notice only for errors the person must act on; use `role="status"` for everything else.

### App menu and behaviour script *(1.3)*

For apps with a side menu with groups: groups that fold, red counts, shrink to icons, a phone "Menu" button, a two-sided switch (e.g. Staff | Students), a Privacy switch and dashboard count cards. Add the script once at the end of `<body>`:

```html
<script src="https://cdn.jsdelivr.net/gh/uplandsschool/uplands-brand@1/ui.js?v=1.3.1"></script>
<script>UL.init({ app: 'myapp' }); UL.setActive('home'); UL.setCounts({ applied: 3 });</script>
```

| Class | What it is |
|---|---|
| `ul-side-top`, `ul-side-toggle`, `ul-nav-toggle`, `ul-icon-btn` | Sidebar top row: brand, shrink button (`data-ul-shrink`), phone Menu button (`data-ul-navopen`) |
| `ul-nav--soft` | Soft green band for the current page (instead of the solid gradient) |
| `ul-nav__ico`, `ul-nav__label`, `ul-nav__count` | Icon, label and red count inside a menu item (`data-ul-view`, count `data-ul-count`) |
| `ul-nav-sec`, `ul-nav-items` | Folding group header (`data-ul-fold="g"`) and its items (`data-ul-group="g"`) |
| `ul-ws`, `ul-ws--top`, `ul-ws__count` | Switch between sides of an app, e.g. Staff \| Students (`data-ul-wsbtn`); anything with `data-ul-ws="side"` shows only on that side. Put it in the top bar with `ul-ws--top` (any number of sides) |
| `ul-privacy-switch` | Privacy on/off (`data-ul-privacy`); blurs `.ul-pv` |
| `ul-dialog--wide`, `ul-steps-cols`, `ul-track`, `ul-tstep`, `ul-tag` | Help panel: numbered steps with the page they happen on |
| `ul-tiles`, `ul-tile` (`is-todo`, `is-zero`, `is-check`) | Dashboard count cards |
| `ul-shell--float`, `ul-topbar__title`, `ul-page-note` | Floating layout: rounded menu panel on the grey page, no white top bar, page title in the top bar, one-line page note |
| `ul-table--hover-tint` | Clearer row hover for long lists (1.1's `ul-table--hover` is very light) |
| `ul-sr-only` | Text for screen readers only |

`UL.init()` adds the class `ul-ui` to `<body>`. The 1.3 menu, shrink and phone rules only apply to pages with that class, so apps without ui.js are not affected.

ui.js keeps only menu shrink, side and privacy on/off in the browser (localStorage). No personal data, no network calls.

### "You don't have access" page *(1.4)*

The same friendly page for every Uplands app, shown to someone signed in who isn't allowed in.

**Important:** the app's **server** decides who sees this page (for example in `doGet()` in Apps Script), and sends none of the app's own page or data to that person. The kit only gives the look.

| Class | What it is |
|---|---|
| `ul-noaccess` | The whole page: narrow, centred column |
| `ul-noaccess__card` | The white card (use with `ul-card`) |
| `ul-noaccess__smiley` | The smiley image, `logo/uplands-smiley.png` (192 x 144, shown at 96 x 72) |

Copy this and replace the three placeholders: `APP NAME`, `SIGNED-IN EMAIL` and `SUPPORT EMAIL`. Put the email address through your app's HTML escape function before you insert it.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <base target="_top">
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/uplandsschool/uplands-brand@1/brand.css?v=1.4.0">
</head>
<body class="ul-app">
  <main class="ul-noaccess">
    <div class="ul-brand">
      <img class="ul-brand__crest" src="https://cdn.jsdelivr.net/gh/uplandsschool/uplands-brand@1/logo/uplands-crest-128.png" alt="Uplands School crest">
      <div class="ul-brand__text">
        <span class="ul-brand__name">Uplands</span>
        <span class="ul-brand__subtitle">APP NAME</span>
      </div>
    </div>
    <div class="ul-card ul-noaccess__card">
      <img class="ul-noaccess__smiley" src="https://cdn.jsdelivr.net/gh/uplandsschool/uplands-brand@1/logo/uplands-smiley.png" alt="" width="96" height="72">
      <h2>You don't have access to APP NAME</h2>
      <p>You're signed in as <strong>SIGNED-IN EMAIL</strong>. Ask the Technology Unit to add you. Email <a href="mailto:SUPPORT EMAIL?subject=Access%20request%3A%20APP%20NAME" target="_top">SUPPORT EMAIL</a> with your name and role.</p>
      <p>Signed in with the wrong account? Switch to your Uplands account and reload this page.</p>
    </div>
    <footer class="ul-footer">
      <span>The International School of Penang (Uplands)</span>
      <span class="ul-motto">Respect for Self. Respect for Others.</span>
    </footer>
  </main>
</body>
</html>
```

If the account can't be detected, replace the first sentence with: "Your Uplands account couldn't be detected."

## Crest and wording

- Files: `logo/uplands-crest.png` (full size), `uplands-crest-256.png` and `uplands-crest-128.png` (solid green, crisp at small sizes).
- `logo/uplands-smiley.png`: the smiley for the "You don't have access" page (1.4).
- Use the **128** file for headers (shown at about 36–44 px tall) and the **256** file for larger placements.
- Don't stretch, recolour, rotate or add effects to the crest. Keep clear space around it of at least a quarter of its width.
- School name: **Uplands**. Full name: **The International School of Penang (Uplands)**. Motto: **Respect for Self. Respect for Others.**
- The crest belongs to the school and is included here only for Uplands sites.

## Asking for something new

If your app needs a colour or component the kit doesn't have, don't invent one in your app. Comment on the **Uplands Brand Kit** Google Doc. Approved additions are released as the next 1.x version and reach every app automatically.

## Releasing a new version

1. Edit the files on GitHub and commit. In `brand.css`, update the version number on line 2.
2. Go to **Releases → Draft a new release**, create a tag such as `v1.2.0` (small changes) or `v2.0.0` (changes that could break existing pages), and publish it.
3. **Purge the CDN. Don't skip this:** jsDelivr caches the `@1` range and keeps serving the old version after a new tag. Open this in a browser and check it says `"status": "finished"`:
   `https://purge.jsdelivr.net/gh/uplandsschool/uplands-brand@1/brand.css`
   and `https://purge.jsdelivr.net/gh/uplandsschool/uplands-brand@1/ui.js`
   Do the same for every other file that changed, for example `https://purge.jsdelivr.net/gh/uplandsschool/uplands-brand@1/logo/uplands-crest-128.png`.
4. **Check it's live:** open `https://cdn.jsdelivr.net/gh/uplandsschool/uplands-brand@1/brand.css` and confirm line 2 shows the new version number. If not, wait a few minutes and purge again.
5. **Update the `?v=` number** in the README, the Uplands Brand Kit Google Doc and the branding snippet, so new apps start on the new version. Existing apps change their own `?v=` number when they start using the new classes or colours.

Why the `?v=` number matters: browsers keep their own copy of brand.css for up to 7 days, saved separately for each site, so a hard reload doesn't reliably fix it inside Apps Script. Without the new version's variables, new styles quietly fail (for example, tinted boxes show as white). Changing `?v=` makes browsers fetch a fresh copy.

## Rules for this repo

- It's **public**, so the CDN can serve it. **Never** add passwords, API keys, tokens or any student or staff data.
- Keep changes in `brand.css` backwards-compatible within a major version (1.x).

## Changes

### 1.4.0 (December 2026)

Adds the "You don't have access" page that the Student Hub and the CRM already use, so every app can share one copy.

- New image: `logo/uplands-smiley.png`.
- New classes: `ul-noaccess`, `ul-noaccess__card`, `ul-noaccess__smiley`.
- A copyable sample page in this README, with placeholders for the app name, the signed-in account and the support email.

Additions only; no 1.3.1 rule was edited. Apps that don't use the new classes look exactly the same.

- Release: purge `brand.css` and `logo/uplands-smiley.png`.

### 1.3.1 (December 2026)

Fix: in 1.3.0 some phone rules (under 980px) also applied to older apps, so their side menu disappeared on phones. These rules now apply only to pages that use ui.js (`body.ul-ui`), so older apps look exactly as in 1.2.

- `UL.init()` adds `ul-ui` to `<body>`.
- ui.js ignores a saved side whose switch button no longer exists.
- 1.3 notes added to the `brand.css` header.

### 1.3.0 (December 2026)

Additions only; no 1.2.0 rule was edited. (From 1.3.1 the phone menu rules only apply to pages that use ui.js.)

- New `ui.js`: menu folding, shrink to icons, phone menu, two-sided switch, privacy switch, counts.
- Menu: `ul-side-top`, `ul-side-toggle`, `ul-nav-toggle`, `ul-icon-btn`, `ul-nav--soft`, `ul-nav__ico`, `ul-nav__label`, `ul-nav__count`, `ul-nav-sec`, `ul-nav-items`.
- Switch between sides of an app: `ul-ws`, and `ul-ws--top` for the top bar (any number of sides).
- Privacy: `ul-privacy-switch`, `ul-pv`.
- Help steps: `ul-dialog--wide`, `ul-steps-cols`, `ul-track`, `ul-tstep`, `ul-tag`.
- Dashboard cards: `ul-tiles`, `ul-tile`.
- Clearer row hover: `ul-table--hover-tint`.
- Floating layout: `ul-shell--float`, `ul-topbar__title`, `ul-page-note`.
- Release: purge both `brand.css` and `ui.js`.

### 1.2.0 (December 2026)

Additions only; no 1.1.0 rule changed, so existing pages look exactly the same. Taken from patterns proven in the HR System and the Staff Account Provisioning portal.

- Filled vs still-to-fill fields: `is-need`, `is-blank`, and the `ul-legend` key.
- Folding cards: `ul-fold`.
- "What happens" box: `ul-explain`.
- Numbered step cards: `ul-step` with `--warning` and `--danger`.
- Confirm box: `ul-dialog` and `ul-backdrop`.
- Search-as-you-type picker: `ul-pick`.
- Live values: `ul-live`.

The script for the field colours, the confirm box and the picker is in the Uplands Brand Kit Google Doc.

### 1.1.0 (October 2026)

Additions only; no 1.0.0 rule changed. One visible effect on existing pages: fields that are already `disabled` now look greyed out.

- Status colours: tint, border and text for success, warning and danger.
- `--ul-hover` for row hover and alternate rows; `--ul-faint` for past or disabled items.
- Notices: `ul-notice` with success, warning and error.
- Form fields: `ul-field`, `ul-label`, `ul-hint`, `ul-field-error`, `ul-textarea`, error and disabled styles.
- `ul-empty` for empty and loading messages.
- Badges: `ul-badge--neutral`, `--warning`, `--danger`.
- `ul-btn--danger` for Remove / Delete.
- Tables: optional `ul-table--hover`, `--striped`, `--compact`.

### 1.0.0 (October 2026)

First release.
