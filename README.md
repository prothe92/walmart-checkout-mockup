# Walmart Checkout Mockup

A front-end recreation of the Walmart cart and checkout flow, built with plain HTML, CSS, and JavaScript. No build step, no dependencies — just open a file.

**Live site:** https://prothe92.github.io/walmart-checkout-mockup/

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Cart review — line items, quantity steppers, promo code, order summary |
| `checkout.html` | Shipping and payment step — address, delivery speed, payment method, final summary |
| `styles.css` | Shared styles for the cart page |
| `script.js` | Cart behaviour: quantity, promo codes, item removal |

The two pages link to each other: **Continue to payment** on the cart goes to `checkout.html`, and the **Cart** step in the progress bar goes back.

## Try it

1. Change a quantity with the `+` / `−` steppers.
2. Apply promo code `SAVE10` on the cart page to see the total drop.
3. Click **Remove** on a line item to disable it.
4. Click **Continue to payment** to reach the checkout step.

Everything is client-side and nothing is submitted anywhere — it's a UI mockup.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Notes

- Prices and totals are hard-coded in the markup, so changing a quantity doesn't recalculate the summary. Wiring the summary to the line items would be the next step.
- All branding is used for a non-commercial UI study.
