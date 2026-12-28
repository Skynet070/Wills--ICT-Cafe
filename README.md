# Wills ICT Services Website

A responsive static website built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — page structure and content
- `style.css` — responsive layout and visual styling
- `script.js` — mobile navigation, course payment dialog, copy-account action and FAQ assistant

## Run locally
Open `index.html` in a browser. For development, use the VS Code Live Server extension.

## Publish
Upload the three website files to the root of a GitHub repository and enable GitHub Pages in the repository's Pages settings.

## Important configuration
Before publishing, confirm the business details in `index.html` and the constants at the top of `script.js`:
- WhatsApp number
- Bank, account name and account number
- Course prices and durations
- Location and opening hours

The chat assistant is a scripted FAQ helper that links users to WhatsApp. It is not connected to a live AI model. A real AI chat service requires a secure backend; do not put private API keys in browser JavaScript.
