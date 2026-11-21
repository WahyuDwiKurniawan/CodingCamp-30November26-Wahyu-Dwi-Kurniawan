# To-Do List Life Dashboard — Requirements

## Overview

A single-page "Life Dashboard" built with plain HTML, CSS, and vanilla JavaScript. It runs entirely in the browser with no backend and no build step: all data is stored in the browser's Local Storage. The dashboard combines a live clock and personalized greeting, a 25-minute focus (Pomodoro-style) timer, a persistent to-do list, and a set of editable quick links to favorite websites.

## Scope

The application is a single static page made of exactly three files plus this spec:

- `CodingCamp-dashboard/index.html` — page structure and markup
- `CodingCamp-dashboard/css/style.css` — all styling (the only CSS file)
- `CodingCamp-dashboard/js/script.js` — all behavior (the only JS file)

No additional CSS or JS files may be created. No frameworks, no bundlers, no backend, and no test setup are required.

## User Stories

### Greeting & Clock
- **US-1**: As a user, I want to see the current time and date so I always know the time at a glance.
- **US-2**: As a user, I want a greeting that changes with the time of day so the page feels personal.
- **US-3**: As a user, I want to save my name so the greeting addresses me personally across sessions.

### Focus Timer
- **US-4**: As a user, I want a 25-minute countdown timer so I can run focused work sessions.
- **US-5**: As a user, I want to start, stop, and reset the timer so I can control my focus session.

### To-Do List
- **US-6**: As a user, I want to add tasks so I can capture what I need to do.
- **US-7**: As a user, I want to edit tasks so I can fix mistakes or refine wording.
- **US-8**: As a user, I want to mark tasks as done so I can track progress.
- **US-9**: As a user, I want to delete tasks so I can remove items I no longer need.
- **US-10**: As a user, I want my tasks to persist between sessions so I don't lose them on refresh.
- **US-11**: As a user, I want to be warned when I try to add a duplicate task so my list stays clean.

### Quick Links
- **US-12**: As a user, I want to add quick links to favorite websites so I can open them with one click.
- **US-13**: As a user, I want to remove quick links I no longer want.
- **US-14**: As a user, I want my quick links to persist between sessions.

### Theme
- **US-15**: As a user, I want a light/dark mode toggle so the dashboard is comfortable in any lighting.
- **US-16**: As a user, I want my theme choice to persist between sessions.

## Functional Requirements

### FR-1: Clock & Date
- **FR-1.1**: The system SHALL display the current time in `HH:MM:SS` 24-hour format, updating every second.
- **FR-1.2**: The system SHALL display the current date in long form (e.g., "Saturday, November 21, 2026").
- **FR-1.3**: The clock SHALL update via a 1-second interval and remain accurate without page reload.

### FR-2: Greeting
- **FR-2.1**: The system SHALL display a time-based greeting using these rules:
  - 05:00–11:59 → "Good Morning"
  - 12:00–17:59 → "Good Afternoon"
  - 18:00–21:59 → "Good Evening"
  - 22:00–04:59 → "Good Night"
- **FR-2.2**: When a custom name is saved, the greeting SHALL append `, <name>` (e.g., "Good Morning, Sam").
- **FR-2.3**: When no name is saved, the greeting SHALL show only the time-based phrase.

### FR-3: Custom Name
- **FR-3.1**: The system SHALL provide a text input (max 30 characters) and a "Save name" button.
- **FR-3.2**: Submitting the name form SHALL trim whitespace, save the value to Local Storage, and update the greeting immediately.
- **FR-3.3**: An empty name SHALL be allowed and SHALL result in the plain greeting (no trailing comma).

### FR-4: Theme Toggle
- **FR-4.1**: The system SHALL support two themes: light and dark, applied via a `data-theme` attribute on the root element.
- **FR-4.2**: A "Dark mode" / "Light mode" toggle button SHALL switch between the two themes and update its label to reflect the action available.
- **FR-4.3**: The selected theme SHALL persist in Local Storage.
- **FR-4.4**: On first load with no saved preference, the system SHALL default to the OS `prefers-color-scheme` setting.

