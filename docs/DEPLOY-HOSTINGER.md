# Deploying to Hostinger

The live domain already runs on Hostinger (hPanel). This site needs no Node.js process: you upload static files and one PHP script.

## 1. Back up the current site

hPanel > Files > Backups > create a backup. Also download `public_html` with File Manager. The current site is replaced, so don't skip this.

## 2. Build

```bash
cp .env.example .env.local     # add GTM or GA4 IDs only if you have them
npm ci
npm run build
```

## 3. Create the database

1. hPanel > Databases > Management: create a database and a user. Note the full names (they start with `u123456789_`).
2. Open phpMyAdmin for that database > Import > `database/schema.sql`.

## 4. Create the mailbox

hPanel > Emails: create `website@adnannazir.com` (or change `mail_from`). Messages sent from an address that doesn't exist usually land in spam.

## 5. Add the private config

In File Manager, go one level **above** `public_html` and create a folder named `private`. Copy `public/api/config.sample.php` there as `config.php` and fill it in.

```
domains/adnannazir.com/
  private/config.php        <- credentials, not reachable from the web
  public_html/              <- the site
```

Create the salt with `openssl rand -hex 32`.

## 6. Upload

Upload the **contents** of `out/` to `public_html`, including the hidden `.htaccess`. Remove the old site's files first (you have the backup), so that old pages don't stay online.

Fastest way: zip the contents of `out/`, upload the zip, then use Extract in File Manager.

## 7. Check

- [ ] hPanel > Advanced > PHP Configuration shows PHP 8.1 or newer
- [ ] `https://adnannazir.com` loads and `http://` and `www.` redirect to it
- [ ] A made-up address shows the 404 page
- [ ] `https://adnannazir.com/api/config.sample.php` returns 403
- [ ] The contact form sends, the email arrives and the row is in `contact_submissions`
- [ ] hPanel > Performance: purge the cache/CDN after every upload
- [ ] Submit `https://adnannazir.com/sitemap.xml` in Google Search Console

## If the form fails

| Response | Meaning |
|---|---|
| 503 | `private/config.php` is missing or in the wrong place |
| 403 | The site's address isn't in `origins` |
| 429 | More than five messages in an hour from one address |
| 502 | Neither the database nor `mail()` worked; see hPanel > Advanced > PHP error log |

If the database is down, the message is still emailed.

## Rolling back

Restore the backup from step 1 in hPanel > Files > Backups.

## Alternative: Git deployment

hPanel can pull a repository, but it doesn't run the build. Deploy from a branch that contains only the contents of `out/`.
