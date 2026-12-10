# RecondHub (static site)

Plain HTML, CSS and JavaScript. No build step and no dependencies.

| Page | File |
|---|---|
| Customer: car list (home) | index.html |
| Customer: car details | car.html |
| Customer: book a test drive | test-drive.html |
| Admin: dashboard | dashboard.html |
| Admin: reports | reports.html |
| Admin: inventory | inventory.html |
| Admin: bookings | bookings.html |
| Admin: customers | customers.html |
| Admin: groups / names | admin-groups.html / admin-names.html |
| Admin: my profile / settings | profile.html / settings.html |

Folders: `css/styles.css` (styles, hover and animation at the bottom), `js/dc-lite.js` (tiny template engine), `js/<page>.js` (data and logic of each page).

Sample data lives inside each page's JS file. Changes are not saved: a refresh restores the sample data.

## Run locally
    npx serve .        # or: python3 -m http.server 8000

## Deploy to Vercel
1. Push this folder to a GitHub repository (files at the top level).
2. vercel.com > Add New > Project > import the repository.
3. Framework Preset: Other. Build Command: empty. Output Directory: empty (or `.`). Click Deploy.
