# Tandoori House – Clay Oven Grill

A responsive restaurant website with an online menu, shopping cart, table reservations, a contact form and a built-in **admin panel** that lets the owner edit the menu and page content without touching code.

**Live website:** https://tandoori-house-website.vercel.app/

---

## Table of contents

1. [Overview](#overview)
2. [Features](#features)
3. [Tech stack](#tech-stack)
4. [Project structure](#project-structure)
5. [How it works](#how-it-works)
6. [Run it locally](#run-it-locally)
7. [Backend (admin server)](#backend-admin-server)
8. [Deployment](#deployment)
9. [Admin guide](#admin-guide)
10. [Customizing for another restaurant](#customizing-for-another-restaurant)
11. [Troubleshooting](#troubleshooting)
12. [Known limitations and ideas](#known-limitations-and-ideas)

---

## Overview

The project has two parts:

- **Website (front end):** plain HTML, CSS and JavaScript pages, hosted as a static site on Vercel.
- **Backend (admin server):** a small Node.js + Express server that stores the menu, page texts and uploaded pictures, and checks the admin login. It is hosted separately (for example on Railway).

The website works on its own with a built-in menu of 50 dishes. The backend is only needed for the admin panel and for saving changes made through it.

---

## Features

### For customers

- **Home page** with a hero section, specials, story and gallery sections.
- **Menu page** with:
  - all 50 dishes shown by default;
  - **search** by dish name (and category name);
  - **category filters** with the number of dishes in each category;
  - a live count such as "Showing 50 of 50 dishes";
  - dish details (description, spice level, serving size) on hover or tap;
  - "Chef's special" badges.
- **Shopping cart** that remembers items in the browser (localStorage), shows totals and suggests popular add-ons.
- **Ordering by email:** the cart opens the customer's email app with the order filled in.
- **Reservation page** that prepares a reservation email with date, time and guests.
- **Contact page** with a message form that opens an email.
- **About page** with the restaurant story.
- **Responsive design** for phones, tablets and desktops, with a slide-in side menu.

### For the admin

- Sign in from the **side menu** ("Admin Sign In").
- **Menu tools** on the menu page:
  - add, edit and delete dishes (name, price, category, spice level, description, picture, chef's special);
  - upload dish pictures or use a picture path or web address;
  - add, rename and delete categories (dishes in a deleted category move to "Other");
  - edit menu texts (the "All dishes" title and description, the "Showing X of Y dishes" lines, the "no results" message, the search box hint);
  - reset the menu to the original 50 dishes.
- **Inline editing** of other page text and pictures while signed in (click the text or picture).
- A banner reminds the admin that editing is on, with an **Exit Admin** button.

---

## Tech stack

| Part | Technology |
|---|---|
| Pages | HTML5 |
| Styling | CSS3 (custom properties, flexbox, grid), Google Font "Marcellus" |
| Behaviour | Vanilla JavaScript (no framework, no build step) |
| Backend | Node.js 18+, Express, cors, cookie-parser, multer, dotenv |
| Storage | A JSON file (`site-data.json`) and an `uploads` folder on the server |
| Hosting | Vercel (website), Railway (backend) |

---

## Project structure

```
Tandoori-House-Website/
├── index.html            Home page
├── menu.html             Menu page (search, categories, cart)
├── about.html            About page
├── reservation.html      Table reservation page
├── contact.html          Contact page
├── style.css             Shared styles (header, side menu, footer, home)
├── pages.css             Styles shared by inner pages
├── menu.css              Menu page styles
├── about.css             About page styles
├── contact.css           Contact page styles
├── reservation.css       Reservation page styles
├── cart-styles.css       Cart popup styles (keep this exact lowercase name)
├── site.js               Shared behaviour (side menu, scrolling effects)
├── home.js               Home page behaviour
├── menu.js               Menu data, search, category filters, cart
├── menu-admin.js         Admin tools on the menu page (dishes, categories, texts)
├── cart.js               Cart popup for non-menu pages
├── about.js              About page behaviour
├── contact.js            Contact form
├── reservation.js        Reservation form
├── admin.js              Admin sign-in, inline text and picture editing
├── images/               Dish, hero and gallery pictures
└── backend/              Admin server (see below)
    ├── server.js
    ├── package.json
    ├── .env.example
    └── .gitignore
```

> The `backend` folder is deployed separately from the website. It can live in this repository or in its own repository.

---

## How it works

### Menu page

`menu.js` contains the built-in categories and 50 dishes. It builds the category buttons and dish cards from that data, handles search and filtering, and fills in the count line.

When the page loads it also asks the backend for a saved menu (`GET /api/menu`). If the admin has saved changes, those replace the built-in menu. If the backend is offline or has no saved menu, the built-in menu stays.

`menu-admin.js` adds the admin tools only when the visitor is signed in as admin.

### Cart, orders, reservations and messages

There is no payment system. The cart is stored in the browser. Orders, reservations and contact messages open the visitor's email app (`mailto:`) with the details filled in, addressed to the restaurant's email. The address is set in `menu.js`, `cart.js`, `reservation.js`, `contact.js` and `home.js` (search for `mailto:`).

### Admin sign-in

The admin signs in with an email and password that are stored as **environment variables on the server** (never in the website code). The server answers with a secure, HTTP-only cookie that lasts 7 days. Only requests with that cookie can change the menu, upload pictures or save site data.

### Pictures

- Website pictures live in the `images/` folder and are served by the website.
- Pictures uploaded through the admin panel are stored on the backend server and loaded from its `/uploads/` address.

---

## Run it locally

### 1. The website

No build step is needed. Serve the folder with any static server, for example:

- VS Code **Live Server** (usually `http://127.0.0.1:5500`), or
- `npx serve .` or `python -m http.server 5500` from the project folder.

Open `index.html` or `menu.html` in the browser through that address. The website works without the backend.

### 2. The backend (only for the admin panel)

```bash
cd backend
npm install
cp .env.example .env      # on Windows: copy .env.example .env
```

Edit `.env` and set your own values (see the table below), then start the server:

```bash
npm run dev
```

You should see: `Admin backend running on port 4000`.

When the website is opened from `localhost` or `127.0.0.1`, it automatically talks to `http://localhost:4000`. Use `FRONTEND_ORIGIN=http://127.0.0.1:5500` (or the address of your static server) in your local `.env`. Do **not** set `NODE_ENV=production` on your own computer.

---

## Backend (admin server)

### Environment variables

| Variable | Required | Meaning |
|---|---|---|
| `ADMIN_EMAIL` | Yes | Email used to sign in as admin |
| `ADMIN_PASSWORD` | Yes | Admin password (choose a strong one) |
| `SESSION_SECRET` | Yes in production | Long random string used to sign the login cookie |
| `FRONTEND_ORIGIN` | Yes | Address of the website, no trailing slash. Several addresses can be separated by commas |
| `NODE_ENV` | On hosting | Set to `production` on the host |
| `PORT` | No | Set automatically by most hosts. Defaults to 4000 |
| `DATA_ROOT` | No | Folder where `data/` and `uploads/` are stored. Point it to a persistent volume so changes survive redeploys |

Create a random secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### API endpoints

| Method | Path | Who | Purpose |
|---|---|---|---|
| GET | `/healthz` | Anyone | Health check, returns `{"ok":true}` |
| POST | `/api/admin/login` | Anyone | Sign in as admin |
| POST | `/api/admin/logout` | Anyone | Sign out |
| GET | `/api/admin/session` | Anyone | Is the visitor signed in? |
| GET | `/api/site-data` | Anyone | Saved page texts, images and other settings |
| PUT | `/api/site-data` | Admin | Save page texts, images, FAQs |
| GET | `/api/menu` | Anyone | Saved menu (categories, dishes, texts) |
| PUT | `/api/menu` | Admin | Save the whole menu (validated) |
| POST | `/api/upload` | Admin | Upload a dish picture (images only, max 5 MB) |

### Security notes

- Credentials and secrets are read only from environment variables. Never commit `.env`.
- The login cookie is `HttpOnly`; in production it is `Secure` and `SameSite=None` so it works between the website and the backend on different domains.
- In production, CORS allows only the address in `FRONTEND_ORIGIN`.
- Uploads accept image files only and are limited to 5 MB.
- The menu is validated on the server: category and dish limits, price range, and picture addresses must start with `images/`, `/uploads/` or `https://`.
- Do not use the demo email, password or secret from this README in a real deployment.

---

## Deployment

### Website on Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project**, import the repository and deploy. No build command is needed.
3. Every push to the main branch redeploys automatically.

### Backend on Railway

1. Put the contents of the `backend` folder in a GitHub repository (or set the service's **Root Directory** to `/backend`).
2. In Railway, choose **New Project → Deploy from GitHub repo**. Railway runs `npm install` and `npm start` automatically.
3. In the service's **Variables** tab, add `NODE_ENV=production`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SESSION_SECRET` and `FRONTEND_ORIGIN` (your Vercel address).
4. In **Settings → Networking**, click **Generate Domain**.
5. Open `https://your-backend-domain/healthz`. You should see `{"ok":true}`.
6. **Keep data between redeploys:** add a Railway **Volume**, mount it at `/data`, and set `DATA_ROOT=/data`.

### Connecting the website to the backend

Add this line **before** the `menu.js` and `admin.js` scripts in each HTML page, using your backend address (no trailing slash):

```html
<script>window.API_BASE_URL = "https://your-backend-domain"</script>
```

Without this line, the Admin Sign In button is hidden on the live site and the built-in menu is used.

---

## Admin guide

1. Open the side menu (hamburger icon) and click **Admin Sign In**. Enter the admin email and password.
2. On the **menu page** a toolbar appears above the categories:
   - **+ Add dish** – fill in the form and save. Upload a picture or type a path such as `images/Kheer.jpg`.
   - **+ Add category** – enter a name and, if you like, a description and serving text.
   - **Edit menu texts** – change the titles and count lines. Use `{shown}`, `{total}` and `{q}` as placeholders.
   - **Reset to original menu** – brings back the 50 built-in dishes and texts.
3. On each dish card, use **Edit** and **Delete**. On each category button, use the pencil to edit and the **×** to delete.
4. On other pages, click editable text or pictures to change them. Changes are saved to the backend.
5. Click **Exit Admin** in the banner when you finish.

---

## Customizing for another restaurant

Use this checklist when you reuse the site for a new client:

- [ ] Restaurant name, logo text and page titles in every HTML file.
- [ ] Email address for orders, reservations and messages (search for `mailto:` in the JavaScript files).
- [ ] Phone number, address, opening hours and social links (header, side menu, footer, contact page).
- [ ] Menu: edit the built-in dishes and categories in `menu.js`, or enter them in the admin panel.
- [ ] Pictures: replace files in `images/`. Keep file names and the names used in the code identical, including capital letters.
- [ ] Colours and fonts in `style.css` (CSS variables at the top) and the Google Fonts link in the HTML `<head>`.
- [ ] Admin email, password and secret on the backend.
- [ ] Domain name, then update `FRONTEND_ORIGIN` on the backend.
- [ ] Use pictures you have the right to use.

---

## Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| Pictures show on your computer but not on Vercel | Vercel is case-sensitive. `Kheer.jpg` and `kheer.jpg` are different files. Make the file name and the name in the code match exactly. |
| The cart appears open or unstyled | The page cannot find `cart-styles.css`. Check the file name is exactly lowercase and committed. Remove any old `Cart.css`. |
| Admin Sign In button missing | `window.API_BASE_URL` is not set in the page, or the page was not redeployed. |
| Sign-in works but you are logged out immediately | Backend cookie settings. On the host, `NODE_ENV` must be `production` and `FRONTEND_ORIGIN` must exactly match the website address (no trailing slash). |
| "Not allowed by CORS" in the browser console | `FRONTEND_ORIGIN` on the backend does not match the website address. |
| Added dishes or uploaded pictures disappear | The host wiped the server's files on redeploy. Attach a persistent volume and set `DATA_ROOT`. |
| `Cannot GET /` at the backend address | Normal. The backend only answers on `/healthz` and `/api/...`. |
| `npm run dev` says "Missing script" | Add `"dev": "node server.js"` to the `scripts` in `backend/package.json`. |
| Admin changes are not visible after saving | Refresh with Ctrl+Shift+R to clear the cached page. |
| Email buttons do nothing | The visitor has no email app set up for `mailto:` links. |

---

## Known limitations and ideas

- No online payment. Orders go out as emails.
- Orders and reservations are not stored anywhere; they exist only in the email.
- Menu and page data are stored in a JSON file, which suits one restaurant and one admin. A database (for example MongoDB Atlas) and an image host (for example Cloudinary) would be safer for larger use.
- A single admin account.
- Possible next steps: WhatsApp ordering, a reservation inbox in the admin panel, online payment, multiple languages, order history.

---

## Author

Built by [Arvaa11](https://github.com/Arvaa11) as a practice project.

Add a licence of your choice (for example, "All rights reserved" if you plan to sell it to clients) before sharing the code publicly.
