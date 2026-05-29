============================================================
  GameStoB - Official Company Website
  COMP6800 Web Programming Project
============================================================

PROJECT STRUCTURE
-----------------
GAMESTOB-WEBSITE-V6/
├── assets/              -> Images (game covers, store photos, hero banner)
├── css/
│   └── style.css        -> External stylesheet (all styling)
├── js/
│   └── script.js        -> JavaScript (menu, form validation, filter)
├── index.html           -> Home Page
├── catalog.html         -> Products Page
├── purchase.html        -> Purchase Page (form with validation)
├── about.html           -> About Us Page
├── locations.html       -> Locations Page
└── README.txt           -> This file


PAGES OVERVIEW
--------------
1. Home (index.html)
   - Hero section with sale banner
   - Latest game releases
   - Best-selling titles
   - Newly released DLCs

2. Products (catalog.html)
   - Full game catalog with genre filter
   - Game cards: title, genre, platform, price, image

3. Purchase (purchase.html)
   - Payment form with 5 form components:
     * Text Input (name, email, card number, CVV, expiry year)
     * Select/Dropdown (payment method, expiry month)
     * Textarea (billing address)
     * Number field (expiry year input with numeric validation)
     * Checkbox (terms agreement)
   - 5 validation types (JavaScript, NO regular expressions):
     * Empty/required field check
     * String length check (min/max)
     * Numeric-only check (character-by-character charCode)
     * Select option check (non-empty selection required)
     * Checkbox checked check

4. About Us (about.html)
   - Company background and history
   - Key statistics
   - Core values and characteristics

5. Locations (locations.html)
   - Store cards with name, description, image
   - Address, phone number, operating hours
   - Dynamic open/close status via JavaScript


TECHNICAL NOTES
---------------
- CSS: External only (css/style.css), no inline or internal CSS
- Layout: CSS Flexbox and Grid (no tables for layout)
- 5 CSS Properties: Flexbox, Grid, Transitions/Transforms, Gradients, Box Shadow
- Responsive: meta viewport tag + @media screen (max-width: 768px)
- JavaScript: Hamburger menu, catalog filter, form validation, location status
- Language: English (consistent throughout)


REFERENCES
----------
1. Google Fonts - Orbitron & Exo 2
   https://fonts.google.com/specimen/Orbitron
   https://fonts.google.com/specimen/Exo+2

2. MDN Web Docs - CSS Flexbox
   https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout

3. MDN Web Docs - CSS Grid
   https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout

4. MDN Web Docs - Responsive Design & Media Queries
   https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design

5. MDN Web Docs - Form Validation
   https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation

6. W3Schools - HTML Forms
   https://www.w3schools.com/html/html_forms.asp

7. CSS-Tricks - A Complete Guide to Flexbox
   https://css-tricks.com/snippets/css/a-guide-to-flexbox/

8. CSS-Tricks - A Complete Guide to Grid
   https://css-tricks.com/snippets/css/complete-guide-grid/
