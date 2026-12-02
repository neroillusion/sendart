/* SendArt — embedded admin panel (App Bridge Direct API, no app server) · English / Español */
(function () {
  "use strict";
  var BACKEND = "https://sendart.divine-dust-049c.workers.dev";
  var CLIENT_ID = document.querySelector('meta[name="shopify-api-key"]').content;
  var loc = ((window.shopify && shopify.config && shopify.config.locale) || navigator.language || "en").slice(0, 2).toLowerCase();
  var L = loc === "es" ? "es" : "en", OTHER = L === "es" ? "en" : "es", DEF_OTHER = OTHER;

  var I = {
    en: {
      plan: "Plan:", seePlans: "See plans", none: "No plan", free: "Free", test: "Test mode (development store)", pv: "Show the live preview on the product photo", pvT: "Turn it off when shoppers only send a file (documents, references). Leave the print size empty to show only the maximum print size, without a quality rating.",
      choose: "Choose your plan to start", chooseT: "SendArt needs a plan before you can set up products. The Free plan costs nothing.", chooseBtn: "Choose a plan",
      start: "Get started in 3 steps", s1: "1. Set up a product", s1t: "Pick a product and add its fields, or use a template.",
      s2: "2. Turn on the block in your theme", s2t: "Add the “SendArt” block to your product page.", s2b: "Open theme editor",
      s3: "3. Place a test order", s3t: "Upload a file and open the order: you’ll see the “SendArt” block with the preview.",
      products: "Products", search: "Search", searchPh: "Product name", loading: "Loading…", pick: "Pick a product to set up its fields.",
      noProducts: "No products match that name.", fields1: "field", fieldsN: "fields", noFields: "No fields",
      title: "Title above the fields", titleOther: "Title in Spanish (for shoppers browsing in Spanish)", titleDef: "Customize your order", titlePh: "Personaliza tu pedido",
      tpls: "Quick templates:", add: "+ Add field", save: "Save fields", empty: "No fields yet. Use a template or add a field.",
      freeNote: "Free plan: up to {f} fields per product and files up to {m} MB. ", upgrade: "Upgrade your plan", upgradeT: " for unlimited fields and 100 MB files.",
      fname: "Field name", fnamePh: "e.g. Your design", type: "Type", req: "Required", help: "Help for the shopper (optional)",
      opts: "Options (comma separated)", maxc: "Max. characters", ftypes: "Allowed file types", maxmb: "Max. MB",
      pw: "Print width (in)", ph: "Print height (in)", dpi: "Minimum DPI", dpiT: "With the print size, SendArt warns shoppers if their image will look blurry.",
      other: "Spanish version · Español", oName: "Nombre del campo", oHelp: "Ayuda", oOpts: "Opciones (separadas por coma)", oPh: "Tu diseño",
      otherT: "Leave it empty and Spanish shoppers will see the English text.", up: "Move field up", down: "Move field down", remove: "Remove",
      limit: "Your plan allows {f} fields per product.", needOpts: "Add options to the dropdowns.", saved: "Fields saved", saveErr: "Couldn’t save: ", loadErr: "Couldn’t load: ",
      support: "Support", privacy: "Privacy", yes: "Yes",
      types: { text: "Text", textarea: "Long text", number: "Number", select: "Dropdown", radio: "Single choice", checkbox: "Checkbox", date: "Date", color: "Color", file: "File upload" }
    },
    es: {
      plan: "Plan:", seePlans: "Ver planes", none: "Sin plan", free: "Gratis", test: "Modo de prueba (tienda de desarrollo)", pv: "Mostrar la vista previa sobre la foto del producto", pvT: "Apágala si el cliente solo envía un archivo (documentos, referencias). Deja el tamaño de impresión vacío y solo verá el tamaño máximo, sin calificar la calidad.",
      choose: "Escoge tu plan para empezar", chooseT: "SendArt necesita un plan antes de configurar productos. El plan Gratis no cuesta nada.", chooseBtn: "Escoger plan",
      start: "Empieza en 3 pasos", s1: "1. Configura un producto", s1t: "Elige un producto y añade sus campos o usa una plantilla.",
      s2: "2. Activa el bloque en tu tema", s2t: "Añade el bloque «SendArt» en la página de producto.", s2b: "Abrir editor de tema",
      s3: "3. Haz un pedido de prueba", s3t: "Sube un archivo y abre la orden: verás el bloque «SendArt» con la vista previa.",
      products: "Productos", search: "Buscar", searchPh: "Nombre del producto", loading: "Cargando…", pick: "Elige un producto para configurar sus campos.",
      noProducts: "No hay productos con ese nombre.", fields1: "campo", fieldsN: "campos", noFields: "Sin campos",
      title: "Título encima de los campos", titleOther: "Título en inglés (para clientes que compran en inglés)", titleDef: "Personaliza tu pedido", titlePh: "Customize your order",
      tpls: "Plantillas rápidas:", add: "+ Añadir campo", save: "Guardar campos", empty: "Sin campos todavía. Usa una plantilla o añade un campo.",
      freeNote: "Plan Gratis: hasta {f} campos por producto y archivos de hasta {m} MB. ", upgrade: "Mejora tu plan", upgradeT: " para campos ilimitados y archivos de 100 MB.",
      fname: "Nombre del campo", fnamePh: "Ej.: Tu diseño", type: "Tipo", req: "Obligatorio", help: "Ayuda para el cliente (opcional)",
      opts: "Opciones (separadas por coma)", maxc: "Máx. caracteres", ftypes: "Tipos permitidos", maxmb: "Máx. MB",
      pw: "Ancho de impresión (pulg.)", ph: "Alto de impresión (pulg.)", dpi: "DPI mínimo", dpiT: "Con el tamaño de impresión, SendArt avisa al cliente si su imagen se verá borrosa.",
      other: "Versión en inglés · English", oName: "Field name", oHelp: "Help text", oOpts: "Options (comma separated)", oPh: "Your design",
      otherT: "Si lo dejas vacío, el cliente en inglés verá el texto en español.", up: "Subir campo", down: "Bajar campo", remove: "Quitar",
      limit: "Tu plan permite {f} campos por producto.", needOpts: "Añade opciones a los desplegables.", saved: "Campos guardados", saveErr: "No se pudo guardar: ", loadErr: "No se pudo cargar: ",
      support: "Soporte", privacy: "Privacidad", yes: "Sí",
      types: { text: "Texto", textarea: "Texto largo", number: "Número", select: "Desplegable", radio: "Opción única", checkbox: "Casilla", date: "Fecha", color: "Color", file: "Subir archivo" }
    }
  };
  var t = I[L];
  // Labels for the translation box, written in the language being translated to
  var OL = {
    en: { head: { en: "English version", es: "Versión en inglés · English" }, name: "Field name", help: "Help text", opts: "Options (comma separated)", ph: "Your design",
      title: { en: "Title in English", es: "Título en inglés (para clientes que compran en inglés)" }, tph: "Customize your order",
      note: { en: "Leave it empty and English shoppers will see the main text.", es: "Si lo dejas vacío, el cliente en inglés verá el texto principal." } },
    es: { head: { en: "Spanish version · Español", es: "Versión en español" }, name: "Nombre del campo", help: "Ayuda", opts: "Opciones (separadas por coma)", ph: "Tu diseño",
      title: { en: "Title in Spanish (for shoppers browsing in Spanish)", es: "Título en español" }, tph: "Personaliza tu pedido",
      note: { en: "Leave it empty and Spanish shoppers will see the main text.", es: "Si lo dejas vacío, el cliente en español verá el texto principal." } }
  };
  function fmt(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }

  var PRE_LAUNCH = true;
  var LIMITS = { none: { fields: 0, mb: 25 }, free: { fields: 3, mb: 25 }, pro: { fields: 99, mb: 100 }, business: { fields: 99, mb: 100 } };
  var PLAN_LABEL = { none: t.none, free: t.free, pro: "Pro", business: "Business" };
  var TYPES = ["text", "textarea", "number", "select", "radio", "checkbox", "date", "color", "file"];
  var FILE_TYPES = ["png", "jpg", "jpeg", "pdf", "svg", "ai", "eps", "psd", "tiff", "zip"];

  // Templates: label in the admin's language + translation for the other language
  function tf(o, en, es) { var a = L === "es" ? es : en, b = L === "es" ? en : es; var f = Object.assign({}, o, a); f.i18n = {}; f.i18n[OTHER] = b; return f; }
  var TEMPLATES = {
    shirts: { en: "T-shirts", es: "Camisetas", f: [
      tf({ type: "file", required: true, accept: ["png", "pdf", "svg", "ai"], printWidthIn: 12, printHeightIn: 14, minDPI: 150 }, { label: "Your design", help: "Transparent PNG or vector PDF/AI." }, { label: "Tu diseño", help: "PNG con fondo transparente o PDF/AI vectorial." }),
      tf({ type: "select", required: true }, { label: "Placement", options: ["Front", "Back", "Front and back"] }, { label: "Ubicación", options: ["Frente", "Espalda", "Frente y espalda"] }),
      tf({ type: "textarea", maxLength: 300 }, { label: "Notes" }, { label: "Notas" })] },
    mugs: { en: "Mugs", es: "Tazas", f: [
      tf({ type: "file", required: true, accept: ["png", "jpg", "pdf"], printWidthIn: 8.5, printHeightIn: 3.5, minDPI: 150 }, { label: "Image or logo" }, { label: "Imagen o logo" }),
      tf({ type: "text", maxLength: 40 }, { label: "Name or phrase" }, { label: "Nombre o frase" })] },
    signs: { en: "Signs", es: "Letreros", f: [
      tf({ type: "file", required: true, accept: ["pdf", "ai", "eps", "svg", "png"], printWidthIn: 24, printHeightIn: 18, minDPI: 100 }, { label: "Sign artwork", help: "Vector PDF or AI preferred." }, { label: "Arte del letrero", help: "Preferible PDF o AI en vector." }),
      tf({ type: "select" }, { label: "Finish", options: ["Matte", "Gloss"] }, { label: "Acabado", options: ["Mate", "Brillo"] }),
      tf({ type: "date" }, { label: "Date you need it" }, { label: "Fecha que lo necesitas" })] },
    engraving: { en: "Engraving", es: "Grabado", f: [
      tf({ type: "text", required: true, maxLength: 30 }, { label: "Text to engrave" }, { label: "Texto a grabar" }),
      tf({ type: "select" }, { label: "Font", options: ["Classic", "Modern", "Script"] }, { label: "Fuente", options: ["Clásica", "Moderna", "Script"] }),
      tf({ type: "file", accept: ["svg", "ai", "pdf", "png"] }, { label: "Logo (optional)" }, { label: "Logo (opcional)" })] },
    gifts: { en: "Gifts", es: "Regalos", f: [
      tf({ type: "file", required: true, accept: ["jpg", "jpeg", "png"], printWidthIn: 8, printHeightIn: 10, minDPI: 150 }, { label: "Your photo" }, { label: "Tu foto" }),
      tf({ type: "text", maxLength: 60 }, { label: "Message" }, { label: "Mensaje" }),
      tf({ type: "checkbox", checkedValue: t.yes }, { label: "Gift wrap" }, { label: "Envolver para regalo" })] }
  };

  var S = { plan: "none", shop: "", installId: null, products: [], current: null, fields: [], title: "", titleOther: "" };
  var $ = function (id) { return document.getElementById(id); };

  async function gql(query, variables) {
    var r = await fetch("shopify:admin/api/graphql.json", { method: "POST", body: JSON.stringify({ query: query, variables: variables || {} }) });
    var j = await r.json();
    if (j.errors) throw new Error(j.errors.map(function (e) { return e.message; }).join("; "));
    return j.data;
  }
  function toast(msg) { if (window.shopify && shopify.toast) shopify.toast.show(msg); else { var x = document.createElement("div"); x.className = "toast"; x.textContent = msg; document.body.appendChild(x); setTimeout(function () { x.remove(); }, 2500); } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  // Static text in index.html: data-i="key"
  document.documentElement.lang = L;
  document.querySelectorAll("[data-i]").forEach(function (n) { n.textContent = t[n.dataset.i]; });
  document.querySelectorAll("[data-ip]").forEach(function (n) { n.placeholder = t[n.dataset.ip]; });

  async function start() {
    try { await fetch(BACKEND + "/api/session", { headers: { Authorization: "Bearer " + (await shopify.idToken()) } }); } catch (e) { /* panel keeps working */ }
    var d = await gql("{ shop { myshopifyDomain plan { partnerDevelopment } } currentAppInstallation { id activeSubscriptions { name status } } }");
    S.shop = d.shop.myshopifyDomain; S.installId = d.currentAppInstallation.id;
    var sub = (d.currentAppInstallation.activeSubscriptions || []).filter(function (s) { return s.status === "ACTIVE"; })[0];
    var n = sub ? sub.name.toLowerCase() : "";
    // Every plan (including Free) comes from Shopify's billing: no active subscription = no plan yet
    S.plan = !sub ? "none" : /business/.test(n) ? "business" : /pro/.test(n) ? "pro" : "free";
    // Before launch the managed plans do not exist yet: development stores get every feature to test. Set PRE_LAUNCH = false before submitting.
    var testMode = PRE_LAUNCH && !sub && d.shop.plan && d.shop.plan.partnerDevelopment;
    if (testMode) S.plan = "business";
    $("plan").textContent = testMode ? t.test : PLAN_LABEL[S.plan];
    var handle = S.shop.replace(".myshopify.com", "");
    var plansUrl = "https://admin.shopify.com/store/" + handle + "/charges/sendart/pricing_plans";
    $("plansBtn").href = plansUrl;
    $("themeBtn").href = "https://" + S.shop + "/admin/themes/current/editor?template=product&addAppBlockId=" + CLIENT_ID + "/sendart-fields&target=mainSection";
    await Promise.all([syncPlan(), ensureDefinition()]);
    if (S.plan === "none") {
      $("nopl").hidden = false; $("nopl-btn").href = plansUrl;
      $("main").hidden = true;
      try { if (!sessionStorage.getItem("sa-plans")) { sessionStorage.setItem("sa-plans", "1"); window.open(plansUrl, "_top"); } } catch (e) {}
      return;
    }
    await loadProducts("");
  }

  async function syncPlan() {
    await gql("mutation($m:[MetafieldsSetInput!]!){ metafieldsSet(metafields:$m){ userErrors{ message } } }",
      { m: [{ ownerId: S.installId, namespace: "sendart", key: "plan", type: "single_line_text_field", value: S.plan }] });
  }
  async function ensureDefinition() {
    try {
      await gql('mutation { metafieldDefinitionCreate(definition:{ name:"SendArt · fields", namespace:"sendart", key:"fields", type:"json", ownerType:PRODUCT, description:"SendArt custom fields", access:{ storefront: PUBLIC_READ } }){ userErrors{ code message } } }');
    } catch (e) { /* already exists */ }
  }

  async function loadProducts(q) {
    var d = await gql("query($q:String){ products(first:30, query:$q, sortKey:TITLE){ nodes{ id title status featuredMedia{ preview{ image{ url(transform:{maxWidth:80}) } } } metafield(namespace:\"sendart\", key:\"fields\"){ value } } } }", { q: q || null });
    S.products = d.products.nodes;
    $("s1").classList.toggle("done", S.products.some(function (p) { return p.metafield; }));
    $("plist").innerHTML = S.products.length ? "" : '<p class="muted">' + esc(t.noProducts) + "</p>";
    S.products.forEach(function (p) {
      var b = document.createElement("button"); b.className = "prod" + (S.current && S.current.id === p.id ? " sel" : ""); b.type = "button";
      var img = p.featuredMedia && p.featuredMedia.preview && p.featuredMedia.preview.image ? '<img alt="" src="' + esc(p.featuredMedia.preview.image.url) + '">' : '<span class="ph"></span>';
      var n = 0; try { n = p.metafield ? (JSON.parse(p.metafield.value).fields || []).length : 0; } catch (e) {}
      b.innerHTML = img + "<span>" + esc(p.title) + "<small>" + (n ? n + " " + (n === 1 ? t.fields1 : t.fieldsN) : esc(t.noFields)) + "</small></span>";
      b.onclick = function () { open(p); };
      $("plist").appendChild(b);
    });
  }

  function open(p) {
    S.current = p; var cfg = {};
    try { cfg = p.metafield ? JSON.parse(p.metafield.value) : {}; } catch (e) {}
    S.fields = cfg.fields || []; S.title = cfg.title || t.titleDef;
    S.extraI18n = cfg.i18n || {};
    var has = function (k) { return (cfg.i18n && cfg.i18n[k]) || (cfg.fields || []).some(function (f) { return f.i18n && f.i18n[k]; }); };
    OTHER = has("en") ? "en" : has("es") ? "es" : DEF_OTHER;
    S.titleOther = (S.extraI18n[OTHER] && S.extraI18n[OTHER].title) || "";
    document.querySelectorAll(".prod").forEach(function (b, i) { b.classList.toggle("sel", S.products[i] === p); });
    renderEditor();
  }

  function renderEditor() {
    var lim = LIMITS[S.plan];
    var h = "<h2>" + esc(S.current.title) + "</h2>" +
      "<label>" + esc(t.title) + '<input id="ftitle" value="' + esc(S.title) + '"></label>' +
      "<label>" + esc(OL[OTHER].title[L]) + '<input id="ftitleO" value="' + esc(S.titleOther) + '" placeholder="' + esc(OL[OTHER].tph) + '"></label>' +
      '<div><p class="muted" style="margin-bottom:8px">' + esc(t.tpls) + '</p><div class="tpls">' + Object.keys(TEMPLATES).map(function (k) { return '<button type="button" data-tpl="' + k + '">' + esc(TEMPLATES[k][L]) + "</button>"; }).join("") + "</div></div>" +
      '<div id="flist" style="display:flex;flex-direction:column;gap:12px"></div>' +
      '<div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" id="add">' + esc(t.add) + '</button><span style="flex:1"></span>' +
      '<button type="button" class="primary" id="save">' + esc(t.save) + "</button></div>" +
      (S.plan === "free" ? '<p class="muted">' + esc(fmt(t.freeNote, { f: lim.fields, m: lim.mb })) + '<a href="' + esc($("plansBtn").href) + '" target="_top">' + esc(t.upgrade) + "</a>" + esc(t.upgradeT) + "</p>" : "");
    $("editor").innerHTML = h;
    $("ftitle").oninput = function (e) { S.title = e.target.value; };
    $("ftitleO").oninput = function (e) { S.titleOther = e.target.value; };
    document.querySelectorAll("[data-tpl]").forEach(function (b) { b.onclick = function () { OTHER = DEF_OTHER; S.fields = JSON.parse(JSON.stringify(TEMPLATES[b.dataset.tpl].f)); renderEditorKeep(); }; });
    $("add").onclick = function () { S.fields.push({ type: "text", label: "", required: false }); renderFields(); };
    $("save").onclick = save;
    renderFields();
  }

  function renderEditorKeep() { var f = S.fields; renderEditor(); S.fields = f; renderFields(); }

  function renderFields() {
    var box = $("flist"); box.innerHTML = "";
    if (!S.fields.length) { box.innerHTML = '<div class="empty">' + esc(t.empty) + "</div>"; return; }
    S.fields.forEach(function (f, i) {
      var d = document.createElement("div"); d.className = "field";
      var typeOpts = TYPES.map(function (k) { return '<option value="' + k + '"' + (f.type === k ? " selected" : "") + ">" + esc(t.types[k]) + "</option>"; }).join("");
      var h = '<label class="two">' + esc(t.fname) + '<input data-k="label" value="' + esc(f.label) + '" placeholder="' + esc(t.fnamePh) + '"></label>' +
        "<label>" + esc(t.type) + '<select data-k="type">' + typeOpts + "</select></label>" +
        '<label class="chk" style="align-self:end"><input type="checkbox" data-k="required"' + (f.required ? " checked" : "") + "> " + esc(t.req) + "</label>" +
        '<label class="full">' + esc(t.help) + '<input data-k="help" value="' + esc(f.help) + '"></label>';
      if (f.type === "select" || f.type === "radio") h += '<label class="full">' + esc(t.opts) + '<input data-k="options" value="' + esc((f.options || []).join(", ")) + '"></label>';
      if (f.type === "text" || f.type === "textarea") h += "<label>" + esc(t.maxc) + '<input type="number" min="1" data-k="maxLength" value="' + esc(f.maxLength) + '"></label>';
      if (f.type === "file") {
        h += '<div class="full"><p class="muted" style="margin:0 0 6px">' + esc(t.ftypes) + '</p><div class="row">' + FILE_TYPES.map(function (k) {
          return '<label class="chk"><input type="checkbox" data-acc="' + k + '"' + ((f.accept || ["png", "jpg", "jpeg", "pdf"]).indexOf(k) >= 0 ? " checked" : "") + "> " + k.toUpperCase() + "</label>"; }).join("") + "</div></div>" +
          "<label>" + esc(t.maxmb) + '<input type="number" min="1" max="' + LIMITS[S.plan].mb + '" data-k="maxMB" value="' + esc(f.maxMB || LIMITS[S.plan].mb) + '"></label>' +
          "<label>" + esc(t.pw) + '<input type="number" step="0.1" min="0" data-k="printWidthIn" value="' + esc(f.printWidthIn) + '"></label>' +
          "<label>" + esc(t.ph) + '<input type="number" step="0.1" min="0" data-k="printHeightIn" value="' + esc(f.printHeightIn) + '"></label>' +
          "<label>" + esc(t.dpi) + '<input type="number" min="50" max="600" data-k="minDPI" value="' + esc(f.minDPI || 150) + '"></label>' +
          '<p class="muted full" style="margin:0">' + esc(t.dpiT) + "</p>" +
          '<label class="chk full"><input type="checkbox" data-k="preview"' + (f.preview !== false ? " checked" : "") + "> " + esc(t.pv) + '</label><p class="muted full" style="margin:0">' + esc(t.pvT) + "</p>";
      }
      var o = (f.i18n && f.i18n[OTHER]) || {};
      h += '<details class="full"' + (o.label ? "" : " open") + "><summary>" + esc(OL[OTHER].head[L]) + '</summary><div class="grid-en">' +
        "<label>" + esc(OL[OTHER].name) + '<input data-o="label" value="' + esc(o.label) + '" placeholder="' + esc(OL[OTHER].ph) + '"></label>' +
        "<label>" + esc(OL[OTHER].help) + '<input data-o="help" value="' + esc(o.help) + '"></label>' +
        ((f.type === "select" || f.type === "radio") ? '<label class="full">' + esc(OL[OTHER].opts) + '<input data-o="options" value="' + esc((o.options || []).join(", ")) + '"></label>' : "") +
        '</div><p class="muted" style="margin:6px 0 0">' + esc(OL[OTHER].note[L]) + "</p></details>";
      h += '<div class="row"><button type="button" data-mv="-1" aria-label="' + esc(t.up) + '">↑</button><button type="button" data-mv="1" aria-label="' + esc(t.down) + '">↓</button><span style="flex:1"></span><button type="button" class="danger" data-rm>' + esc(t.remove) + "</button></div>";
      d.innerHTML = h;
      d.querySelectorAll("[data-k]").forEach(function (inp) {
        inp.addEventListener(inp.tagName === "SELECT" || inp.type === "checkbox" ? "change" : "input", function () {
          var k = inp.dataset.k, v = inp.type === "checkbox" ? inp.checked : inp.value;
          if (k === "options") v = v.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
          if (["maxLength", "maxMB", "printWidthIn", "printHeightIn", "minDPI"].indexOf(k) >= 0) v = v === "" ? undefined : Number(v);
          f[k] = v; if (k === "type") renderFields();
        });
      });
      d.querySelectorAll("[data-o]").forEach(function (inp) {
        inp.addEventListener("input", function () {
          var k = inp.dataset.o, v = inp.value; f.i18n = f.i18n || {}; f.i18n[OTHER] = f.i18n[OTHER] || {};
          if (k === "options") v = v.split(",").map(function (x) { return x.trim(); }).filter(Boolean);
          if (v === "" || (Array.isArray(v) && !v.length)) delete f.i18n[OTHER][k]; else f.i18n[OTHER][k] = v;
        });
      });
      d.querySelectorAll("[data-acc]").forEach(function (c) { c.onchange = function () { f.accept = Array.prototype.map.call(d.querySelectorAll("[data-acc]:checked"), function (x) { return x.dataset.acc; }); }; });
      d.querySelectorAll("[data-mv]").forEach(function (b) { b.onclick = function () { var j = i + Number(b.dataset.mv); if (j < 0 || j >= S.fields.length) return; var x = S.fields[i]; S.fields[i] = S.fields[j]; S.fields[j] = x; renderFields(); }; });
      d.querySelector("[data-rm]").onclick = function () { S.fields.splice(i, 1); renderFields(); };
      box.appendChild(d);
    });
  }

  async function save() {
    var lim = LIMITS[S.plan];
    var clean = S.fields.filter(function (f) { return (f.label || "").trim(); }).map(function (f) {
      var o = {}; Object.keys(f).forEach(function (k) { if (f[k] !== undefined && f[k] !== "" && f[k] !== false) o[k] = f[k]; });
      if (o.maxMB) o.maxMB = Math.min(o.maxMB, lim.mb);
      if (o.i18n) { Object.keys(o.i18n).forEach(function (k) { if (!Object.keys(o.i18n[k] || {}).length) delete o.i18n[k]; }); if (!Object.keys(o.i18n).length) delete o.i18n; }
      return o;
    });
    if (clean.length > lim.fields) return toast(fmt(t.limit, { f: lim.fields }));
    if (clean.some(function (f) { return (f.type === "select" || f.type === "radio") && !(f.options || []).length; })) return toast(t.needOpts);
    var i18n = Object.assign({}, S.extraI18n || {});
    if (S.titleOther.trim()) i18n[OTHER] = Object.assign({}, i18n[OTHER] || {}, { title: S.titleOther.trim() }); else if (i18n[OTHER]) delete i18n[OTHER].title;
    Object.keys(i18n).forEach(function (k) { if (!Object.keys(i18n[k] || {}).length) delete i18n[k]; });
    var cfg = { v: 1, title: S.title, fields: clean }; if (Object.keys(i18n).length) cfg.i18n = i18n;
    var btn = $("save"); btn.disabled = true;
    try {
      var r = await gql("mutation($m:[MetafieldsSetInput!]!){ metafieldsSet(metafields:$m){ userErrors{ message } } }",
        { m: [{ ownerId: S.current.id, namespace: "sendart", key: "fields", type: "json", value: JSON.stringify(cfg) }] });
      var errs = r.metafieldsSet.userErrors; if (errs.length) throw new Error(errs[0].message);
      toast(t.saved); await loadProducts($("q").value);
      var p = S.products.filter(function (x) { return x.id === S.current.id; })[0]; if (p) open(p);
    } catch (e) { toast(t.saveErr + e.message); }
    btn.disabled = false;
  }

  var tmr; $("q").addEventListener("input", function (e) { clearTimeout(tmr); tmr = setTimeout(function () { loadProducts(e.target.value); }, 300); });
  start().catch(function (e) { $("plist").innerHTML = '<p class="muted">' + esc(t.loadErr + e.message) + "</p>"; });
})();
