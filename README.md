# PTPS Saudi Arabia site

One-page site (English + Arabic) hosted on GitHub Pages. SSL is issued free and
renewed automatically by GitHub once the domain's DNS points here.

Domain: `ptpscorp.sa.com` (DNS hosted at bNamed).

## 1. Publish on GitHub Pages

1. Create a public repository, e.g. `ccross1655/ptpscorp-sa`, and push these files to `main`.
2. Repository **Settings > Pages**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`.
3. In the same screen, enter `ptpscorp.sa.com` under **Custom domain** and save.
   GitHub adds a `CNAME` file to the repository for you.

## 2. DNS records at bNamed

In the bNamed control panel open the domain, go to its DNS / technical settings and add:

| Host  | Type  | Value                 |
|-------|-------|-----------------------|
| @     | A     | 185.199.108.153       |
| @     | A     | 185.199.109.153       |
| @     | A     | 185.199.110.153       |
| @     | A     | 185.199.111.153       |
| @     | AAAA  | 2606:50c0:8000::153   |
| @     | AAAA  | 2606:50c0:8001::153   |
| @     | AAAA  | 2606:50c0:8002::153   |
| @     | AAAA  | 2606:50c0:8003::153   |
| www   | CNAME | ccross1655.github.io. |

Remove any existing A, AAAA or CNAME records on `@` and `www` that point elsewhere
(such as a bNamed parking page). Leave MX and TXT records for email untouched.

If the site will live on a subdomain instead (e.g. `sa.ptpscorp.com`), add only one record:
`sa  CNAME  ccross1655.github.io.`

If the domain has a CAA record, it must allow `letsencrypt.org`.

## 3. SSL

1. Wait for DNS to propagate (minutes to a few hours). **Settings > Pages** shows "DNS check successful".
2. GitHub then issues the certificate automatically, usually within an hour.
3. Tick **Enforce HTTPS**.

No certificate needs to be bought from bNamed.

## Editing

Everything is in `index.html`. English text is in the HTML; the Arabic translations are in
the `ar` object in the script at the bottom. `?lang=ar` opens the page in Arabic.

The look follows www.ptpscorp.com (dark teal, cyan gradient buttons, Manrope headings, Inter text,
Tajawal for Arabic). Colours and fonts are set at the top of the `<style>` block. The logo, icons and
fonts are in `assets/`, so the page does not depend on files hosted on the main site.

## Contact form

GitHub Pages cannot send email by itself. To have enquiries emailed directly, create a free
[Web3Forms](https://web3forms.com) access key for the receiving address and put it in `FORM_KEY` in the
script in `index.html` (the key is meant to be public). While `FORM_KEY` is empty, or if sending fails,
the form opens the visitor's email app addressed to `FORM_TO`.

The form uses hCaptcha with the shared site key Web3Forms gives free accounts. hCaptcha must also be
switched on for the form in the Web3Forms dashboard, otherwise messages without a captcha are accepted.
