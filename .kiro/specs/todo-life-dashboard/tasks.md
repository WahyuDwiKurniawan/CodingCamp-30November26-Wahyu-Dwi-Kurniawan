# To-Do List Life Dashboard — Tasks

Implementation tasks for the dashboard. The files referenced are `CodingCamp-dashboard/index.html`, `CodingCamp-dashboard/css/style.css`, and `CodingCamp-dashboard/js/script.js`. No additional CSS or JS files may be created.

## Setup & Structure

- [x] 1. Create `index.html` with document structure, Manrope font link, and `css/style.css` + `js/script.js` references
- [x] 2. Add the four section cards in markup: hero (clock/greeting/name), focus timer, tasks, quick links
- [x] 3. Create `js/script.js` as a single IIFE in `'use strict'` mode with a `$` query helper

## Storage Helpers

- [x] 4. Implement `load(key, fallback)` with try/catch JSON parsing, returning fallback on missing/error
- [x] 5. Implement `save(key, value)` with try/catch JSON serialization
- [x] 6. Implement `pad(n)` zero-pad and `uid()` id generator utilities

## Clock & Greeting

- [x] 7. Implement `greetingFor(hour)` returning Good Morning/Afternoon/Evening/Night by the 5/12/18/22 thresholds
- [x] 8. Implement `updateClock()` writing HH:MM:SS, long-form date, and greeting (with optional `, name`)
- [x] 9. Load saved name into `userName`, pre-fill the name input, and start a 1-second `setInterval(updateClock)`
- [x] 10. Wire the name form submit to trim, save to `dash_name`, and re-render the greeting

## Theme Toggle

- [x] 11. Implement `applyTheme(theme)` setting `data-theme` on `<html>` and toggling the button label
- [x] 12. On load, use saved theme or fall back to `prefers-color-scheme`; wire the toggle button to flip and persist theme

## Focus Timer

- [x] 13. Implement timer state (`FOCUS_SECONDS=1500`, `remaining`, `endTime`, `tick`) and `showTimer()` rendering MM:SS
- [x] 14. Implement `startTimer()` using end-time-based remaining calculation, disabling Start while running, with a running message
- [x] 15. Implement `stopTimer()` (pause, preserve remaining) and `resetTimer()` (restore 25:00, clear message, re-enable Start)
- [x] 16. Handle countdown reaching zero: clear interval, show completion message, re-enable Start
- [x] 17. Wire Start/Stop/Reset buttons and render the initial 25:00

## To-Do List

- [x] 18. Load `dash_tasks` (default `[]`) into `tasks` array; implement `saveTasks()` and `isDuplicate(text, ignoreId)` (trimmed, case-insensitive)
- [x] 19. Implement `renderTasks()` rebuilding the list from `tasks`, including the empty-state message
- [x] 20. Render each task row: checkbox (toggles done, saves, re-renders), text span, Edit button, Delete button
- [x] 21. Implement inline edit mode: Edit swaps row to input + Save; Enter saves, Escape cancels; re-validates duplicates and empty text
- [x] 22. Wire the task form submit: trim, reject empty, reject duplicates with a status message, otherwise push, save, clear input, render

## Quick Links

- [x] 23. Implement `normalizeUrl(raw)`: prepend `https://` if no scheme, validate via `new URL` for http(s) + hostname containing a dot, return `null` otherwise
- [x] 24. Load `dash_links`; if not an array, seed default Google/Gmail/Calendar links and persist them
- [x] 25. Implement `renderLinks()` building a row per link: `<a target="_blank" rel="noopener noreferrer">` joined to a "×" remove button, plus empty-state message
- [x] 26. Wire the link form submit: validate name and normalized URL (show message on invalid), otherwise push, save, clear inputs, render

## Styling

- [x] 27. Define CSS custom properties for light (`:root`) and dark (`[data-theme="dark"]`) palettes
- [x] 28. Style the grid layout (two-column, collapsing to one column at 680px), cards, hero, buttons, inputs, and status messages
- [x] 29. Style task rows (done = strikethrough) and quick-link rows (joined link + remove button)
- [x] 30. Add accessibility styles (`:focus-visible`) and `prefers-reduced-motion` media query

## Verification

- [ ] 31. Confirm clock updates every second and greeting/name behave per FR-2/FR-3
- [ ] 32. Confirm theme toggle persists and defaults to OS preference on first load
- [ ] 33. Confirm timer start/stop/reset and completion message behave per FR-5
- [ ] 34. Confirm task add/edit/toggle/delete, duplicate prevention, and persistence across reload per FR-6
- [ ] 35. Confirm quick link add/remove/open, URL validation, defaults on first run, and persistence per FR-7
- [ ] 36. Confirm the page works in Chrome, Firefox, Edge, and Safari (NFR-2.1)
