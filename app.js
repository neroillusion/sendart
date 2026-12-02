/* SendArt — panel embebido (App Bridge Direct API, sin servidor de app) */
(function () {
  "use strict";
  var BACKEND = "https://sendart.divine-dust-049c.workers.dev";
  var CLIENT_ID = document.querySelector('meta[name="shopify-api-key"]').content;
  var LIMITS = { free: { fields: 3, mb: 25, label: "Gratis" }, pro: { fields: 99, mb: 100, label: "Pro" }, business: { fields: 99, mb: 100, label: "Business" } };
  var TYPES = [["text", "Texto"], ["textarea", "Texto largo"], ["number", "Número"], ["select", "Desplegable"], ["radio", "Opción única"], ["checkbox", "Casilla"], ["date", "Fecha"], ["color", "Color"], ["file", "Subir archivo"]];
  var FILE_TYPES = ["png", "jpg", "jpeg", "pdf", "svg", "ai", "eps", "psd", "tiff", "zip"];
  var TEMPLATES = {
    "Camisetas": [{ type: "file", label: "Tu diseño", required: true, accept: ["png", "pdf", "svg", "ai"], printWidthIn: 12, printHeightIn: 14, minDPI: 150, help: "PNG con fondo transparente o PDF/AI vectorial." },
      { type: "select", label: "Ubicación", required: true, options: ["Frente", "Espalda", "Frente y espalda"] }, { type: "textarea", label: "Notas", maxLength: 300 }],
    "Tazas": [{ type: "file", label: "Imagen o logo", required: true, accept: ["png", "jpg", "pdf"], printWidthIn: 8.5, printHeightIn: 3.5, minDPI: 150 },
      { type: "text", label: "Nombre o frase", maxLength: 40 }],
    "Letreros": [{ type: "file", label: "Arte del letrero", required: true, accept: ["pdf", "ai", "eps", "svg", "png"], printWidthIn: 24, printHeightIn: 18, minDPI: 100, help: "Preferible PDF o AI en vector." },
      { type: "select", label: "Acabado", options: ["Mate", "Brillo"] }, { type: "date", label: "Fecha que lo necesitas" }],
    "Grabado": [{ type: "text", label: "Texto a grabar", required: true, maxLength: 30 }, { type: "select", label: "Fuente", options: ["Clásica", "Moderna", "Script"] }, { type: "file", label: "Logo (opcional)", accept: ["svg", "ai", "pdf", "png"] }],
    "Regalos": [{ type: "file", label: "Tu foto", required: true, accept: ["jpg", "jpeg", "png"], printWidthIn: 8, printHeightIn: 10, minDPI: 150 }, { type: "text", label: "Mensaje", maxLength: 60 }, { type: "checkbox", label: "Envolver para regalo", checkedValue: "Sí" }]
  };
  var S = { plan: "free", shop: "", installId: null, products: [], current: null, fields: [], title: "" };
  var $ = function (id) { return document.getElementById(id); };

  async function gql(query, variables) {
    var r = await fetch("shopify:admin/api/graphql.json", { method: "POST", body: JSON.stringify({ query: query, variables: variables || {} }) });
    var j = await r.json();
    if (j.errors) throw new Error(j.errors.map(function (e) { return e.message; }).join("; "));
    return j.data;
  }
  function toast(msg) { if (window.shopify && shopify.toast) shopify.toast.show(msg); else { var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2500); } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  async function start() {
    try { await fetch(BACKEND + "/api/session", { headers: { Authorization: "Bearer " + (await shopify.idToken()) } }); } catch (e) { /* el panel sigue funcionando */ }
    var d = await gql("{ shop { myshopifyDomain } currentAppInstallation { id activeSubscriptions { name status } } }");
    S.shop = d.shop.myshopifyDomain; S.installId = d.currentAppInstallation.id;
    var sub = (d.currentAppInstallation.activeSubscriptions || []).filter(function (s) { return s.status === "ACTIVE"; })[0];
    var n = sub ? sub.name.toLowerCase() : "";
    S.plan = /business/.test(n) ? "business" : /pro/.test(n) ? "pro" : "free";
    $("plan").textContent = LIMITS[S.plan].label;
    var handle = S.shop.replace(".myshopify.com", "");
    $("plansBtn").href = "https://admin.shopify.com/store/" + handle + "/charges/sendart/pricing_plans";
    $("themeBtn").href = "https://" + S.shop + "/admin/themes/current/editor?template=product&addAppBlockId=" + CLIENT_ID + "/sendart-fields&target=mainSection";
    await Promise.all([syncPlan(), ensureDefinition()]);
    await loadProducts("");
  }

  async function syncPlan() {
    await gql("mutation($m:[MetafieldsSetInput!]!){ metafieldsSet(metafields:$m){ userErrors{ message } } }",
      { m: [{ ownerId: S.installId, namespace: "sendart", key: "plan", type: "single_line_text_field", value: S.plan }] });
  }
  async function ensureDefinition() {
    try {
      await gql('mutation { metafieldDefinitionCreate(definition:{ name:"SendArt · campos", namespace:"sendart", key:"fields", type:"json", ownerType:PRODUCT, description:"Campos personalizados de SendArt", access:{ storefront: PUBLIC_READ } }){ userErrors{ code message } } }');
    } catch (e) { /* ya existe */ }
  }

  async function loadProducts(q) {
    var d = await gql("query($q:String){ products(first:30, query:$q, sortKey:TITLE){ nodes{ id title status featuredMedia{ preview{ image{ url(transform:{maxWidth:80}) } } } metafield(namespace:\"sendart\", key:\"fields\"){ value } } } }", { q: q || null });
    S.products = d.products.nodes;
    var configured = S.products.some(function (p) { return p.metafield; });
    $("s1").classList.toggle("done", configured);
    $("plist").innerHTML = S.products.length ? "" : '<p class="muted">No hay productos con ese nombre.</p>';
    S.products.forEach(function (p) {
      var b = document.createElement("button"); b.className = "prod" + (S.current && S.current.id === p.id ? " sel" : ""); b.type = "button";
      var img = p.featuredMedia && p.featuredMedia.preview && p.featuredMedia.preview.image ? '<img alt="" src="' + esc(p.featuredMedia.preview.image.url) + '">' : '<span class="ph"></span>';
      var n = 0; try { n = p.metafield ? (JSON.parse(p.metafield.value).fields || []).length : 0; } catch (e) {}
      b.innerHTML = img + "<span>" + esc(p.title) + "<small>" + (n ? n + " campo" + (n === 1 ? "" : "s") : "Sin campos") + "</small></span>";
      b.onclick = function () { open(p); };
      $("plist").appendChild(b);
    });
  }

  function open(p) {
    S.current = p; var cfg = {};
    try { cfg = p.metafield ? JSON.parse(p.metafield.value) : {}; } catch (e) {}
    S.fields = cfg.fields || []; S.title = cfg.title || "Personaliza tu pedido"; S.titleEn = (cfg.i18n && cfg.i18n.en && cfg.i18n.en.title) || "";
    document.querySelectorAll(".prod").forEach(function (b, i) { b.classList.toggle("sel", S.products[i] === p); });
    renderEditor();
  }

  function renderEditor() {
    var lim = LIMITS[S.plan];
    var h = '<h2>' + esc(S.current.title) + '</h2>' +
      '<label>Título encima de los campos<input id="ftitle" value="' + esc(S.title) + '"></label>' +
      '<label>Título en inglés (para clientes que compran en inglés)<input id="ftitleEn" value="' + esc(S.titleEn) + '" placeholder="Customize your order"></label>' +
      '<div><p class="muted" style="margin-bottom:8px">Plantillas rápidas:</p><div class="tpls">' + Object.keys(TEMPLATES).map(function (k) { return '<button type="button" data-tpl="' + k + '">' + k + '</button>'; }).join("") + '</div></div>' +
      '<div id="flist" style="display:flex;flex-direction:column;gap:12px"></div>' +
      '<div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" id="add">+ Añadir campo</button><span style="flex:1"></span>' +
      '<button type="button" class="primary" id="save">Guardar campos</button></div>' +
      (S.plan === "free" ? '<p class="muted">Plan Gratis: hasta ' + lim.fields + ' campos por producto y archivos de hasta ' + lim.mb + ' MB. <a href="' + $("plansBtn").href + '" target="_top">Mejora tu plan</a> para campos ilimitados y archivos de 100 MB.</p>' : "");
    $("editor").innerHTML = h;
    $("ftitle").oninput = function (e) { S.title = e.target.value; };
    $("ftitleEn").oninput = function (e) { S.titleEn = e.target.value; };
    document.querySelectorAll("[data-tpl]").forEach(function (b) { b.onclick = function () { S.fields = JSON.parse(JSON.stringify(TEMPLATES[b.dataset.tpl])); renderFields(); }; });
    $("add").onclick = function () { S.fields.push({ type: "text", label: "", required: false }); renderFields(); };
    $("save").onclick = save;
    renderFields();
  }

  function renderFields() {
    var box = $("flist"); box.innerHTML = "";
    if (!S.fields.length) { box.innerHTML = '<div class="empty">Sin campos todavía. Usa una plantilla o añade un campo.</div>'; return; }
    S.fields.forEach(function (f, i) {
      var d = document.createElement("div"); d.className = "field";
      var typeOpts = TYPES.map(function (t) { return '<option value="' + t[0] + '"' + (f.type === t[0] ? " selected" : "") + ">" + t[1] + "</option>"; }).join("");
      var h = '<label class="two">Nombre del campo<input data-k="label" value="' + esc(f.label) + '" placeholder="Ej.: Tu diseño"></label>' +
        '<label>Tipo<select data-k="type">' + typeOpts + '</select></label>' +
        '<label class="chk" style="align-self:end"><input type="checkbox" data-k="required"' + (f.required ? " checked" : "") + '> Obligatorio</label>' +
        '<label class="full">Ayuda para el cliente (opcional)<input data-k="help" value="' + esc(f.help) + '"></label>';
      if (f.type === "select" || f.type === "radio") h += '<label class="full">Opciones (separadas por coma)<input data-k="options" value="' + esc((f.options || []).join(", ")) + '"></label>';
      if (f.type === "text" || f.type === "textarea") h += '<label>Máx. caracteres<input type="number" min="1" data-k="maxLength" value="' + esc(f.maxLength) + '"></label>';
      if (f.type === "file") {
        h += '<div class="full"><p class="muted" style="margin:0 0 6px">Tipos permitidos</p><div class="row">' + FILE_TYPES.map(function (t) {
          return '<label class="chk"><input type="checkbox" data-acc="' + t + '"' + ((f.accept || ["png", "jpg", "jpeg", "pdf"]).indexOf(t) >= 0 ? " checked" : "") + "> " + t.toUpperCase() + "</label>"; }).join("") + "</div></div>" +
          '<label>Máx. MB<input type="number" min="1" max="' + LIMITS[S.plan].mb + '" data-k="maxMB" value="' + esc(f.maxMB || LIMITS[S.plan].mb) + '"></label>' +
          '<label>Ancho de impresión (pulg.)<input type="number" step="0.1" min="0" data-k="printWidthIn" value="' + esc(f.printWidthIn) + '"></label>' +
          '<label>Alto de impresión (pulg.)<input type="number" step="0.1" min="0" data-k="printHeightIn" value="' + esc(f.printHeightIn) + '"></label>' +
          '<label>DPI mínimo<input type="number" min="50" max="600" data-k="minDPI" value="' + esc(f.minDPI || 150) + '"></label>' +
          '<p class="muted full" style="margin:0">Con el tamaño de impresión, SendArt avisa al cliente si su imagen se verá borrosa.</p>';
      }
      var en = (f.i18n && f.i18n.en) || {};
      h += '<details class="full"' + (en.label ? "" : " open") + '><summary>Versión en inglés · English</summary><div class="grid-en">' +
        '<label>Field name<input data-en="label" value="' + esc(en.label) + '" placeholder="Your design"></label>' +
        '<label>Help text<input data-en="help" value="' + esc(en.help) + '"></label>' +
        ((f.type === "select" || f.type === "radio") ? '<label class="full">Options (comma separated)<input data-en="options" value="' + esc((en.options || []).join(", ")) + '"></label>' : "") +
        '</div><p class="muted" style="margin:6px 0 0">Si lo dejas vacío, el cliente en inglés verá el texto en español.</p></details>';
      h += '<div class="row"><button type="button" data-mv="-1" aria-label="Subir campo">↑</button><button type="button" data-mv="1" aria-label="Bajar campo">↓</button><span style="flex:1"></span><button type="button" class="danger" data-rm>Quitar</button></div>';
      d.innerHTML = h;
      d.querySelectorAll("[data-k]").forEach(function (inp) {
        inp.addEventListener(inp.tagName === "SELECT" || inp.type === "checkbox" ? "change" : "input", function () {
          var k = inp.dataset.k, v = inp.type === "checkbox" ? inp.checked : inp.value;
          if (k === "options") v = v.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
          if (["maxLength", "maxMB", "printWidthIn", "printHeightIn", "minDPI"].indexOf(k) >= 0) v = v === "" ? undefined : Number(v);
          f[k] = v; if (k === "type") renderFields();
        });
      });
      d.querySelectorAll("[data-en]").forEach(function (inp) {
        inp.addEventListener("input", function () {
          var k = inp.dataset.en, v = inp.value; f.i18n = f.i18n || {}; f.i18n.en = f.i18n.en || {};
          if (k === "options") v = v.split(",").map(function (x) { return x.trim(); }).filter(Boolean);
          if (v === "" || (Array.isArray(v) && !v.length)) delete f.i18n.en[k]; else f.i18n.en[k] = v;
        });
      });
      d.querySelectorAll("[data-acc]").forEach(function (c) { c.onchange = function () { f.accept = Array.prototype.map.call(d.querySelectorAll("[data-acc]:checked"), function (x) { return x.dataset.acc; }); }; });
      d.querySelectorAll("[data-mv]").forEach(function (b) { b.onclick = function () { var j = i + Number(b.dataset.mv); if (j < 0 || j >= S.fields.length) return; var t = S.fields[i]; S.fields[i] = S.fields[j]; S.fields[j] = t; renderFields(); }; });
      d.querySelector("[data-rm]").onclick = function () { S.fields.splice(i, 1); renderFields(); };
      box.appendChild(d);
    });
  }

  async function save() {
    var lim = LIMITS[S.plan];
    var clean = S.fields.filter(function (f) { return (f.label || "").trim(); }).map(function (f) {
      var o = {}; Object.keys(f).forEach(function (k) { if (f[k] !== undefined && f[k] !== "" && f[k] !== false) o[k] = f[k]; });
      if (o.maxMB) o.maxMB = Math.min(o.maxMB, lim.mb);
      if (o.i18n && o.i18n.en && !Object.keys(o.i18n.en).length) delete o.i18n;
      return o;
    });
    if (clean.length > lim.fields) return toast("Tu plan permite " + lim.fields + " campos por producto.");
    if (clean.some(function (f) { return (f.type === "select" || f.type === "radio") && !(f.options || []).length; })) return toast("Añade opciones a los desplegables.");
    var btn = $("save"); btn.disabled = true;
    try {
      var r = await gql("mutation($m:[MetafieldsSetInput!]!){ metafieldsSet(metafields:$m){ userErrors{ message } } }",
        { m: [{ ownerId: S.current.id, namespace: "sendart", key: "fields", type: "json", value: JSON.stringify(Object.assign({ v: 1, title: S.title, fields: clean }, S.titleEn.trim() ? { i18n: { en: { title: S.titleEn.trim() } } } : {})) }] });
      var errs = r.metafieldsSet.userErrors; if (errs.length) throw new Error(errs[0].message);
      toast("Campos guardados"); await loadProducts($("q").value);
      var p = S.products.filter(function (x) { return x.id === S.current.id; })[0]; if (p) open(p);
    } catch (e) { toast("No se pudo guardar: " + e.message); }
    btn.disabled = false;
  }

  var tmr; $("q").addEventListener("input", function (e) { clearTimeout(tmr); tmr = setTimeout(function () { loadProducts(e.target.value); }, 300); });
  start().catch(function (e) { $("plist").innerHTML = '<p class="muted">No se pudo cargar: ' + esc(e.message) + "</p>"; });
})();
