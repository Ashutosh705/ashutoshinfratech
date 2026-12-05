# Ashutosh Infra & Tech Solutions — Official Corporate Website

Static, zero-build, SEO-ready corporate website for **Ashutosh Infra & Tech Solutions** (Civil Infrastructure Contracting & Government IT/Digital Solutions across Bihar).

## Project Structure

- `index.html` — Main responsive website covering all 7 sections (Header, Hero & Highlights, About Us, Core Services: Civil & IT, Registrations & Compliance, Strengths, Contact & Inquiry Form, Floating WhatsApp, Footer).
- `company-profile.html` — Interactive, print-ready Corporate Capability Statement.
- `assets/Ashutosh-Infra-Tech-Company-Profile.pdf` — Direct downloadable A4 PDF Company Profile brochure (`+91-9334534984` / Ashutosh Kumar).
- `assets/css/styles.css` — Custom Deep Navy, Slate, Amber, and Teal responsive corporate stylesheet.
- `assets/js/main.js` — Central `SITE_CONFIG` + interactive tabs, mobile menu, scroll highlights, and dual Web3Forms + Google Sheets submission handler.
- `google-apps-script/Code.gs` — Google Apps Script webhook to log every form submission automatically into Google Sheets.
- `assets/images/` — Custom SVG brand logo (`logo.svg`), `favicon.svg`, OpenGraph social card (`og-preview.jpg`), and optimized division/hero photography.
- `robots.txt`, `sitemap.xml`, `.nojekyll`, `CNAME.example` — GitHub Pages & search indexing files.

---

## Step 1: Connect Web3Forms (Gmail Email Notification)

1. Visit [https://web3forms.com/](https://web3forms.com/).
2. Enter your Gmail address and click **Create Access Key** (verify via the link sent to your Gmail).
3. Copy the Access Key and paste it into `assets/js/main.js` under `SITE_CONFIG.web3formsAccessKey`.

---

## Step 2: Connect Google Sheets (Automatic Lead Spreadsheet)

1. Go to [Google Sheets](https://sheets.google.com) and create a new spreadsheet (e.g., `Ashutosh Infra & Tech - Website Inquiries`).
2. Open **Extensions → Apps Script**.
3. Replace the default code with the contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs) and click **Save**.
4. Click **Deploy → New deployment**:
   - **Select type**: `Web app`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. Click **Deploy**, authorize permissions on your Google account, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. Paste that URL into `assets/js/main.js` under `SITE_CONFIG.googleSheetsWebhookUrl`.

Every form submission will now send an instant notification to your Gmail via Web3Forms **and** append a timestamped row (`Timestamp (IST)`, `Full Name`, `Organization`, `Phone Number`, `Service Required`, `Message`, `Page Source`) in your Google Sheet!

---

## Step 3: Update Registration Numbers (When Allotted)

Open `assets/js/main.js` and update `SITE_CONFIG.registrations` when Udyam, GSTIN, GeM Seller ID, RWD/BCD/WRD Enlistment, or ISO certificate numbers are finalized.

---

## Step 4: Deploy on GitHub Pages

```bash
git init
git add .
git commit -m "Initial launch: Ashutosh Infra & Tech Solutions website"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Then on GitHub:
1. Open your repository **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Your site goes live within 1–2 minutes at `https://<your-username>.github.io/<repo-name>/`.

---

## Step 5: Connect Custom `.in` Domain & Enable SSL (HTTPS)

1. In your domain registrar's DNS panel for `ashutoshinfratech.in`:
   - Add four **`A`** records pointing `@` to GitHub Pages IP addresses:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Add a **`CNAME`** record for `www` pointing to `<your-username>.github.io`.
2. In GitHub **Settings → Pages → Custom domain**, enter `ashutoshinfratech.in` and click **Save** (or rename `CNAME.example` to `CNAME` once DNS is pointed).
3. Once DNS propagates, check **Enforce HTTPS** in GitHub Pages settings for free automatic SSL.

---

## Step 6: Submit to Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console) and verify `https://ashutoshinfratech.in`.
2. Submit `https://ashutoshinfratech.in/sitemap.xml` under **Sitemaps** so Google indexes the company name, Bihar districts, and service pages rapidly.
