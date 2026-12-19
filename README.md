# Tisha x Personal Profile Card

A responsive personal profile card webpage, built with plain HTML, CSS, and JavaScript.

Hosted page: [tishajhabak1014.github.io/avefold-profile-card-assignment](https://tishajhabak1014.github.io/avefold-profile-card-assignment/)

## Features

- Responsive, centered profile card layout.
- Light and dark themes, initialized from the system preference and saved in `localStorage`; press **T** to switch themes.
- **Save Contact** downloads a vCard (`.vcf`) file.
- **Copy Email** copies the email address and displays a toast, with a legacy clipboard fallback when the Clipboard API is unavailable.
- Collapsible **Featured Projects** section, open by default.
- Accessibility support including keyboard focus styles, contrast-conscious colors, reduced-motion support, and screen-reader announcements for the toast.

## Open the page

Double-click `index.html` to open it in a browser, or open the folder in VS Code and use the Live Server extension. There is no build step or dependency installation.

## Project structure

- `index.html` — Profile content, page metadata, and links to the stylesheet and script.
- `styles.css` — Responsive layout, theme colors, and interaction and accessibility styles.
- `script.js` — Theme controls, project-section collapse behavior, contact download, and email copy behavior.

## How the main features work

### Theme toggle

An inline script in the page head reads the saved theme before the page is painted. If no theme has been saved, it uses the system color-scheme preference. The toggle and **T** shortcut switch themes and save the selection under `tisha-theme` in `localStorage`.

### Save Contact

When selected, JavaScript builds a vCard 3.0 text record containing Tisha Jhabak’s name, professional role, and email address. It creates a browser `Blob` and a temporary download link to save the record as `Tisha-Jhabak.vcf`.

### Featured Projects

The section is open when the page loads and its header button controls the panel with `aria-expanded` and `aria-controls`. Selecting the button toggles the panel’s grid-based height animation; after it closes, the content is hidden and made inert so its links cannot receive keyboard focus. Reduced-motion preferences make the toggle immediate.

## Testing and verification

The JavaScript syntax was checked with `node --check script.js`. Browser verification should cover these manual checks; they are listed here as a checklist, not as completed automated tests:

- Check responsive rendering at **360px**, **768px**, and **1440px** widths in both light and dark themes.
- Navigate the page using only the keyboard, including the theme shortcut and Featured Projects toggle.
- Select **Save Contact**, then import the downloaded `.vcf` into a contacts application and confirm its name, role, and email fields.

## Built with

Built with OpenAI Codex. Crafted by Tisha.
