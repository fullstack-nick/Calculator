# Vanilla Calculator

Simple, keyboard-friendly calculator for basic arithmetic in the browser.

## Overview

Small, static calculator for quick arithmetic that runs directly in the browser. It focuses on a lightweight UI with responsive sizing, keyboard support, and reduced-motion-friendly animations.

## Features

- Basic arithmetic with decimals (`+`, `-`, `*`, `/`)
- Clear entry (CE) and delete last character
- Keyboard input for digits/operators with `Enter`, `Backspace`, and `Delete`/`Escape`
- Input formatting and validation with error messages
- Responsive layout, themed styling, and reduced-motion support

## Typical User Workflow

1. Open the app and start entering numbers and operators via buttons or the keyboard.
2. The display formats operators as you type to keep the expression readable.
3. Use `del` to remove the last character or `CE` to clear everything.
4. Press `=` or `Enter` to evaluate and see the result; continue by typing another operator/number.
5. If input is invalid, an error message appears and the input resets.

## Tech Stack

- HTML: provides the calculator structure and button layout in `index.html`.
- CSS: defines the visual theme, spacing, button states, responsive sizing, and animations in `style.css`.
- JavaScript: handles all calculator logic, display updates, input validation, and keyboard bindings in `main.js`.

Architecture-wise, this is a single-page, static application with no build tool or runtime dependencies. The DOM is the UI; button clicks and keyboard events feed a string-based expression buffer that is validated and evaluated when the user presses `=`. Visual theming is centralized in CSS variables at the `:root` level.

## Architecture / Project Structure

```
.
├── favicon.ico
├── index.html
├── main.js
└── style.css
```

- `index.html`: Static markup for the calculator UI and display.
- `main.js`: Input handling, validation, evaluation, and keyboard mapping.
- `style.css`: Theme, layout, animations, and responsive rules.
- `favicon.ico`: Browser tab icon.

## Security / Privacy Notes

- The calculator runs entirely in the browser and does not send data over the network.
- Expression evaluation uses JavaScript's `eval` but only after validating allowed characters, reducing injection risk for this narrow use case.

## Live Demo

[Open the app](https://my-callculator.vercel.app)
