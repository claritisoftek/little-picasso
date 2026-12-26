// SPDX-License-Identifier: GPL-3.0-or-later
// Build a standalone visitor demo. No hosting credentials or database are used.
import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
  readdirSync,
  cpSync,
} from "node:fs";

const out = "dist/pages/";
mkdirSync(out, { recursive: true });
const demoFiles = /^(admin|manager|export)\.(css|js|html)$/;
function relative(text) {
  return text.replace(
    /(["'`(])\/(?=(?:art\/|[\w.-]+\.(?:js|woff2|svg|css)\b))/g,
    "$1./",
  );
}
function replace(text, target, replacement) {
  if (!text.includes(target)) throw Error("Update Pages build for " + target);
  return text.replace(target, replacement);
}
const json = read("seed.sql", "utf8")
  .split("SELECT 1,1,'")[1]
  .split("' WHERE NOT EXISTS")[0]
  .replaceAll("''", "'");
const data = JSON.parse(json);
cpSync("licenses", out + "licenses", { recursive: true });
for (const file of readdirSync("public")) {
  if (demoFiles.test(file)) continue;
  if (!/\.(html|css|js)$/.test(file) || file === "jar.js") {
    cpSync("public/" + file, out + file, { recursive: true });
    continue;
  }
  let text = relative(read("public/" + file, "utf8"));
  if (file === "index.html") {
    text = text.replace(
      "<head>",
      `<head>
<meta http-equiv="Content-Security-Policy" content="connect-src 'self'; form-action 'none'; base-uri 'self'">
<meta name="robots" content="noindex">
<script src="./demo.js"></script>`,
    );
  }
  text = text.replace(
    /href="\/admin">[^<]+<\/a>/g,
    'href="./admin/">Admin preview</a>',
  );
  if (file === "store.js") {
    // The tracking input is named id, so form.id can refer to the input.
    text = text.replaceAll("f.id ===", 'f.getAttribute("id") ===');
    const api = text.indexOf("async function api(");
    const content = text.indexOf('const response = await api("/api/content")');
    if (api < 0 || content < api) throw Error("Review demo API");
    text =
      text.slice(0, api) + "const api=window.demoShop;\n" + text.slice(content);
    text = replace(
      text,
      '<form id="lpOrder">',
      '<form id="lpOrder"><p>Sample checkout. No order will be sent.</p>',
    )
      .replace("Place order · Cash on delivery", "Simulate order")
      .replace("Order received", "Demo order complete")
      .replace("Keep your order number", "Try tracking sample order")
      .replace("</b>. Pay ", "</b>. Demo total ")
      .replace(" on delivery.</p>", "</p>")
      .replace("Track an order", "Track a demo order")
      .replace(
        'name="email"></label><button class="cta">Track order',
        'name="email" value="demo@example.com" readonly></label><button class="cta">Track order',
      );
  }
  write(out + file, text);
}
write(out + ".nojekyll", "");
cpSync("LICENSE", out + "LICENSE");
mkdirSync(out + "admin/", { recursive: true });
cpSync("docs/admin.jpg", out + "admin/preview.jpg");
const title = read("package.json", "utf8");
const name = JSON.parse(title).name;
write(
  out + "admin/index.html",
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Admin preview · ${name}</title><style>body{background:#f7f7f7;color:#202636;margin:0;font:16px/1.5 system-ui}main{max-width:1320px;margin:auto;padding:24px}header{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}h1{font-size:26px;margin:0}a{color:inherit}img{width:100%;border:1px solid #0001;border-radius:15px;box-shadow:0 6px 28px #17234515}</style></head><body><main><header><h1>Admin preview</h1><a href="../">← Back to the demo</a></header><p>This screenshot shows the manager with sample content. Editing is available in the full application.</p><img src="preview.jpg" alt="Manager interface with example settings"></main></body></html>`,
);
function demoShop() {
  const { products } = window.demoContent.data;
  const samples = {
    name: "Sample Customer",
    email: "demo@example.com",
    phone: "03000000000",
    city: "Karachi",
    address: "1 Example Street",
  };
  new MutationObserver(() => {
    for (const input of document.querySelectorAll("#lpOrder input[name]")) {
      if (!input.readOnly && Object.hasOwn(samples, input.name)) {
        input.value = samples[input.name];
        input.readOnly = true;
      }
    }
  }).observe(document, { childList: true, subtree: true });
  window.demoShop = async (path, body) => {
    if (path === "/api/content") return window.demoContent;
    if (path === "/api/orders") {
      const lines = Object.entries(body.cart).map(([i, qty]) => ({
        title: products[i].title,
        qty,
      }));
      return {
        id: "DEMO-" + Date.now().toString(36).toUpperCase(),
        total: body.total,
        lines,
        version: body.version + 1,
        status: "Packing · Demo only",
      };
    }
    if (path === "/api/track") {
      const receipt = JSON.parse(
        localStorage.getItem("lpBasket") || "{}",
      ).receipts?.find((o) => o.id === body.id.trim().toUpperCase());
      if (receipt) return receipt;
      throw Error("Enter a sample order number from this device.");
    }
    throw Error("This feature needs the full store.");
  };
}
write(
  out + "demo.js",
  "window.demoContent=" +
    relative(JSON.stringify({ version: 1, data })) +
    ";\n(" +
    demoShop.toString() +
    ")()\n",
);
