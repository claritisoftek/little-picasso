// SPDX-License-Identifier: GPL-3.0-or-later
import { db } from "hatchable";
const seed = {
  shop: {
    name: "Little Picasso",
    tagline: "Art Today, Brighter Tomorrow",
    announcement: "Creativity brings happiness!",
    line1: "Small Hands",
    line2: "Big",
    line3: "Imagination",
    title:
      "Everything young creators need to explore, express and create a brighter tomorrow.",
    button: "Shop Art Supplies",
    hero: "",
    logo: "",
    offer: "Back-to-School Sale",
    gift: "Gift Creativity",
    giftText: "For birthdays and little milestones",
    free: 5000,
    fee: 250,
    code: "CREATE10",
    percent: 10,
    acceptOrders: true,
    help: "Please check the age label and warnings on the original package. Supervise every activity and keep small parts away from children under three.",
    shipping:
      "Cash on delivery. Keep your order number and email address to track progress.",
    learn:
      "Offer two materials, then let your child choose. Ask what they noticed when colors mixed or what they might change next time. Let them decide when the picture is finished.",
  },
  design: {
    ink: "#102857",
    pink: "#ed3883",
    teal: "#008b86",
    sun: "#ffda53",
    blue: "#127cca",
    motion: true,
    spinSpeed: 57,
    startModel: 0,
    cupColor: "#1ebdcb",
    showAge: true,
    showBenefits: true,
    showOffers: true,
    showLearning: true,
    showReviews: true,
  },
  products: [
    {
      title: "Rainbow Washable Markers",
      price: 1490,
      sale: 10,
      age: 4,
      group: "Coloring",
      details:
        "Twelve felt tips for bold lines and big blocks of color. Draw a garden using only dots.",
      safety: "Keep loose caps away from younger siblings.",
      available: true,
      image: "",
      tile: 0,
      stock: 60,
    },
    {
      title: "Watercolor Paint Set",
      price: 1890,
      sale: 0,
      age: 4,
      group: "Painting",
      details:
        "A brush and twelve watercolor pans. Paint a sunset by blending two wet stripes on paper.",
      safety: "Use a separate rinse cup and keep it away from drinks.",
      available: true,
      image: "",
      tile: 1,
      stock: 60,
    },
    {
      title: "Jumbo Rainbow Crayons",
      price: 980,
      sale: 20,
      age: 2,
      group: "Coloring",
      details:
        "Six easy-grip sticks for big, sweeping marks. Trace a favourite toy on a large sheet of paper.",
      safety: "Watch for broken pieces and remove them immediately.",
      available: true,
      image: "",
      tile: 2,
      stock: 60,
    },
    {
      title: "First Scissors Duo",
      price: 850,
      sale: 0,
      age: 5,
      group: "Tools",
      details:
        "Two pairs of round-ended scissors. Cut a paper fringe to give a lion a shaggy mane.",
      safety: "Sit beside an adult and pass scissors handle first.",
      available: true,
      image: "",
      tile: 3,
      stock: 60,
    },
    {
      title: "Little Artist Starter Kit",
      price: 4490,
      sale: 0,
      age: 6,
      group: "Bundles",
      details:
        "A carry case with pencils, markers, crayons and paints. Try drawing the same animal in three different materials.",
      safety: "Pack away loose parts and sharp tools after use.",
      available: true,
      image: "",
      tile: 4,
      stock: 60,
    },
    {
      title: "DIY Craft Mega Tub",
      price: 3490,
      sale: 30,
      age: 6,
      group: "Bundles",
      details:
        "A mix of pom-poms, craft sticks, fuzzy stems, shapes and googly eyes. Design a family of stick puppets.",
      safety:
        "Contains small parts and wire ends. Keep away from children under three.",
      available: true,
      image: "",
      tile: 5,
      stock: 60,
    },
    {
      title: "Spiral Sketch Pad",
      price: 790,
      sale: 0,
      age: 2,
      group: "Paper",
      details:
        "A top-bound pad with a sturdy kraft cover. Draw a tiny picture each day to create a month of memories.",
      safety: "An adult should check the binding before use.",
      available: true,
      image: "",
      tile: 6,
      stock: 60,
    },
    {
      title: "Bright Poster Paints",
      price: 2190,
      sale: 0,
      age: 4,
      group: "Painting",
      details:
        "Six jars of vivid poster paint for paper and card. Mix pairs of colors to discover new shades.",
      safety: "For use on paper only. Avoid skin and eye contact.",
      available: true,
      image: "",
      tile: 7,
      stock: 60,
    },
    {
      title: "Soft Modeling Clay",
      price: 1690,
      sale: 20,
      age: 4,
      group: "Clay",
      details:
        "Six resealable color tubs. Roll a small ball, then press a leaf into it to see the pattern of veins.",
      safety: "Check the ingredient label for allergens. Never eat the clay.",
      available: true,
      image: "",
      tile: 8,
      stock: 60,
    },
    {
      title: "Canvas Board Set",
      price: 1290,
      sale: 0,
      age: 5,
      group: "Paper",
      details:
        "Four ready-to-paint boards for a mini exhibition. Paint the same tree in four seasons.",
      safety: "Keep the edges of boards away from faces.",
      available: true,
      image: "",
      tile: 9,
      stock: 60,
    },
    {
      title: "Safari Scratch Art Book",
      price: 1190,
      sale: 10,
      age: 6,
      group: "Crafts",
      details:
        "Reveal rainbow animals by tracing patterns through the dark coating. Try stripes, waves and dots.",
      safety: "Use the stylus with an adult. Brush off scraps gently.",
      available: true,
      image: "",
      tile: 10,
      stock: 60,
    },
    {
      title: "Tie-Dye Studio Kit",
      price: 2990,
      sale: 0,
      age: 9,
      group: "Bundles",
      details:
        "Five dye colors for a weekend project. Practice a spiral fold on a cotton T-shirt before adding color.",
      safety:
        "Adult handling required for dye. Follow pack directions and wear protective gloves.",
      available: true,
      image: "",
      tile: 11,
      stock: 60,
    },
    {
      title: "Paint Your Own Dinosaurs",
      price: 1990,
      sale: 0,
      age: 6,
      group: "Crafts",
      details:
        "Wooden dinosaurs, a brush and six paint pots. Give each dinosaur a pattern to hide in an imaginary forest.",
      safety: "Check for rough edges and keep paint pots away from toddlers.",
      available: true,
      image: "",
      tile: 12,
      stock: 60,
    },
    {
      title: "Happy Days Stickers",
      price: 490,
      sale: 20,
      age: 4,
      group: "Stickers",
      details:
        "A colorful sheet of shiny stars, hearts and smiley faces. Make a sticker story on a folded card.",
      safety: "Small parts. Use on paper and keep out of mouths.",
      available: true,
      image: "",
      tile: 13,
      stock: 60,
    },
    {
      title: "Rainbow Brush Collection",
      price: 1290,
      sale: 0,
      age: 4,
      group: "Tools",
      details:
        "A selection of flat, round and fan brushes. Compare the lines they leave with a single color.",
      safety: "Rinse the brushes after use and check for loose bristles.",
      available: true,
      image: "",
      tile: 14,
      stock: 60,
    },
    {
      title: "Butterfly Coloring Kit",
      price: 1590,
      sale: 0,
      age: 5,
      group: "Coloring",
      details:
        "An illustrated coloring book and a rainbow of pencils. Try matching the patterns on the two wings.",
      safety: "An adult should sharpen pencils and collect the shavings.",
      available: true,
      image: "",
      tile: 15,
      stock: 60,
    },
  ],
  categories: [
    { title: "Coloring" },
    { title: "Painting" },
    { title: "Crafts" },
    { title: "Clay" },
    { title: "Paper" },
    { title: "Stickers" },
    { title: "Tools" },
    { title: "Bundles" },
  ],
  ages: [
    { ages: "2–3", label: "Little Explorers", minimum: 2 },
    { ages: "4–5", label: "Creative Learners", minimum: 4 },
    { ages: "6–8", label: "Big Dreamers", minimum: 6 },
    { ages: "9–12", label: "Young Artists", minimum: 9 },
  ],
  shelves: [
    { title: "Featured Art Supplies", products: "1, 2, 3, 4" },
    { title: "Creative Bundles", products: "5, 6, 12" },
    { title: "Best Sellers", products: "7, 8, 9, 10" },
    { title: "New Arrivals", products: "11, 12, 13, 14, 15, 16" },
    { title: "Gift Ideas", products: "5, 6, 12, 13, 16, 11" },
    { title: "Craft Kits", products: "6, 9, 11, 12, 13, 14" },
  ],
  activities: [
    {
      title: "A rainbow for rainy days",
      age: "15 min · Ages 4+",
      product: 2,
      skill: "Color mixing",
      one: "Paint six overlapping circles using red, blue and yellow. Leave the paper damp where the circles meet.",
      two: "Ask your child to predict the colors that will appear. Paint a second row in a different order.",
      three:
        "Once the circles dry, turn them into balloons with a few curved lines.",
    },
    {
      title: "Build a tiny clay garden",
      age: "20 min · Ages 4+",
      product: 9,
      skill: "Finger control",
      one: "Roll three small balls and flatten them with a thumb. These will be the flower centers.",
      two: "Pinch small petals and arrange them in a circle. Add long green stems.",
      three:
        "Compare the flowers, then count the petals on each one together. Put the clay back in its tubs.",
    },
    {
      title: "Turn scraps into a city",
      age: "25 min · Ages 6+",
      product: 6,
      skill: "Creative problem solving",
      one: "Collect clean paper scraps and arrange the biggest pieces as buildings on a sheet of card.",
      two: "Use sticks for bridges and tiny shapes for doors. Move the pieces until every building has a path.",
      three:
        "Glue with adult help and tell a story about someone who lives in the city.",
    },
  ],
  reviews: [
    {
      name: "Ayesha M.",
      text: "The chunky crayons were easy for my little one to hold. We covered the whole kitchen table with drawings.",
      rating: 5,
      sample: true,
    },
    {
      name: "Ali R.",
      text: "We took the art case on a train ride. My daughter drew every station and packed it up herself.",
      rating: 5,
      sample: true,
    },
    {
      name: "Hina S.",
      text: "My boys made a stop-motion story with the little clay animals. They asked to do it again the next morning.",
      rating: 5,
      sample: true,
    },
  ],
  benefits: [
    { title: "Beginner-friendly art supplies", action: "Art Supplies" },
    { title: "Safety tips for little hands", action: "Safety" },
    { title: "Creative learning", action: "Learn & Create" },
    { title: "Parent reviews", action: "Reviews" },
    { title: "Reuse your materials", action: "guide:2" },
  ],
};
export function check(ok, msg = "Invalid data", status = 400) {
  if (!ok) throw Object.assign(new Error(msg), { status });
}
export async function current() {
  const {
    rows: [r],
  } = await db.query("SELECT version,body FROM store_catalog WHERE id=1");
  return { version: Number(r.version), data: JSON.parse(r.body) };
}
export async function respond(req, res, action) {
  res.setHeader("Cache-Control", "private, no-store");
  try {
    if (req.method === "POST")
      check(
        req.headers["x-picasso"] === "1",
        "Refresh the page before trying again.",
        403,
      );
    const result = await action(req.body || {});
    res.json(result);
  } catch (e) {
    if (!e.status) throw e;
    res.status(e.status).json({ error: e.message });
  }
}
export const statuses = [
  "Received",
  "Packing",
  "Dispatched",
  "Delivered",
  "Cancelled",
];
function validate(v, t, k = "") {
  if (Array.isArray(t)) {
    check(
      Array.isArray(v) &&
        v.length >= 1 &&
        v.length <= (k === "products" ? 300 : 40),
      "Check " + k,
    );
    if (k === "shelves" || k === "ages" || k === "benefits")
      check(v.length === t.length);
    for (let a of v) validate(a, t[0]);
    return;
  }
  if (typeof t === "object") {
    check(
      v &&
        typeof v === "object" &&
        !Array.isArray(v) &&
        Object.keys(v).length === Object.keys(t).length,
    );
    for (let key of Object.keys(t)) validate(v[key], t[key], key);
    return;
  }
  check(typeof v === typeof t, "Check " + k);
  if (typeof t === "string") {
    if (["image", "hero", "logo"].includes(k))
      check(!v || /^\/api\/media\/[a-f0-9]{32}$/.test(v), "Invalid upload");
    else check(v.trim() && v.length <= 1600, "Check " + k);
    if (t.startsWith("#")) check(/^#[a-f0-9]{6}$/i.test(v), "Check " + k);
    if (k === "code")
      check(
        /^[A-Z0-9_-]{1,30}$/.test(v),
        "Use letters, digits, dash or underscore for the code",
      );
  }
  if (typeof t === "number")
    check(
      Number.isSafeInteger(v) &&
        v >=
          (["price", "rating", "age", "minimum", "product", "percent"].includes(
            k,
          )
            ? 1
            : 0) &&
        v <=
          ({
            sale: 90,
            percent: 75,
            rating: 5,
            age: 18,
            minimum: 18,
            startModel: 3,
            spinSpeed: 200,
            tile: 15,
          }[k] ?? 999999),
      "Check " + k,
    );
}
export function validData(v) {
  validate(v, seed);
  check(
    v.categories.every((c) => !["All", "Sale", "Wishlist"].includes(c.title)) &&
      new Set(v.categories.map((c) => c.title)).size === v.categories.length,
    "Check category names",
  );
  check(
    v.products.every((p) => v.categories.some((c) => c.title === p.group)),
    "Assign each product to an existing category",
  );
  check(
    v.shelves.every((s) =>
      s.products
        .split(",")
        .every(
          (id) => Number.isInteger(+id) && +id >= 1 && +id <= v.products.length,
        ),
    ) && v.activities.every((g) => g.product <= v.products.length),
    "Check product numbers in shelves and activities",
  );
  check(
    v.benefits.every((b) => seed.benefits.some((x) => x.action === b.action)),
    "Check benefit links",
  );
  check(JSON.stringify(v).length < 600000, "Catalog too large");
}
export function receipt(b, data, used) {
  let cfg = data.shop;
  check(cfg.acceptOrders, "Checkout is paused.", 409);
  let customer = {};
  for (let k of ["name", "email", "address", "city", "phone"]) {
    check(
      typeof b[k] === "string" && b[k].trim() && b[k].length <= 220,
      "Check " + k,
    );
    customer[k] = b[k].trim();
  }
  customer.email = customer.email.toLowerCase();
  check(
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(customer.email) &&
      /^[0-9+() .-]{7,30}$/.test(customer.phone) &&
      customer.phone.replace(/\D/g, "").length >= 7,
    "Check email and phone",
  );
  check(
    b.cart && Object.keys(b.cart).length && Object.keys(b.cart).length <= 100,
    "Check your cart",
  );
  let sub = 0;
  let lines = Object.entries(b.cart).map(([k, qty]) => {
    let p = data.products[k];
    check(
      /^\d{1,3}$/.test(k) &&
        p?.available &&
        Number.isInteger(qty) &&
        qty > 0 &&
        qty <= 99 &&
        qty <= p.stock,
      "An item is unavailable. Refresh your cart.",
      409,
    );
    let price = Math.round((p.price * (100 - p.sale)) / 100);
    sub += qty * price;
    return { sku: +k, title: p.title, qty, price };
  });
  check(
    !b.code || (b.code === cfg.code && !used),
    "Discount unavailable. Remove it and check the total.",
    409,
  );
  let shipping = sub >= cfg.free ? 0 : cfg.fee,
    saving = b.code ? Math.round((sub * cfg.percent) / 100) : 0,
    total = sub + shipping - saving;
  check(b.total === total, "The total changed. Refresh your cart.", 409);
  return { currency: "PKR", customer, lines, shipping, saving, total };
}

export function updated(result) {
  check(result.rows.length, "The catalog changed. Refresh and try again.", 409);
  return result.rows[0];
}