### FR-5: Focus Timer
- **FR-5.1**: The timer SHALL count down from 25:00 (25 minutes) and display remaining time in `MM:SS`.
- **FR-5.2**: A "Start" button SHALL begin the countdown; while running it SHALL be disabled to prevent double-starts.
- **FR-5.3**: A "Stop" button SHALL pause the countdown and preserve remaining time.
- **FR-5.4**: A "Reset" button SHALL stop the countdown and restore the display to 25:00, clearing any status message.
- **FR-5.5**: When the countdown reaches zero, the system SHALL stop the timer, re-enable "Start", and show a completion message.
- **FR-5.6**: The timer SHALL use an end-time-based calculation (not a simple decrement) so it stays accurate if the tab is backgrounded.

### FR-6: To-Do List
- **FR-6.1**: The system SHALL render a text input and an "Add" button to create new tasks.
- **FR-6.2**: Each task SHALL have a unique id, a text value, and a `done` boolean.
- **FR-6.3**: Each task row SHALL show a checkbox to toggle the done state; done tasks SHALL be visually struck through.
- **FR-6.4**: Each task row SHALL show an "Edit" button that swaps the row into an inline edit input with a "Save" button; pressing Enter saves, pressing Escape cancels.
- **FR-6.5**: Each task row SHALL show a "Delete" button that removes the task.
- **FR-6.6**: The system SHALL prevent duplicate tasks: adding or saving a task whose trimmed text matches an existing task's trimmed text (case-insensitive) SHALL be rejected with a status message and SHALL not modify the list.
- **FR-6.7**: The system SHALL reject empty task text with a status message.
- **FR-6.8**: Tasks SHALL persist in Local Storage and be restored on load.
- **FR-6.9**: When no tasks exist, the list SHALL show an empty-state message.

### FR-7: Quick Links
- **FR-7.1**: The system SHALL provide inputs for a link name (max 20 characters) and a URL, plus an "Add link" button.
- **FR-7.2**: Submitted URLs SHALL be normalized: if no `http://` or `https://` scheme is present, `https://` is prepended. The URL SHALL be validated as parseable with an `http`/`https` protocol and a hostname containing a dot; invalid URLs SHALL be rejected with a status message.
- **FR-7.3**: Each quick link SHALL render as a button/link that opens the URL in a new tab (`target="_blank"`, `rel="noopener noreferrer"`).
- **FR-7.4**: Each quick link SHALL have a "×" remove button.
- **FR-7.5**: On first run, the system SHALL seed three default links (Google, Gmail, Calendar).
- **FR-7.6**: Quick links SHALL persist in Local Storage and be restored on load.
- **FR-7.7**: When no links exist, the list SHALL show an empty-state message.

## Non-Functional Requirements

### NFR-1: Technology Constraints
- **NFR-1.1**: The app SHALL use only HTML, CSS, and vanilla JavaScript (ES5-compatible IIFE pattern). No frameworks or libraries (except the Google Fonts stylesheet link).
- **NFR-1.2**: The app SHALL use the browser Local Storage as the sole data store. No backend, server, or external API calls for data.
- **NFR-1.3**: There SHALL be exactly one CSS file (`css/style.css`) and one JS file (`js/script.js`).

### NFR-2: Browser Compatibility
- **NFR-2.1**: The app SHALL work in the current versions of Chrome, Firefox, Edge, and Safari.
- **NFR-2.2**: Local Storage access SHALL be wrapped in try/catch so that disabled/unavailable storage does not break the page.

### NFR-3: Accessibility
- **NFR-3.1**: Interactive controls SHALL have `aria-label`s where their text alone is not descriptive.
- **NFR-3.2**: Status messages SHALL use `role="status"` so screen readers announce changes.
- **NFR-3.3**: The page SHALL support keyboard navigation and visible focus styles (`:focus-visible`).

### NFR-4: Responsiveness
- **NFR-4.1**: The layout SHALL be a two-column grid on wide screens and collapse to a single column at 680px and below.
- **NFR-4.2**: The design SHALL respect `prefers-reduced-motion`.

### NFR-5: No Test Setup
- **NFR-5.1**: No automated test framework, test files, or test runner configuration is required for this project.

## Data Model (Local Storage Keys)

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `dash_name` | string | `''` | User's custom name for the greeting |
| `dash_theme` | string \| null | system preference | `"light"` or `"dark"` |
| `dash_tasks` | array | `[]` | Array of `{ id, text, done }` |
| `dash_links` | array \| null | seeded defaults | Array of `{ id, name, url }` |

## Out of Scope

- Task due dates, priorities, categories, or drag-and-drop reordering.
- Multiple focus-timer durations or configurable timer length.
- Cloud sync, accounts, or multi-device sharing.
- Import/export of data.
- Automated testing.
