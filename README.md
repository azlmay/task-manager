# Task Manager & Productivity Tracker

A responsive task management app built with vanilla HTML, CSS and JavaScript.
Tasks are saved in the browser's localStorage, so they stay after a page reload.

**🔗 Live Demo:** https://azlmay.github.io/task-manager/

![Task Manager screenshot](screenshot.png)

Built as part of the **Datheon Full Stack Web Development Internship** (Task 2).

## Features

- **Add tasks** with a category (Work, Personal, Study) and an optional due date
- **Mark tasks complete** with an animated checkmark and strike-through
- **Delete tasks** with a slide-out animation
- **Filter** by All, Active or Completed
- **Live search** to find tasks as you type
- **Saves automatically** in localStorage — no server needed
- **Responsive design** that works on mobile and desktop
- **Accessible** buttons with ARIA labels for screen readers

## Tech Stack

- HTML5 (semantic structure)
- CSS3 (Flexbox, keyframe animations, media queries)
- JavaScript ES6+ (DOM manipulation, localStorage API)

## How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/azlmay/task-manager.git
   ```
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**
   (or just double-click `index.html` to open it in a browser).

## How It Works

- All tasks are stored in a single `tasks` array (the app's state).
- Each task is an object: `{ id, text, category, dueDate, completed }`.
- Whenever the array changes, `renderTasks()` redraws the list and
  saves the array to localStorage with `JSON.stringify()`.
- On page load, `loadFromLocalStorage()` reads the saved data back
  with `JSON.parse()`.
- Task text is inserted with `textContent` (not `innerHTML`) to prevent
  XSS attacks.

## Project Structure

```
task-manager/
├── index.html   # Page structure
├── style.css    # Styles and animations
├── script.js    # App logic
└── README.md
```

## Author

**M.A. Azlal Ahamed**
