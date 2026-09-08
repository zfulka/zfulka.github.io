# Internal analytics setup – Microsoft Clarity

This file is for the website owner only. It is not linked from the public website.

The public pages contain Microsoft Clarity tracking code:

```html
https://www.clarity.ms/tag/yf14dkmz4k
```

Visitors do not see an Analytics section on the website.

## Where to see the data

Log in to Microsoft Clarity and open project:

```text
Fulka.eu
```

Project ID:

```text
yf14dkmz4k
```

## What you will see in Clarity

- visits and sessions
- pages visited
- approximate geography / countries
- referrers and traffic sources where available
- devices and browsers
- recordings of sessions
- heatmaps
- dead clicks / rage clicks where available

## Custom events prepared in the website

The local file `assets/analytics.js` sends Clarity custom events for:

- Contact Email Click
- Phone Click
- LinkedIn Click
- PDF Download Click
- Service Detail Click
- Request Form Open
- Request Form Submit
- Toola Live App Click

## Request form

The website includes a no-local-email enquiry form:

- English: `request.html`
- Czech: `poptavka.html`

It posts to:

```html
https://formsubmit.co/fulka@outlook.cz
```

The first form submission usually requires confirmation of the recipient email address. After confirmation, visitors can submit from the website without opening their local e-mail client.

## Public wording

There is no visible website section explaining analytics to visitors as a marketing block. Analytics is an internal owner-side tool for evaluating traffic and client targeting.
