// SPDX-License-Identifier: GPL-3.0-or-later
const fs = require("node:fs"),
  { JSDOM } = require("jsdom"),
  assert = require("node:assert/strict");
const get = (p) => fs.readFileSync(p, "utf8"),
  data = JSON.parse(
    get("seed.sql")
      .split("SELECT 1,1,'")[1]
      .split("' WHERE NOT EXISTS")[0]
      .replaceAll("''", "'"),
  ),
  wait = () => new Promise((r) => setTimeout(r, 80));
async function test(admin) {
  let html = get("public/index.html");
  if (admin) {
    let mod = await import("../pages/admin.js");
    await mod.default(
      {},
      {
        setHeader() {},
        send(s) {
          html = s;
        },
      },
    );
  }
  const dom = new JSDOM(html, {
      url: "https://test.example/",
      runScripts: "outside-only",
    }),
    w = dom.window,
    doc = w.document,
    $ = (s) => doc.querySelector(s),
    all = (s) => Array.from(doc.querySelectorAll(s)),
    go = (g) => $('[data-go="' + g + '"]').click();
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.HTMLCanvasElement.prototype.getContext = () => null;
  let calls = [];
  w.fetch = async (path, opts) => {
    calls.push(path);
    return {
      ok: true,
      json: async () =>
        path === "/api/content"
          ? { data, version: 1 }
          : path.startsWith("/api/admin/orders")
            ? []
            : { version: 2 },
    };
  };
  await w.eval(get(admin ? "public/manager.js" : "public/store.js"));
  await wait();
  if (admin) {
    assert.equal(all("details").length, 16);
    for (let t of all("[data-tab]").map((b) => b.dataset.tab)) {
      $('[data-tab="' + t + '"]').click();
      await wait();
      assert.ok($("h1"));
    }
    $("#save").click();
    await wait();
    assert.ok(calls.includes("/api/admin/content"));
    console.log("admin", calls);
    return;
  }
  assert.equal(all(".product").length, 13);
  go("Studio");
  go("model:2");
  assert.ok($("canvas"));
  go("Home");
  go("All");
  assert.equal(all(".product").length, 16);
  go("product:5");
  go("add:5");
  assert.match($("main").textContent, /2,693/);
  $("#lpPromo input").value = "CREATE10";
  $("#lpPromo").requestSubmit();
  assert.match($("main").textContent, /2,449/);
  go("Checkout");
  assert.ok($("#lpOrder"));
  console.log("store OK");
}
test(false)
  .then(() => test(true))
  .catch((e) => {
    console.error(String(e).slice(0, 300), e.stack?.split("\n").slice(-3));
    process.exitCode = 1;
  });
