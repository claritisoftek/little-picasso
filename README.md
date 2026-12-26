# Little Picasso

**[View live demo ↗](https://claritisoftek.github.io/little-picasso/)** · [Admin preview](https://claritisoftek.github.io/little-picasso/admin/)

The GitHub Pages demo runs in your browser. Explore the catalog and try checkout with sample data. The admin preview is a screenshot. No forms send personal details to a server.

An art supply shop that lets families explore 16 creative products by age, try a rotating model and find a project to make together.

**Node.js 24 · JavaScript · Canvas · PostgreSQL · Hatchable**

![Little Picasso homepage](docs/preview.jpg)

[Mobile view](docs/mobile.jpg) · [Admin panel](docs/admin.jpg) · [License](LICENSE)

## Try it locally

Use Node.js 24.2 or later with npm.

```sh
npm ci
npm run dev
```

Open [the homepage](http://127.0.0.1:5173/) and [the editor](http://127.0.0.1:5173/admin). Local development simulates an owner on the loopback interface. Keep the server on your own machine and use sample data only.

1. Filter by age, open a product and read its safety guidance.
2. Try the **3D Art Studio** and drag the pencils, crayons, paints or clay to rotate them.
3. Add supplies to the cart. Try `CREATE10` on a first order with a fictional email and check the order in `/admin`.

## How it works

[The storefront](public/store.js) constructs meshes and projects them onto a canvas. [The order service](api/orders.js) checks first-order eligibility, applies pricing on the server and updates stock with the order. Product safety notes and demonstration reviews are sample content. Check safety labels with the manufacturer before selling.

The local server runs the SQL migrations and sample catalog in an in-memory PGlite database. Orders, edits and uploaded images reset when the server stops. The browser may retain your cart. Run `npm test` to check total validation, order tracking, cancellation, stock restoration and conflicting edits.

## Hosting

Deploy the `public/`, `pages/`, `lib/`, `api/` and `migrations/` directories and `seed.sql` to a new Hatchable project. The production handlers use Hatchable’s database, storage and route permissions. Only project admins can use the manager. The local adapter in `scripts/` is for development only.

The demo uses cash on delivery and manual order status updates. Review product details, contact information, sample reviews and prices before launch. There is no card processor or courier integration.

## Build the Pages demo

Run `npm ci` and `npm run pages` with Node.js 24.2 or newer. Serve `dist/pages/` through a local HTTP server to preview the site. The `gh-pages` branch holds the published static files. The full application and its backend remain on `main`.

## License

Copyright © 2026 claritisoftek. The original application code is licensed under the [GNU General Public License](LICENSE), version 3 or any later version (`GPL-3.0-or-later`). It is provided without warranty.

Fredoka and Nunito retain their own licenses. See the [third-party notices](licenses/). The illustrations and product imagery were generated for this portfolio demonstration.
