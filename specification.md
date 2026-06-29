# Specification: Rowen's Game Stash

App description
The app helps people (especially younger players) find free-to-play and freely-available games they can try right away. It lists short cards for each game with a name, brief description, category, an image (when available), and where to get the game (link or platform). The goal for this prototype is clarity and ease: quickly browse games and open a detail view for any item.

## Style and Theme
Overall mood: calm, cool, and smooth — friendly to beginners and easy on the eyes.
Use a cool blue / purple primary palette with simple cards and clear spacing. Follow `style-guide.html` for the exact colors, typography hints, and card layout.

Visual notes (prototype):
- Soft navy background for pages
- Primary color for accents and buttons: #b838ab
- Secondary color for highlights: #4b98a2
- Cards use light backgrounds with clear shadows and readable text

## User Scenarios

### Story 1 (most important)
Jimbob is looking for free games his younger brothers can play on the family computer. He opens the app, clicks "Collection", and scans card titles and short descriptions. He opens a game's detail page to see the full description and where to get it.

### Story 2
A teacher wants to find quick single-player puzzle games to recommend to a class. They filter by category (e.g., "Puzzle") and open several detail pages to copy links.

---

## Requirements
Write clear statements about what the app must do.

### Functional Requirements

1. The app must include these pages:
   - Home (`#/`)
   - Collection (`#/items`)
   - Item detail (`#/items/:id`)
   - About (`#/about`)
2. The navigation bar must let people move to Home, Items, and About.
3. The app must load data from `items-template.csv` (a CSV file with the item rows).
4. The collection page must show one card per CSV row and display the name, short description, and image (if available).
5. Each card must include a link or button to open that item's detail page.
6. The detail page must show the full information for the selected item, including `location` (where to get the game).
7. If the data cannot load, the app must show a clear user-facing error message.

### Key Data
Use this as the basic item shape for the CSV file:

- id
- name
- description
- category
- image_url
- location

## Success Criteria

1. A new person can open the app and reach the collection page from Home in one click.
2. A new person can open an item detail page from the collection without help.
3. If the CSV data cannot load, the app shows a friendly error message instead of a blank page.

### Starter defaults
The project uses Bootstrap for layout. Keep the same routes and page flow.

## Assumptions

- This is a beginner prototype focusing on clarity and working basics.
- Data uses a single CSV file; placeholder images may use `picsum.photos`.
- Styling can be adapted from `style-guide.html` but keep the app's structure and routes.

## Notes for Students (How to Use This Template)

- Keep descriptions short and user-focused.
- Test by opening Home, then Collection, then an Item detail.
- If you want different colors, edit `style-guide.html` and `style.css`.
