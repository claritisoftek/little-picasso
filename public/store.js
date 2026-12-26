// SPDX-License-Identifier: GPL-3.0-or-later
(async () => {
  const root = document.getElementById("lpStore");
  try {
    async function api(path, data) {
      let res = await fetch(
        path,
        data
          ? {
              method: "POST",
              headers: {
                "x-picasso": "1",
                "Content-Type":
                  data instanceof File ? data.type : "application/json",
              },
              body: data instanceof File ? data : JSON.stringify(data),
            }
          : { cache: "no-store" },
      );
      let obj = await res.json();
      if (!res.ok) throw Error(obj.error || "Please try again");
      return obj;
    }

    const response = await api("/api/content"),
      catalog = response.data,
      shop = catalog.shop,
      design = catalog.design,
      products = catalog.products;
    document.title = shop.name;
    for (let key of ["ink", "pink", "sun", "blue", "teal"])
      root.style.setProperty("--" + key, design[key]);
    const esc = (s) =>
      String(s)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
    const money = (v) => "PKR " + v.toLocaleString("en-US");
    const icons = {
      cart: "M2 3h3l3 13h12l2-10H6 M11 20a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 1 1 2.4 0 M20 20a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 1 1 2.4 0",
      heart:
        "M12 21C10 19 2 14 2 8A5.5 5.5 0 0 1 12 5A5.5 5.5 0 0 1 22 8C22 14 14 19 12 21Z",
      user: "M17 7a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M3 21q0-7 9-7t9 7Z",
      search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0 M15 15l6 6",
      arrow: "M3 12h17m-6-6 6 6-6 6",
      truck:
        "M2 17V5h12v12H8m-4 0H2M14 9h5l3 5v3h-2m-6 0h2 M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
      shield: "M12 2Q8 5 3 5v6q1 8 9 11 8-3 9-11V5q-5 0-9-3ZM8 12l3 3 5-6",
      star: "m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z",
      leaf: "M20 2Q19 5 11 5 1 7 4 17 15 23 20 11Z M2 22l12-11",
      bulb: "M9 18h6M10 22h4M9 15C0 5 10 2 12 2s12 3 3 13",
    };
    const icon = (k, size = 20, color = "currentColor", fill = "none") =>
      '<svg aria-hidden="true" width="' +
      size +
      '" height="' +
      size +
      '" viewBox="0 0 24 24" fill="' +
      fill +
      '" stroke="' +
      color +
      '" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      icons[k] +
      '"/></svg>';
    const svg = (cl, v, b) =>
      '<svg aria-hidden="true" class="' +
      cl +
      '" viewBox="0 0 ' +
      v +
      '">' +
      b +
      "</svg>";
    const rainbow = svg(
      "doodle lpRainbow",
      "100 75",
      ["#ff5994", "#ff9a48", "#ffe151", "#26cdb5", "#568fee", "#ac77ea"]
        .map(
          (c, i) =>
            '<path d="M' +
            (5 + i * 7) +
            " 70C" +
            (5 + i * 7) +
            " " +
            (-10 + 9 * i) +
            " " +
            (95 - i * 7) +
            " " +
            (-10 + 9 * i) +
            " " +
            (95 - i * 7) +
            ' 70" fill="none" stroke="' +
            c +
            '" stroke-width="8" stroke-linecap="round"/>',
        )
        .join(""),
    );
    const sun = svg(
      "doodle lpSun",
      "100 100",
      '<circle cx="50" cy="50" r="30" fill="#ffdc45"/>' +
        Array.from(
          { length: 10 },
          (_, i) =>
            '<path d="M50 11v-9" stroke="#ffc423" stroke-width="6" stroke-linecap="round" transform="rotate(' +
            i * 36 +
            ' 50 50)"/>',
        ).join("") +
        '<path d="M39 41v4m21-4v4m-19 9q9 17 18 0" fill="none" stroke="#422c39" stroke-width="4" stroke-linecap="round"/>',
    );
    const logoArt = svg(
      "lpLogoArt",
      "54 55",
      '<g transform="rotate(-29 25 25)"><path d="M18 22Q0 13 17 2Q18 10 25 12Q28 21 18 22" fill="#ffb42c"/><path d="M17 22l10-3 3 10-10 3" fill="#05b5bd"/><path d="M20 32l10-3 3 26Z" fill="#1078df"/></g><circle cx="34" cy="9" r="5" fill="#f64687"/><circle cx="43" cy="21" r="4" fill="#ffae23"/><circle cx="9" cy="31" r="5" fill="#6cc63b"/><circle cx="21" cy="41" r="4" fill="#a069ee"/>',
    ).replace("<svg ", '<svg style="width:1.5em" ');

    const logo =
      shop.name === "Little Picasso" && !shop.logo
        ? '<button class="lpLogo" data-go="Home">' +
          logoArt +
          '<span>Little <span style="color:#ed3982">P</span><span style="color:#ffa010">ic</span><span style="color:#08a987">a</span><span style="color:#6256d9">s</span><span style="color:#ed3982">s</span>o<small>' +
          esc(shop.tagline) +
          "</small></span></button>"
        : '<button class="lpLogo" data-go="Home">' +
          (shop.logo
            ? '<img alt="" style="height:2em" src="' + shop.logo + '">'
            : logoArt) +
          "<span>" +
          esc(shop.name) +
          "<small>" +
          esc(shop.tagline) +
          "</small></span></button>";
    const gift = svg(
      "doodle present",
      "100 100",
      '<path d="M50 35 C-9 4 44 -4 50 35C58 -9 109 11 50 35Z" stroke="#0879b4" stroke-width="9" fill="none"/><rect x="11" y="39" width="78" height="58" rx="5" fill="#ffc029"/><rect x="5" y="32" width="90" height="18" rx="4" fill="#ffdb56"/><path d="M50 32V97" stroke="#158dd7" stroke-width="16"/>',
    );
    function animal(i) {
      let fur = ["#ffb53a", "#95b9d6", "#ff9051", "#fffdf6"][i],
        bg = ["#fff1b8", "#daf5ff", "#ffe0d6", "#dcf8df"][i],
        black = "#22273c",
        ear = i === 3 ? black : fur;
      return svg(
        "animal",
        "100 100",
        '<circle cx="50" cy="50" r="50" fill="' +
          bg +
          '"/>' +
          [1, -1]
            .map(
              (s) =>
                '<g transform="translate(50 0) scale(' +
                s +
                ' 1)">' +
                (i === 2
                  ? '<path d="M12 36L36 13Q42 24 33 54Z" fill="#f77e3d"/><path d="M22 34L33 23 31 42Z" fill="#ffccb1"/>'
                  : '<ellipse cx="24" cy="' +
                    (i === 1 ? 51 : 31) +
                    '" rx="' +
                    (i === 1 ? 18 : 13) +
                    '" ry="' +
                    (i === 1 ? 22 : 14) +
                    '" fill="' +
                    ear +
                    '"/><ellipse cx="' +
                    (i === 1 ? 31 : 24) +
                    '" cy="' +
                    (i === 1 ? 51 : 31) +
                    '" rx="7" ry="' +
                    (i === 1 ? 16 : 7) +
                    '" fill="' +
                    (i === 3 ? black : "#f7a597") +
                    '"/>') +
                "</g>",
            )
            .join("") +
          '<ellipse cx="50" cy="54" rx="' +
          (i === 1 ? 26 : 35) +
          '" ry="31" fill="' +
          fur +
          '"/>' +
          [1, -1]
            .map(
              (s) =>
                '<g transform="translate(50 0) scale(' +
                s +
                ' 1)">' +
                (i === 3
                  ? '<ellipse cx="15" cy="53" rx="11" ry="14" fill="#22273c" transform="rotate(-24 15 53)"/>'
                  : i === 2
                    ? '<path d="M0 82Q22 84 37 55Q17 52 0 69" fill="#fff5dd"/>'
                    : i === 0
                      ? '<path d="M2 23l-2 15-2-15M8 24l1 12 6-10 M34 51l-11 4 11 3M33 61l-10 2 8 5" fill="#71391f"/><ellipse cx="7" cy="69" rx="13" ry="10" fill="#fff9dd"/>'
                      : "") +
                '<ellipse cx="14" cy="52" rx="4.5" ry="5.5" fill="#171a29"/><circle cx="15" cy="50" r="1.6" fill="white"/><ellipse cx="22" cy="62" rx="5.4" ry="3" fill="#f88d8d" opacity=".85"/></g>',
            )
            .join("") +
          (i === 1
            ? '<path d="M49 62 Q48 88 63 76" stroke="#769ab9" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M46 66h6m-5 6h6" stroke="#557995" stroke-width="2"/>'
            : '<path d="M44 60Q50 58 56 60Q53 68 50 67Q47 67 44 60" fill="#34252c"/><path d="M50 66q0 9 8 5M50 66q0 9-8 5" fill="none" stroke="#34252c" stroke-width="2.2" stroke-linecap="round"/>'),
      );
    }
    const art = [
      rainbow + sun,
      svg(
        "",
        "100 80",
        '<path d="M50 34v43M50 62Q15 63 14 42Q35 40 50 62Q60 35 84 41Q75 63 50 62" fill="#41bf8a" stroke="#14866d" stroke-width="4"/>' +
          Array.from(
            { length: 6 },
            (_, i) =>
              '<ellipse cx="50" cy="18" rx="10" ry="15" fill="#ff6389" transform="rotate(' +
              i * 60 +
              ' 50 32)"/>',
          ).join("") +
          '<circle cx="50" cy="32" r="11" fill="#ffde39"/>',
      ),
      svg(
        "",
        "100 80",
        '<path d="M6 69V35L26 20 46 35V69" fill="#ff9f20"/><path d="M42 69V27L62 8 82 27V69" fill="#755bd4"/><path d="M16 69V50H28V69M57 69V47H70V69" fill="#ffdb59"/><path d="M50 30h9v10h-9M66 30h9v10h-9" fill="white"/>',
      ),
    ];

    const items = products.map((p) => [
        p.title,
        p.price,
        p.age,
        p.group,
        esc(p.details),
        esc(p.safety),
      ]),
      groups = ["All", ...catalog.categories.map((c) => c.title)],
      ages = catalog.ages.map((a) => [esc(a.ages), esc(a.label), a.minimum]),
      guides = catalog.activities.map((a) => [
        esc(a.title),
        esc(a.age),
        a.product - 1,
        esc(a.skill),
        esc(a.one),
        esc(a.two),
        esc(a.three),
      ]),
      reviews = catalog.reviews.map((r) => [esc(r.name), esc(r.text)]);
    const keys = [
      "Featured Art Supplies",
      "Creative Bundles",
      "Best Sellers",
      "New Arrivals",
      "Gift Ideas",
      "Craft Kits",
    ];
    const sets = Object.fromEntries(
      keys.map((k, i) => [
        k,
        catalog.shelves[i].products
          .split(",")
          .map((v) => Number(v) - 1)
          .filter((i) => products[i].available),
      ]),
    );
    const defaults = shop;
    let stop3D = () => {},
      kind = design.startModel,
      paused =
        !design.motion ||
        (typeof matchMedia === "function" &&
          matchMedia("(prefers-reduced-motion: reduce)").matches);
    const models = ["Pencils", "Crayons", "Paints", "Clay"];
    function stage(small = false) {
      return (
        '<div class="artStage ' +
        (small ? "mini" : "fullArt") +
        '"><canvas aria-label="Rotating 3D ' +
        models[kind] +
        '"></canvas>' +
        (small
          ? btn("Studio", "Play in 3D", "pop3")
          : '<div class="lpFlex">' +
            btn("left", "Turn left", "chip") +
            btn("spin", paused ? "Play" : "Pause", "chip") +
            btn("right", "Turn right", "chip") +
            "</div>") +
        "</div>"
      );
    }
    function studio() {
      return (
        '<h1>3D Art Studio</h1><p>Choose a supply and drag to spin it around.</p><div class="pills">' +
        models
          .map((m, i) =>
            btn("model:" + i, m, "chip " + (kind === i ? "active" : "")),
          )
          .join("") +
        "</div>" +
        stage() +
        '<div class="lpBetween"><small>Illustrative 3D model</small>' +
        cta("product:" + artLink(kind), "Shop this set") +
        "</div>"
      );
    }
    const artLink = (k) => [15, 2, 7, 8][k];
    function mesh(j) {
      let faces = [],
        cos = Math.cos,
        sin = Math.sin,
        C = ["#f04678", "#ff9031", "#ffd537", "#29c789", "#219fff", "#9555ee"];
      function solid(x, z, tilt, profile, n = 16) {
        let prev;
        for (let [h, r, col] of profile) {
          let pts = Array.from({ length: n }, (_, i) => {
            let a = (i * 2 * Math.PI) / n,
              v = r * cos(a);
            return [
              x + v * cos(tilt) + h * sin(tilt),
              h * cos(tilt) - v * sin(tilt),
              z + r * sin(a),
            ];
          });
          if (prev)
            pts.forEach((p, i) => {
              let k = (i + 1) % n;
              faces.push([
                [prev[i], pts[i], pts[k], prev[k]],
                parseInt(col.slice(1), 16),
              ]);
            });
          prev = pts;
        }
      }
      if (j < 2) {
        C.forEach((c, i) => {
          let a = (i * Math.PI) / 3,
            h = 1.06 + 0.23 * cos(2 * a),
            r = j ? 0.146 : 0.115,
            d = 0.55 * cos(a);
          if (j)
            solid(d, 0.48 * sin(a), d * 0.73, [
              [-0.69, 0, c],
              [-0.69, r, c],
              [0.33, r, c],
              [0.38, r, "#283763"],
              [0.43, r, c],
              [0.47, r, "#283763"],
              [0.56, r, c],
              [0.59, r * 0.82, c],
              [h - 0.04, 0.053, c],
              [h, 0, c],
            ]);
          else
            solid(
              d,
              0.49 * sin(a),
              d * 0.58,
              [
                [-0.55, 0, c],
                [-0.55, r, c],
                [h - 0.32, r, c],
                [h - 0.12, 0.048, "#f5cf93"],
                [h, 0, c],
              ],
              8,
            );
        });
        solid(
          0,
          0,
          0,
          [
            [-1.12, 0, "#095d86"],
            [-1.12, 0.66, "#22a7c3"],
            [-1.05, 0.72, "#16abc1"],
            [-0.85, 0.735, "#15b8c4"],
            [-0.81, 0.74, "#fff2a3"],
            [-0.18, 0.8, design.cupColor],
            [-0.13, 0.86, "#fade42"],
            [-0.02, 0.86, "#ffca29"],
            [0.01, 0.82, "#ffea61"],
            [0.01, 0.74, "#fff19b"],
            [-0.08, 0.7, "#13738f"],
            [-0.15, 0, "#17566b"],
          ],
          32,
        );
      } else
        C.forEach((c, i) => {
          let a = ((i % 3) * 2 * Math.PI) / 3,
            y = i < 3 ? -1 : 0.025,
            r = 0.465;
          let b = [
            [0, 0, c],
            [0, 0.4, c],
            [0.05, r, c],
            [0.64, r, c],
            [0.72, r - 0.05, c],
            [0.73, r, "#fffbea"],
            [0.91, r, "#fffcf5"],
            [0.94, 0.42, "#ffffff"],
            [0.94, 0.34, j === 3 ? c : "#fafafa"],
            [0.94, 0.19, j === 3 ? c : "#fafafa"],
            [0.94, 0, j === 3 ? c : "#fafafa"],
          ];
          if (j === 3) {
            b[7][2] = c;
            b[5][2] = c;
            b[6][2] = c;
            b[3][2] =
              "#" +
              ((parseInt(c.slice(1), 16) & 0xfefefe) / 2 + 0x757575)
                .toString(16)
                .padStart(6, "0");
          }
          solid(
            0.62 * cos(a),
            0.62 * sin(a),
            0,
            b.map(([h, r, c]) => [y + h, r, c]),
            20,
          );
        });
      return faces;
    }
    function start3D() {
      stop3D();
      let cv = root.querySelector(".artStage canvas");
      if (!cv?.getContext) return;
      let ctx = cv.getContext("2d");
      if (!ctx) return;
      let shape = mesh(kind),
        step = 0,
        last = 0,
        frame = 0,
        down = null,
        yaw = 0.34,
        pitch = kind > 1 ? 0.36 : 0.23,
        mini = page === "Home";
      cv.width = cv.height = mini ? 320 : 780;
      function draw() {
        let width = cv.width,
          S = width * 0.314,
          A = Math.cos(yaw),
          B = Math.sin(yaw),
          D = Math.cos(pitch),
          E = Math.sin(pitch),
          off = width * (0.485 + 0.026 * Math.sin(step * 2));
        ctx.clearRect(0, 0, width, width);
        ctx.save();
        ctx.translate(width * 0.5, width * 0.91);
        ctx.scale(1, 0.15);
        let shade = ctx.createRadialGradient(0, 0, 0, 0, 0, width * 0.35);
        shade.addColorStop(0, "#1622524a");
        shade.addColorStop(1, "#16225200");
        ctx.fillStyle = shade;
        ctx.fillRect(-width / 2, -width / 2, width, width);
        ctx.restore();
        let visible = [];
        for (let [face, col] of shape) {
          let zsum = 0,
            pts = face.map(([x, y, z]) => {
              let u = x * A + z * B,
                v = z * A - x * B,
                f = v * D + y * E;
              zsum += f;
              return [u, y * D - v * E, f];
            });
          let [p, q, r, s] = pts,
            [a, b, c] = q.map((x, i) => x - p[i]),
            [d, e, f] = s.map((x, i) => x - p[i]),
            nx = b * f - c * e,
            ny = c * d - a * f,
            nz = a * e - b * d,
            L = Math.hypot(nx, ny, nz);
          if (L < 1e-7) {
            [d, e, f] = r.map((x, i) => x - p[i]);
            nx = b * f - c * e;
            ny = c * d - a * f;
            nz = a * e - b * d;
            L = Math.hypot(nx, ny, nz);
          }
          if (L < 1e-7) {
            [a, b, c] = r.map((x, i) => x - p[i]);
            [d, e, f] = s.map((x, i) => x - p[i]);
            nx = b * f - c * e;
            ny = c * d - a * f;
            nz = a * e - b * d;
            L = Math.hypot(nx, ny, nz);
          }
          if (!L || nz * 7 < 0) continue;
          let light =
              0.69 +
              0.43 * Math.max(0, (-0.52 * nx + 0.72 * ny + 0.46 * nz) / L),
            shine =
              52 *
              Math.pow(
                Math.max(0, (-0.31 * nx + 0.45 * ny + 0.837 * nz) / L),
                18,
              );
          let color =
            "rgb(" +
            [16, 8, 0]
              .map((t) =>
                Math.min(255, Math.round(((col >> t) & 255) * light + shine)),
              )
              .join(",") +
            ")";
          visible.push([zsum, pts, color]);
        }
        visible.sort((a, b) => a[0] - b[0]);
        ctx.lineJoin = "round";
        ctx.lineWidth = 1;
        for (let [, pts, color] of visible) {
          ctx.beginPath();
          for (let [x, y, z] of pts) {
            let k = (S * 7) / (7 - z);
            ctx.lineTo(width / 2 + x * k, off - y * k);
          }
          ctx.closePath();
          ctx.fillStyle = ctx.strokeStyle = color;
          ctx.fill();
          ctx.stroke();
        }
      }
      function loop(t) {
        if (t - last >= 32) {
          let delta = Math.min(0.06, (t - last) / 1000);
          last = t;
          if (
            !paused &&
            down === null &&
            cv.getBoundingClientRect().bottom > 0 &&
            cv.getBoundingClientRect().top < innerHeight
          ) {
            step += delta;
            yaw += (delta * design.spinSpeed) / 100;
            draw();
          }
        }
        frame = requestAnimationFrame(loop);
      }
      cv.onpointerdown = (e) => {
        if (mini) return;
        cv.setPointerCapture(e.pointerId);
        down = [e.clientX, e.clientY];
      };
      cv.onpointermove = (e) => {
        if (!down) return;
        yaw += (e.clientX - down[0]) * 0.018;
        pitch = Math.max(
          -0.45,
          Math.min(0.85, pitch + (e.clientY - down[1]) * 0.012),
        );
        down = [e.clientX, e.clientY];
        draw();
      };
      cv.onlostpointercapture =
        cv.onpointercancel =
        cv.onpointerup =
          () => (down = null);
      for (let k of ["left", "right", "spin"]) {
        let b = root.querySelector('[data-go="' + k + '"]');
        if (b)
          b.onclick = (e) => {
            e.stopPropagation();
            if (k === "spin") {
              paused = !paused;
              b.textContent = paused ? "Play" : "Pause";
            } else yaw += k === "left" ? -0.55 : 0.55;
            draw();
          };
      }
      draw();
      frame = requestAnimationFrame(loop);
      stop3D = () => cancelAnimationFrame(frame);
    }

    let state = {
      settings: { ...defaults },
      edits: {},
      cart: {},
      saved: [],
      discount: false,
      receipts: [],
    };
    let page = "Home",
      arg = "",
      sort = "Featured",
      age = "",
      group = "All",
      review = 0,
      history = [],
      message = "",
      editing = 0;

    try {
      let local = JSON.parse(localStorage.getItem("lpBasket"));
      if (local) {
        state.cart = Object.fromEntries(
          Object.entries(local.cart || {}).filter(
            ([i, n]) =>
              products[i]?.available && Number.isInteger(n) && n > 0 && n <= 99,
          ),
        );
        state.saved = local.saved.filter((i) => products[i]?.available);
        state.receipts = local.receipts || [];
      }
    } catch {}
    function persist() {
      try {
        localStorage.setItem(
          "lpBasket",
          JSON.stringify({
            cart: state.cart,
            saved: state.saved,
            receipts: state.receipts,
          }),
        );
      } catch {}
    }
    const cfg = () => shop,
      name = (i) => esc(products[i].title),
      before = (i) => items[i][1],
      sale = (i) => products[i].sale,
      price = (i) => Math.round((before(i) * (100 - sale(i))) / 100);
    const productPic = (i) => {
      let p = products[i],
        t = p.tile;
      return (
        '<span class="pack"><span class="artImg" role="img" aria-label="' +
        name(i) +
        '" style="' +
        (p.image
          ? "background:url(" + p.image + ") center/contain no-repeat"
          : "background-position:" +
            ((t % 4) * 100) / 3 +
            "% " +
            (Math.floor(t / 4) * 100) / 3 +
            "%") +
        '"></span></span>'
      );
    };
    const moneyTag = (i) =>
      '<span class="cost">' +
      money(price(i)) +
      (sale(i) ? "<del>" + money(before(i)) + "</del>" : "") +
      "</span>";

    const btn = (to, label, cl = "") =>
      "<button " +
      (to.startsWith("review:")
        ? 'aria-label="' +
          (to === "review:1" ? "Next review" : "Previous review") +
          '" '
        : to.startsWith("minus:")
          ? 'aria-label="Reduce quantity" '
          : to.startsWith("plus:")
            ? 'aria-label="Increase quantity" '
            : "") +
      'class="' +
      cl +
      '" data-go="' +
      esc(to) +
      '">' +
      label +
      "</button>";
    const cta = (to, label, cl = "") => btn(to, label, "cta " + cl);
    const wish = (i) =>
      '<button data-go="wish:' +
      i +
      '" class="save" aria-label="Save ' +
      name(i) +
      '" aria-pressed="' +
      state.saved.includes(i) +
      '">' +
      icon(
        "heart",
        "1.3em",
        "currentColor",
        state.saved.includes(i) ? "currentColor" : "none",
      ) +
      "</button>";
    const grid = (ids, n = 4) =>
      ids.length
        ? '<div class="grid" style="--cols:' +
          n +
          '">' +
          ids
            .map(
              (i) =>
                '<article class="product">' +
                btn(
                  "product:" + i,
                  productPic(i) +
                    "<span>" +
                    name(i) +
                    "</span>" +
                    moneyTag(i) +
                    (products[i].stock ? "" : "<b>Sold out</b>"),
                  "open",
                ) +
                wish(i) +
                "</article>",
            )
            .join("") +
          "</div>"
        : '<div class="stack"><p>No items match this selection yet.</p>' +
          btn("All", "Browse all supplies", "cta") +
          "</div>";
    const shelf = (title, n) =>
      '<section><div class="lpBetween"><h2>' +
      esc(catalog.shelves[keys.indexOf(title)].title) +
      "</h2>" +
      btn(title, "View all " + icon("arrow", 15), "more") +
      "</div>" +
      grid(sets[title].slice(0, n), n) +
      "</section>";
    function header() {
      const total = Object.values(state.cart).reduce((a, b) => a + b, 0),
        sel = page === "list" ? arg : page;
      return (
        '<div class="lpBar"><span>' +
        icon("truck", "1.44em") +
        " Free shipping on orders of " +
        money(cfg().free) +
        "+</span><span>" +
        esc(shop.announcement) +
        "</span><span>" +
        cfg().percent +
        "% off your first order · Use <b>" +
        esc(cfg().code) +
        "</b>" +
        icon("heart", 14, "#ef5482", "#ef5482") +
        '</span></div><div class="lpMax"><header class="lpTop">' +
        logo +
        '<form class="lpSearch" id="lpSearch"><input type="search" name="term" maxlength="80" required aria-label="Search the store" placeholder="Search for art supplies, kits &amp; more…" value="' +
        (page === "search" ? esc(arg) : "") +
        '"><button aria-label="Search">' +
        icon("search", 22) +
        '</button></form><div class="lpLinks">' +
        btn("Account", icon("user", "1.8em") + "Account") +
        btn(
          "Wishlist",
          icon("heart", "1.8em") +
            "Wishlist" +
            (state.saved.length
              ? '<span class="count">' + state.saved.length + "</span>"
              : ""),
        ) +
        btn(
          "Cart",
          icon("cart", "1.8em") +
            'Cart<span class="count">' +
            total +
            "</span>",
        ) +
        '</div></header><nav class="lpNav">' +
        [
          "Home",
          "Art Supplies",
          "Craft Kits",
          "By Age",
          "Activities",
          "Gift Ideas",
          "Learn & Create",
          "Sale",
        ]
          .map((x) =>
            btn(
              x,
              esc(x),
              sel === x || (x === "Art Supplies" && sel === "All")
                ? "on"
                : x === "Sale"
                  ? "deal"
                  : "",
            ),
          )
          .join("") +
        "</nav></div>"
      );
    }
    function ageBar() {
      return (
        '<section class="lpMax ages"><h2>Shop by Age</h2>' +
        ages
          .map((a, i) =>
            btn(
              "age:" + i,
              animal(i) + a[0] + " Years<small>" + a[1] + "</small>",
            ),
          )
          .join("") +
        '<div class="ageNote">' +
        rainbow +
        "Art for<br>Every Age<br><b>Every Dream</b></div></section>"
      );
    }
    const perks = [
      ["star", "#ffb300", "Beginner-friendly<br>art supplies", "Art Supplies"],
      ["shield", "#19a57b", "Safety tips<br>for little hands", "Safety"],
      ["bulb", "#f6aa00", "Creative<br>learning", "Learn & Create"],
      ["heart", "#f35391", "Parent<br>reviews", "Reviews"],
      ["leaf", "#49a448", "Reuse your<br>materials", "guide:2"],
    ];
    function quote(i) {
      return (
        '<div class="quote"><div class="rating" aria-label="Five stars">' +
        "★".repeat(catalog.reviews[i].rating) +
        "</div><p>“" +
        reviews[i][1] +
        "”</p><b>" +
        reviews[i][0] +
        "</b> <small>" +
        (catalog.reviews[i].sample ? "· Sample review" : "") +
        "</small></div>"
      );
    }
    function lessons() {
      return (
        '<div class="lessons">' +
        guides
          .map((g, i) =>
            btn(
              "guide:" + i,
              '<span style="display:flex;justify-content:center;align-items:center;width:100%;aspect-ratio:1.85;position:relative;overflow:hidden;background:' +
                ["#c9edff", "#ffe1e7", "#fff1c6"][i] +
                '">' +
                (i
                  ? art[1 + ((i - 1) % 2)].replace(
                      "<svg ",
                      '<svg style="width:58%" ',
                    )
                  : rainbow.replace(
                      'class="doodle lpRainbow"',
                      'class="doodle" style="width:72%;bottom:-10%;left:-4%"',
                    ) +
                    sun.replace(
                      'class="doodle lpSun"',
                      'class="doodle" style="width:31%;right:6%;top:8%"',
                    )) +
                "</span><b>" +
                g[0] +
                "</b>",
            ),
          )
          .join("") +
        "</div>"
      );
    }
    function home() {
      return (
        '<section class="lpHero"><div class="photo" ' +
        (shop.hero ? 'style="background-image:url(' + shop.hero + ')"' : "") +
        ' role="img" aria-label="Smiling young artist holding up painted hands"></div><div class="lpCopy"><h1>' +
        esc(shop.line1) +
        " <span>" +
        esc(shop.line2) +
        "</span> <b>" +
        esc(shop.line3) +
        "</b></h1><p>" +
        esc(cfg().title) +
        "</p>" +
        cta("All", esc(shop.button)) +
        "</div>" +
        sun +
        rainbow +
        svg(
          "doodle lpHeart",
          "50 50",
          '<path d="M22 44C3 33 -5 9 9 5Q19 0 24 16Q34 -1 44 11Q54 24 22 44" fill="#fb77a7"/>',
        ) +
        svg(
          "doodle lpSpark",
          "50 50",
          '<path d="M24 0L31 16 50 20 35 32 38 49 22 39 6 49 11 31 0 18 16 16Z" fill="#ffd235"/>',
        ) +
        stage(true) +
        "</section>" +
        (design.showAge ? ageBar() : "") +
        '<div class="benefits" ' +
        (design.showBenefits ? "" : "hidden") +
        '><div class="lpMax perks">' +
        perks
          .map(([k, c, l, t], i) =>
            btn(
              catalog.benefits[i].action,
              icon(k, "2.2em", c, k === "heart" || k === "star" ? c : "none") +
                esc(catalog.benefits[i].title),
            ),
          )
          .join("") +
        '</div></div><div class="lpMax"><div class="split">' +
        shelf("Featured Art Supplies", 4) +
        shelf("Creative Bundles", 2) +
        '</div><div class="split">' +
        shelf("Best Sellers", 4) +
        shelf("New Arrivals", 3) +
        '</div><section class="promos" ' +
        (design.showOffers ? "" : "hidden") +
        '><div class="promo">' +
        rainbow +
        "<h2>" +
        esc(shop.offer) +
        "</h2><p>Up to " +
        Math.max(...items.map((_, i) => sale(i))) +
        "% off supplies &amp; kits</p>" +
        cta("Sale", "Shop Now") +
        '</div><div class="promo">' +
        gift +
        "<h2>" +
        esc(shop.gift) +
        "</h2><p>" +
        esc(shop.giftText) +
        "</p>" +
        cta("Gift Ideas", "Shop Gifts", "dark") +
        '</div></section><div class="learn" ' +
        (!design.showLearning || !design.showReviews
          ? 'style="grid-template-columns:1fr"'
          : "") +
        "><section " +
        (design.showLearning ? "" : "hidden") +
        '><div class="lpBetween"><h2>Inspire Their Creative Journey</h2>' +
        btn("Learn & Create", "All guides →", "more") +
        "</div>" +
        lessons() +
        "</section><section " +
        (design.showReviews ? "" : "hidden") +
        '><div class="lpBetween"><h2>What Parents Say</h2><div class="lpFlex">' +
        btn("review:-1", "‹", "chip") +
        btn("review:1", "›", "chip") +
        '</div></div><div id="lpQuote">' +
        quote(review) +
        "</div></section></div></div>"
      );
    }
    const footer = () =>
      '<footer><div class="lpMax lpBetween">' +
      logo +
      '<div class="lpFlex">' +
      [
        "Studio",
        "Shipping",
        "Safety",
        "Account",
        ...(design.showReviews ? ["Reviews"] : []),
      ]
        .map((x) => btn(x, x === "Studio" ? "3D Art Studio" : x))
        .join("") +
      '<a style="color:inherit" href="/admin">Admin</a></div></div></footer>';
    const all = items.map((_, i) => i).filter((i) => products[i].available);
    function list() {
      let ids =
        page === "search"
          ? all.filter((i) =>
              arg
                .toLowerCase()
                .trim()
                .split(/\s+/)
                .every((word) =>
                  (name(i) + " " + items[i].slice(3, 5).join(" "))
                    .toLowerCase()
                    .includes(word),
                ),
            )
          : arg === "Wishlist"
            ? state.saved.slice()
            : arg === "Sale"
              ? all.filter((i) => sale(i))
              : sets[arg]?.slice() || all.slice();
      ids = ids.filter(
        (i) =>
          (group === "All" || items[i][3] === group) &&
          (age === "" || items[i][2] <= ages[Number(age)][2]),
      );
      if (sort !== "Featured")
        ids.sort(
          (i, j) => (price(i) - price(j)) * (sort === "Low to high" ? 1 : -1),
        );
      let title =
        page === "search"
          ? "Results for “" + esc(arg) + "”"
          : arg === "All"
            ? "Art Supplies"
            : arg === "By Age" && age !== ""
              ? "Ages " + ages[+age][0]
              : esc(arg);
      return (
        '<div class="lpBetween"><h1>' +
        title +
        "</h1><span>" +
        ids.length +
        " products</span></div>" +
        (arg === "Wishlist" && !state.saved.length
          ? "<p>Tap the heart on a product to save it here.</p>" +
            cta("All", "Browse the store")
          : '<div class="pills">' +
            groups
              .map((g) =>
                btn(
                  "group:" + g,
                  esc(g),
                  "chip " + (g === group ? "active" : ""),
                ),
              )
              .join("") +
            '</div><div class="lpBetween"><select id="lpAge" aria-label="Filter by age"><option value="">All ages</option>' +
            ages
              .map(
                (a, i) =>
                  '<option value="' +
                  i +
                  '" ' +
                  (age === String(i) ? "selected" : "") +
                  ">Ages " +
                  a[0] +
                  "</option>",
              )
              .join("") +
            '</select><select id="lpSort" aria-label="Sort by price">' +
            ["Featured", "Low to high", "High to low"]
              .map(
                (s) =>
                  '<option value="' +
                  s +
                  '" ' +
                  (sort === s ? "selected" : "") +
                  ">" +
                  (s === "Featured" ? s : "Price · " + s) +
                  "</option>",
              )
              .join("") +
            '</select></div><p class="hint">Age filters use the youngest age in each group. Check the product label before use.</p>' +
            grid(ids))
      );
    }
    function product(i) {
      let a = items[i];
      return (
        '<section class="detail">' +
        productPic(i) +
        '<div><div class="pills">' +
        btn("category:" + a[3], esc(a[3]), "chip") +
        '<span class="chip">Ages ' +
        a[2] +
        "+</span></div><h1>" +
        name(i) +
        "</h1>" +
        moneyTag(i) +
        "<p>" +
        a[4] +
        '</p><div class="lpFlex">' +
        (products[i].available && products[i].stock > 0
          ? cta("add:" + i, "Add to Cart")
          : "<b>Sold out</b>") +
        btn(
          "wish:" + i,
          icon("heart", 18) +
            (state.saved.includes(i) ? "Saved" : "Save for later"),
          "chip",
        ) +
        '</div><p class="note"><b>Before you start</b><br>' +
        a[5] +
        " Follow the age label and supervise every activity.</p>" +
        ([15, 2, 7, 8].includes(i)
          ? btn("show3:" + i, "View in 3D", "chip")
          : "") +
        btn("Safety", "Read the safety guide →", "more") +
        "</div></section>"
      );
    }

    function totals() {
      const sub = Object.entries(state.cart).reduce(
          (v, [i, n]) => v + price(i) * n,
          0,
        ),
        saving = state.discount ? Math.round((sub * cfg().percent) / 100) : 0,
        shipping = sub >= cfg().free || sub === 0 ? 0 : cfg().fee;
      return { sub, saving, shipping, total: sub - saving + shipping };
    }
    function cart(checkout) {
      let entries = Object.entries(state.cart),
        { sub, saving, shipping, total } = totals();
      if (!entries.length)
        return (
          "<h1>Your cart is empty</h1><p>Start with a favorite color or a new activity.</p>" +
          cta("All", "Shop Art Supplies")
        );
      return (
        '<section class="narrow stack"><h1>' +
        (checkout ? "Delivery details" : "Your Cart") +
        "</h1>" +
        entries
          .map(
            ([i, n]) =>
              '<div class="line lpBetween"><div class="lpFlex">' +
              productPic(+i) +
              "<b>" +
              name(i) +
              "<br>" +
              money(price(i) * n) +
              "</b></div>" +
              (checkout
                ? "× " + n
                : '<div class="lpFlex">' +
                  btn("minus:" + i, "−", "chip") +
                  n +
                  btn("plus:" + i, "+", "chip") +
                  btn("remove:" + i, "Remove", "more") +
                  "</div>") +
              "</div>",
          )
          .join("") +
        (!checkout && !state.discount && !state.receipts.length
          ? '<form id="lpPromo" class="lpFlex"><input style="flex:1;width:140px" name="promo" placeholder="Promo code" aria-label="Promo code" maxlength="22" required><button class="chip">Apply</button></form>'
          : "") +
        (message ? '<p role="alert">' + esc(message) + "</p>" : "") +
        '<div class="lpBetween">Subtotal<b>' +
        money(sub) +
        "</b></div>" +
        (saving
          ? '<div class="lpBetween"><span>' +
            esc(cfg().code) +
            " " +
            (checkout ? "" : btn("undo", "Remove", "more")) +
            "</span><b>− " +
            money(saving) +
            "</b></div>"
          : "") +
        '<div class="lpBetween">Shipping<b>' +
        (shipping ? money(shipping) : "Free") +
        '</b></div><div class="lpBetween"><h2>Total</h2><h2>' +
        money(total) +
        "</h2></div>" +
        (checkout
          ? delivery()
          : shop.acceptOrders
            ? cta("Checkout", "Checkout", "dark")
            : "<p>Ordering is paused.</p>") +
        "</section>"
      );
    }
    const help = () =>
      "<h1>Safe, thoughtful art time</h1><p>" +
      esc(shop.help) +
      "</p><h3>Set up together</h3><p>Cover the table, bring a grown-up and put food and drinks away. Keep small parts, caps and loose stickers out of reach of children under three.</p><h3>Use the right paint</h3><p>Only use products explicitly labeled for skin contact for handprints or face painting. Use ordinary poster paint on paper. Follow all directions on the actual package.</p><h3>Clean up together</h3><p>Close every jar, put tools away, wipe the table and wash hands with soap and water. The sample catalog does not establish product safety or certification.</p>" +
      cta("By Age", "Explore by age");
    function delivery() {
      return (
        '<form id="lpOrder">' +
        ["name", "email", "phone", "address", "city"]
          .map(
            (k, i) =>
              "<label>" +
              ["Full name", "Email", "Phone", "Street address", "City"][i] +
              '<input type="' +
              (i === 1 ? "email" : i === 2 ? "tel" : "text") +
              '" name="' +
              k +
              '" required maxlength="210"></label>',
          )
          .join("") +
        "<p>" +
        esc(shop.shipping) +
        '</p><button class="cta dark">Place order · Cash on delivery</button><p role="alert"></p></form>'
      );
    }
    function account() {
      let last = state.receipts[0];
      return (
        "<h1>" +
        (page === "done" ? "Order received" : "Track an order") +
        "</h1>" +
        (page === "done" && last
          ? "<p>Keep your order number <b>" +
            esc(last.id) +
            "</b>. Pay " +
            money(last.total) +
            " on delivery.</p>"
          : "") +
        '<form id="lpTrack"><label>Order number<input required name="id" value="' +
        esc(last?.id || "") +
        '"></label><label>Email<input required type="email" name="email"></label><button class="cta">Track order</button><p role="alert"></p></form><div id="lpResult"></div><p>' +
        btn("Wishlist", "Saved items", "chip") +
        "</p>" +
        state.receipts
          .map((r) => "<p>" + esc(r.id) + " · " + money(r.total) + "</p>")
          .join("")
      );
    }
    function info() {
      if (page === "Studio") return studio();
      if (page === "Safety") return help();
      if (page === "Shipping")
        return (
          "<h1>Shipping &amp; offers</h1><p>" +
          esc(shop.shipping) +
          "</p><p>Delivery is " +
          money(cfg().fee) +
          " on orders below " +
          money(cfg().free) +
          ". We calculate free shipping after seasonal discounts and before your first-order code.</p><p>Use <b>" +
          esc(cfg().code) +
          "</b> for " +
          cfg().percent +
          "% off your first order. It also works on sale items.</p>" +
          cta("Sale", "Shop the sale")
        );

      if (page === "By Age")
        return (
          "<h1>Find a creative starting point</h1><p>Choose an age group to see supplies for beginners through young artists.</p>" +
          ageBar() +
          '<p class="note">Choose the age on the package first. An adult should always join in, especially with scissors, small parts and paints.</p>' +
          btn("Safety", "Safety guide →", "more")
        );
      if (page === "Reviews")
        return (
          "<h1>What Parents Say</h1>" + reviews.map((_, i) => quote(i)).join("")
        );
      if (page === "guide") {
        let g = guides[+arg];
        return (
          "<h1>" +
          g[0] +
          "</h1><p>" +
          g[1] +
          " · " +
          g[3] +
          "</p><h3>What to try</h3><ol>" +
          g
            .slice(4)
            .map((s) => "<li>" + s + "</li>")
            .join("") +
          '</ol><p class="note">Ask an adult to help. ' +
          items[g[2]][5] +
          "</p>" +
          cta("product:" + g[2], "Explore " + name(g[2]))
        );
      }
      if (page === "Learn & Create" || page === "Activities")
        return (
          "<h1>" +
          esc(page) +
          "</h1><p>Choose a quick project to try together.</p>" +
          lessons() +
          '<div class="stack"><h3>Help a young artist get started</h3><p>' +
          esc(shop.learn) +
          "</p>" +
          btn("Safety", "Read the safety guide →", "chip") +
          "</div>"
        );
      return account();
    }
    function render(scroll = false) {
      root.innerHTML =
        header() +
        "<main>" +
        (page === "Home"
          ? home()
          : '<div class="lpMax inside">' +
            btn("Back", "← Back", "back") +
            (page === "search" || page === "list"
              ? list()
              : page === "product"
                ? product(+arg)
                : page === "Cart" || page === "Checkout"
                  ? cart(page === "Checkout")
                  : '<div class="narrow">' + info() + "</div>") +
            "</div>") +
        "</main>" +
        footer();
      start3D();
      if (scroll) root.scrollIntoView({ block: "start", behavior: "instant" });
    }
    function go(p, a = "", ag = "", g = "All") {
      if (p === "Home") history = [];
      else history.push([page, arg, sort, age, group]);
      page = p;
      arg = a;
      sort = "Featured";
      age = ag;
      group = g;
      message = "";
      render(true);
    }
    function move(cmd, button) {
      const t = cmd.split(":")[0],
        a = cmd.slice(t.length + 1),
        i = Number(a);
      message = "";
      if (t === "model") {
        kind = i;
        render();
        return;
      }
      if (t === "show3") {
        kind = [15, 2, 7, 8].indexOf(i);
        go("Studio");
        return;
      }
      if (t === "Back") {
        [page, arg, sort, age, group] = history.pop() || [
          "Home",
          "",
          "Featured",
          "",
          "All",
        ];
        render(true);
        return;
      }
      if (t === "review") {
        review = (review + i + reviews.length) % reviews.length;
        root.querySelector("#lpQuote").innerHTML = quote(review);
        return;
      }
      if (t === "age") return go("list", "By Age", a);
      if (t === "category") return go("list", "All", "", a);
      if (t === "group") {
        group = a;
        render();
        return;
      }
      if (t === "wish") {
        state.saved = state.saved.includes(i)
          ? state.saved.filter((x) => x !== i)
          : [...state.saved, i];
        persist();
        render();
        return;
      }
      if (
        (t === "plus" || t === "add") &&
        (state.cart[i] || 0) >= products[i].stock
      ) {
        alert("No more units available.");
        return;
      }
      if (t === "add" || t === "plus" || t === "minus" || t === "remove") {
        let count = (state.cart[i] || 0) + (t === "minus" ? -1 : 1);
        if (t === "remove" || count < 1) delete state.cart[i];
        else state.cart[i] = Math.min(count, 99);
        if (!Object.keys(state.cart).length) state.discount = false;
        persist();
        if (t === "add") go("Cart");
        else render();
        return;
      }
      if (t === "undo") {
        state.discount = false;
        persist();
        render();
        return;
      }
      if (t === "guide" && !guides[i]) return go("Activities");
      if (t === "product" || t === "guide") return go(t, a);
      if (t === "Art Supplies" || t === "All") return go("list", "All");
      if (Object.hasOwn(sets, t) || t === "Wishlist" || t === "Sale")
        return go("list", t);
      go(t);
    }
    root.addEventListener("click", (e) => {
      let b = e.target.closest("button[data-go]");
      if (b) {
        e.preventDefault();
        move(b.dataset.go, b);
      }
    });
    root.addEventListener("change", (e) => {
      const t = e.target;
      if (t.id === "lpAge") {
        age = t.value;
        render();
      }
      if (t.id === "lpSort") {
        sort = t.value;
        render();
      }
    });
    root.addEventListener("submit", async (e) => {
      e.preventDefault();
      let f = e.target,
        v = Object.fromEntries(new FormData(f));
      if (f.id === "lpSearch") {
        if (v.term.trim()) go("search", v.term.trim());
        else go("list", "All");
        return;
      }
      if (f.id === "lpPromo") {
        state.discount = v.promo.trim().toUpperCase() === shop.code;
        message = state.discount
          ? "First-order code applied. Eligibility checked at checkout."
          : "Invalid code.";
        render();
        return;
      }
      let submit = f.querySelector("button");
      submit.disabled = true;
      try {
        if (f.id === "lpTrack") {
          let row = await api("/api/track", v);
          root.querySelector("#lpResult").innerHTML =
            "<h3>" +
            esc(row.status) +
            "</h3>" +
            row.lines
              .map((i) => "<p>" + i.qty + " × " + esc(i.title) + "</p>")
              .join("") +
            "<b>" +
            money(row.total) +
            "</b>";
        }
        if (f.id === "lpOrder") {
          let row = await api("/api/orders", {
            ...v,
            version: response.version,
            total: totals().total,
            code: state.discount ? shop.code : "",
            cart: state.cart,
          });
          response.version = row.version;
          for (let [i, n] of Object.entries(state.cart)) products[i].stock -= n;
          state.receipts = [row, ...state.receipts].slice(0, 15);
          state.cart = {};
          state.discount = false;
          persist();
          go("done");
          history = [];
        }
      } catch (err) {
        f.querySelector("[role=alert]").textContent = err.message;
      } finally {
        submit.disabled = false;
      }
    });
    render();
  } catch (err) {
    root.textContent = "Unable to open store. " + err.message;
  }
})();
