# Partner link control

All hotel and tour buttons, and the partner list on `/disclosure/`, are generated from `partners.json`.
No dependencies. Needs Node 20 or newer. This folder is public, so keep passwords, API keys and payout details out of it.

## Turn a partner on

1. Sign in to the partner's dashboard and confirm this site is covered by your account.
2. **Expedia:** create a link for each area with the program's own link builder and paste each one, unchanged, into `expedia.links`. Only `default` (Los Angeles) is required. Blank areas use it.
3. **Viator:** create any one link in the dashboard and paste it into `viator.sampleLink`. The build reads your `pid` and `mcid` from it.
4. Set `enabled` to `true`, then run:

```
node tools/affiliate/build.mjs
node --test tools/affiliate/affiliate.test.mjs
node tools/affiliate/build.mjs --check
```

5. Commit, open a pull request, review, merge. GitHub Pages deploys `main`.

While a partner is off, its buttons are ordinary links with no commission claim. Extra tour sections stay hidden.

## Add a button to a page

Put a slot where the button should go, then run the build:

```
<!-- aff:stay place="lacityguide-my-page" area="Pasadena, California" look="inline" --><!-- /aff -->
<!-- aff:toursblock place="lacityguide-my-page" title="Tours nearby" --><!-- /aff -->
```

`look` is `inline` for the gold button, or the page's own button class.

## Measuring

`growth.js` still sends `affiliate_click` to GA4 with `partner`, `placement` and `page_path`. The new `monetized` value is `yes` or `no`. Do not click or book through your own links to test them.

## Roll back

- One partner: set `enabled` to `false`, run the build, merge.
- Everything: revert the merge commit on `main`.

## Travelpayouts offers

Create the link in Travelpayouts (Tools, Links), then paste the `https://tp.st/` link into `travelpayouts.offers.<name>.link` in `partners.json`. Put the offer on a page with:

```
<!-- aff:offer offer="pickups" place="lacityguide-my-page" title="Heading" --><!-- /aff -->
```

An offer with no link shows nothing. Do not install the Travelpayouts Drive script: it rewrites existing Viator and Expedia links.

Second-choice partners go in `travelpayouts.more`, keyed by `tours` or an offer name. They appear as an "Other options" line under the main button.
