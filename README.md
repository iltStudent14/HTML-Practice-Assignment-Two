# HTML Practice Assignment Two

## Overview

This is a mock personal portfolio website attempting to demonstrate and apply principles covered in the first few weeks of the FSE program, built with semantic HTML5 and modern CSS. It features responsive design, dark mode support, and a card-based layout for main content sections.

## Getting Started

### Prerequisites

- You need a modern web browser (Chrome, Firefox, Edge, Safari, etc.)
- To run the site locally with live reload, you need a simple HTTP server (see below)

### Viewing the Site Locally

1. **Clone or Download the Repository**
   - Download the ZIP or use Git:
     ```sh
     git clone <repo-url>
     ```
   - Navigate into the project folder:
     ```sh
     cd <project-folder>
     ```

2. **Start a Local Server**
   You can use any static server. Here are some easy options:
   - **Python 3 (built-in):**

     ```sh
     python3 -m http.server 8000
     ```

     Then open [http://localhost:8000](http://localhost:8000) in your browser.

   - **Node.js (http-server):**

     ```sh
     npm install -g http-server
     http-server -p 8000
     ```

     Then open [http://localhost:8000](http://localhost:8000) in your browser.

   - **VS Code Live Server Extension:**
     - Install the "Live Server" extension in VS Code.
     - Right-click `index.html` and select "Open with Live Server".

   - **VS Code Live Preview Extension:**
     - Install the "Live Preview" extension in VS Code.
     - Open one of the site's html files.
     - Enter live preview using the new option at the top right
     - Optionally select the ellipsis from the preview and open in an external browser of your choice.

3. **Browse the Site**
   - Visit `index.html`, `about.html`, and `contact.html` via your local server.
   - Use the dark mode toggle in the navigation bar to switch themes.

## Project Structure

- `index.html`, `about.html`, `contact.html`: Main site pages
- `assets/styles.css`: Main stylesheet
- `assets/darkmode-toggle.js`: Dark mode toggle script
- `assets/`: Folder for images and other assets

## Customization

- Update content in the HTML files as needed.
- Modify styles in `assets/styles.css` for branding or layout changes.

## Accessibility & Best Practices

- Semantic HTML and ARIA labels are used for accessibility.
- Responsive and mobile-first design.
- Dark mode and card layout for modern UX.

---

For questions or contributions, please open an issue or pull request.
