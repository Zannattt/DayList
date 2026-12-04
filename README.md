# Daylist

A responsive to-do design based on the supplied desktop and mobile Figma screens.

## Run

Open this folder in VS Code. Right-click `index.html` and choose **Open with Live Server**. ES modules need an HTTP address, so do not open the HTML file by double-clicking it.

## Current stage

This is a design preview with the ten sample tasks from Figma. Adding, completing, deleting, blank-input validation, the completion count, and the empty message work locally. Refreshing resets the sample data. The greeting and date are fixed to match the design.

The four additional Figma states are implemented as views of this same page. Keep Live Server running and add one of these endings to the page address:

- `index.html?state=loading`: spinner, loading message, and disabled form.
- `index.html?state=error`: error message and a working Try again button.
- `index.html?state=empty`: empty list with an icon and zero progress; adding a task opens the list.
- `index.html?state=invalid`: input validation message and error icon, with the task list still visible.

Open `index.html` without a query to return to the original greeting and sample list. Submitting a blank form and deleting every task also show the matching states during normal use. The invalid preview retains all ten tasks so its completion count is accurate.

These are visual previews, not real network outcomes. Loading stays visible so you can inspect it; Try again restores sample tasks. The API connection is not implemented yet. The planned API from the assignment is `https://jsonplaceholder.typicode.com/todos?_limit=10`. This preview is not the final assignment submission.

## Files

- `index.html`: page structure, task form, and list container.
- `css/style.css`: desktop and mobile layout, including circular checkboxes.
- `js/api.js`: reserved for API requests; no DOM code belongs here.
- `js/ui.js`: creates task rows and updates the list, count, and progress bar.
- `js/main.js`: sample task data and event listeners; calls the rendering function after changes.
- `assets/`: local Figma icons and the fonts used in the design.
