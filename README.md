# BIBHU TDM ARENA

Independent community **BGMI 1v1 TDM** tournament registration website built with HTML5, CSS3, Vanilla JavaScript, and FormSubmit.

> **Disclaimer:** BIBHU TDM ARENA is an independent community tournament website and is not affiliated with, endorsed by, or officially connected to BGMI or KRAFTON, Inc.

---

## Project Structure

- `index.html` — Semantic HTML5 structure (Navigation, Hero, Tournament Info, Rules, Registration Form, Contact, Footer)
- `style.css` — Mobile-first black and red esports theme
- `script.js` — `ADMIN_CONFIG` settings, client-side validation (including Indian mobile number validation), spam honeypot guard, and FormSubmit AJAX integration
- `README.md` — Setup, FormSubmit verification, GitHub, Vercel deployment, and mobile testing guide

---

## Admin Configuration

Open `script.js` and edit the `ADMIN_CONFIG` object at the top of the file:

- `tournamentDate`: Update from `'To be announced'` to your match date (e.g., `'15 Dec 2026'`)
- `matchTiming`: Update from `'To be announced'` to your match time (e.g., `'8:00 PM IST'`)
- `registrationOpen`: Set to `true` to accept registrations or `false` to display the closed banner
- `slots`: Update from `'To be announced'` to your slot cap (e.g., `'32 Players'`)
- `prizePool`: Update from `'Not announced yet'` when prize details are finalized
- `rules`: Add, remove, or edit strings inside the `rules` array
- `whatsappNumber`: Enter digits with country code (e.g., `'919876543210'`) to enable the clickable WhatsApp support button

---

## 1. Run Locally

FormSubmit requires `http://` or `https://` (it will not work if you double-click `index.html` via `file://`).

Run a local HTTP server inside the project folder using any of these options:

- **Python:** `python -m http.server 5500`
- **Node.js:** `npx serve .`
- **VS Code:** Right-click `index.html` -> **Open with Live Server**

Then visit `http://localhost:5500` (or the port printed in your terminal).

---

## 2. Connect & Verify FormSubmit (`bibhudatas97@gmail.com`)

1. Make sure the site is running on `http://localhost:...` or your live `https://...vercel.app` URL.
2. Fill out the registration form once with sample test details and click **Submit Registration**.
3. Open **Gmail** for `bibhudatas97@gmail.com` (check **Inbox**, **Spam**, or **Promotions**).
4. Open the **FormSubmit** activation email and click **Activate Form**.
5. *(Optional)* After activation, FormSubmit can provide an obfuscated random endpoint string instead of your raw email address—if you switch to it, update `formSubmitEndpoint` in `script.js`.
6. Submit one more test registration to confirm you receive an email titled **`New BGMI TDM Registration`** containing all player fields.

---

## 3. Upload to GitHub

```bash
git init
git add .
git commit -m "Initial BIBHU TDM ARENA website"
git branch -M main
git remote add origin https://github.com/<your-username>/bibhu-tdm-arena.git
git push -u origin main
```

---

## 4. Deploy on Vercel

1. Sign in to [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New... -> Project**.
3. Import your `bibhu-tdm-arena` repository.
4. Keep **Framework Preset** as **Other** (static HTML/CSS/JS requires no build command or output directory override).
5. Click **Deploy** and wait for your live `.vercel.app` URL.

---

## 5. Test Registration from a Mobile Phone

1. Open your live `https://<your-project>.vercel.app` URL on your phone (or test locally if your phone and PC are on the same Wi-Fi using `http://<your-pc-local-ip>:5500`).
2. Check mobile layout: hamburger menu, readability, no horizontal scrolling.
3. Test invalid inputs (empty fields, letters in Character ID, invalid phone number like `12345`) and verify inline errors appear cleanly.
4. Submit a valid test registration and confirm:
   - Button shows loading spinner and prevents double-taps.
   - Green success message appears only after completion.
   - Email arrives at `bibhudatas97@gmail.com` with subject `New BGMI TDM Registration`.
