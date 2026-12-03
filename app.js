/* SendArt — embedded admin panel (App Bridge Direct API, no app server) · English / Español */
(function () {
  "use strict";
  var BACKEND = "https://sendart.divine-dust-049c.workers.dev";
  var CLIENT_ID = document.querySelector('meta[name="shopify-api-key"]').content;
  var loc = ((window.shopify && shopify.config && shopify.config.locale) || navigator.language || "en").slice(0, 2).toLowerCase();
  var L = loc === "es" ? "es" : "en", OTHER = L === "es" ? "en" : "es", DEF_OTHER = OTHER;

  var I = {
    en: {
      plan: "Plan:", seePlans: "See plans", none: "No plan", free: "Free", test: "Test mode (development store)", cShow: "Show this field", cAlways: "Always", cIf: "Only when…", cNot: "Hide when…", cField: "Field", cAny: "has an answer", cChecked: "is checked", cPick: "Answer is any of:", cNone: "Add a field above this one to use conditions.", cHint: "Conditions use the fields above this one.", nMin: "Minimum", nMax: "Maximum", nStep: "Step",
      choose: "Choose your plan to start", chooseT: "SendArt needs a plan before you can set up products. The Free plan costs nothing.", chooseBtn: "Choose a plan",
      start: "Get started in 3 steps", s1: "1. Set up a product", s1t: "Pick a product: free customization is on by default. Add extra fields only if you need them.",
      s2: "2. Turn on the block in your theme", s2t: "Add the “SendArt” block to your product page.", s2b: "Open theme editor",
      s3: "3. Place a test order", s3t: "Add a customization with a file and open the order: you’ll see every answer and file in the “SendArt” block.",
      products: "Products", search: "Search", searchPh: "Product name", loading: "Loading…", pick: "Pick a product to set up its customization.",
      noProducts: "No products match that name.", fields1: "field", fieldsN: "fields", noFields: "No fields",
      title: "Title above the fields", titleOther: "Title in Spanish (for shoppers browsing in Spanish)", titleDef: "Customize your order", titlePh: "Personaliza tu pedido",
      tpls: "Quick templates:", add: "+ Add field", save: "Save", empty: "No extra fields. Turn on free customization above, use a template or add a field.",
      freeNote: "Free plan: up to {f} fields per product and files up to {m} MB. ", upgrade: "Upgrade your plan", upgradeT: " for unlimited fields and 100 MB files.",
      fname: "Field name", fnamePh: "e.g. Your design", type: "Type", req: "Required", help: "Help for the shopper (optional)",
      opts: "Options (comma separated)", maxc: "Max. characters", ftypes: "Allowed file types", maxmb: "Max. MB",
      pw: "Print width (in)", ph: "Print height (in)", dpi: "Minimum DPI", dpiT: "With the print size, SendArt warns shoppers if their image will look blurry.",
      other: "Spanish version · Español", oName: "Nombre del campo", oHelp: "Ayuda", oOpts: "Opciones (separadas por coma)", oPh: "Tu diseño",
      otherT: "Leave it empty and Spanish shoppers will see the English text.", up: "Move field up", down: "Move field down", remove: "Remove",
      limit: "Your plan allows {f} fields per product.", needOpts: "Add options to the dropdowns.", saved: "Saved", saveErr: "Couldn’t save: ", loadErr: "Couldn’t load: ",
      support: "Support", privacy: "Privacy", yes: "Yes",
      frTitle: "Free customization", frOn: "Let shoppers add any customization", frT: "Shoppers add as many customizations as they need: where it goes, their text, any files (logos, photos, designs, references in any format) and notes. Nothing to set up and no mockups: you get everything in the order.",
      frPlaces: "Places they can choose (comma separated, optional)", frPlacesPh: "Front, Back, Sleeve", frPlacesT: "Leave it empty to skip the “Where does it go?” question.",
      frText: "Text", frFiles: "Files", frNotes: "Notes per customization", frBrief: "“Describe your order” box", frLinks: "Reference links", frCustom: "Allow “Somewhere else”", frReq: "Required before adding to cart",
      frMax: "Max. customizations", frMaxF: "Max. files per customization", frHelp: "Message for the shopper (optional)", frHelpPh: "e.g. Send us your logo and tell us where you want it.",
      frTypes: "Accepted files", frAll: "Any format", frOther: "Places and message in the other language", frNeed: "Turn on text or files for the free customization.",
      exTitle: "Extra fields (optional)", exT: "Ask for anything else with your own fields: sizes, dates, dropdowns… They can appear or hide depending on another answer.",
      qTitle: "Print-quality warning (optional)", freeMode: "Free customization", noSetup: "Not set up",
      freeNote2: "Free plan: up to 3 customizations per order line, {f} extra fields and files up to {m} MB. ",
      types: { text: "Text", textarea: "Long text", number: "Number", select: "Dropdown", radio: "Single choice", checkbox: "Checkbox", date: "Date", color: "Color", file: "File upload" }
    },
    es: {
      plan: "Plan:", seePlans: "Ver planes", none: "Sin plan", free: "Gratis", test: "Modo de prueba (tienda de desarrollo)", cShow: "Mostrar este campo", cAlways: "Siempre", cIf: "Solo si…", cNot: "Ocultar si…", cField: "Campo", cAny: "tiene respuesta", cChecked: "está marcado", cPick: "La respuesta es alguna de:", cNone: "Añade un campo arriba de este para usar condiciones.", cHint: "Las condiciones usan los campos que están arriba.", nMin: "Mínimo", nMax: "Máximo", nStep: "Intervalo",
      choose: "Escoge tu plan para empezar", chooseT: "SendArt necesita un plan antes de configurar productos. El plan Gratis no cuesta nada.", chooseBtn: "Escoger plan",
      start: "Empieza en 3 pasos", s1: "1. Configura un producto", s1t: "Elige un producto: la personalización libre ya viene activada. Añade campos adicionales solo si los necesitas.",
      s2: "2. Activa el bloque en tu tema", s2t: "Añade el bloque «SendArt» en la página de producto.", s2b: "Abrir editor de tema",
      s3: "3. Haz un pedido de prueba", s3t: "Añade una personalización con un archivo y abre la orden: verás cada respuesta y archivo en el bloque «SendArt».",
      products: "Productos", search: "Buscar", searchPh: "Nombre del producto", loading: "Cargando…", pick: "Elige un producto para configurar su personalización.",
      noProducts: "No hay productos con ese nombre.", fields1: "campo", fieldsN: "campos", noFields: "Sin campos",
      title: "Título encima de los campos", titleOther: "Título en inglés (para clientes que compran en inglés)", titleDef: "Personaliza tu pedido", titlePh: "Customize your order",
      tpls: "Plantillas rápidas:", add: "+ Añadir campo", save: "Guardar", empty: "Sin campos adicionales. Activa la personalización libre arriba, usa una plantilla o añade un campo.",
      freeNote: "Plan Gratis: hasta {f} campos por producto y archivos de hasta {m} MB. ", upgrade: "Mejora tu plan", upgradeT: " para campos ilimitados y archivos de 100 MB.",
      fname: "Nombre del campo", fnamePh: "Ej.: Tu diseño", type: "Tipo", req: "Obligatorio", help: "Ayuda para el cliente (opcional)",
      opts: "Opciones (separadas por coma)", maxc: "Máx. caracteres", ftypes: "Tipos permitidos", maxmb: "Máx. MB",
      pw: "Ancho de impresión (pulg.)", ph: "Alto de impresión (pulg.)", dpi: "DPI mínimo", dpiT: "Con el tamaño de impresión, SendArt avisa al cliente si su imagen se verá borrosa.",
      other: "Versión en inglés · English", oName: "Field name", oHelp: "Help text", oOpts: "Options (comma separated)", oPh: "Your design",
      otherT: "Si lo dejas vacío, el cliente en inglés verá el texto en español.", up: "Subir campo", down: "Bajar campo", remove: "Quitar",
      limit: "Tu plan permite {f} campos por producto.", needOpts: "Añade opciones a los desplegables.", saved: "Guardado", saveErr: "No se pudo guardar: ", loadErr: "No se pudo cargar: ",
      support: "Soporte", privacy: "Privacidad", yes: "Sí",
      frTitle: "Personalización libre", frOn: "Deja que el cliente añada cualquier personalización", frT: "El cliente añade todas las personalizaciones que necesite: dónde va, su texto, cualquier archivo (logos, fotos, diseños o referencias en cualquier formato) y notas. Sin configurar nada y sin mockups: todo te llega en la orden.",
      frPlaces: "Ubicaciones para escoger (separadas por coma, opcional)", frPlacesPh: "Frente, Espalda, Manga", frPlacesT: "Déjalo vacío para no preguntar «¿Dónde va?».",
      frText: "Texto", frFiles: "Archivos", frNotes: "Notas en cada personalización", frBrief: "Caja «Describe tu pedido»", frLinks: "Enlaces de referencia", frCustom: "Permitir «Otro lugar»", frReq: "Obligatorio antes de añadir al carrito",
      frMax: "Máx. personalizaciones", frMaxF: "Máx. archivos por personalización", frHelp: "Mensaje para el cliente (opcional)", frHelpPh: "Ej.: Envíanos tu logo y dinos dónde lo quieres.",
      frTypes: "Archivos aceptados", frAll: "Cualquier formato", frOther: "Ubicaciones y mensaje en el otro idioma", frNeed: "Activa texto o archivos en la personalización libre.",
      exTitle: "Campos adicionales (opcional)", exT: "Pide cualquier otra cosa con tus propios campos: tallas, fechas, desplegables… Pueden aparecer u ocultarse según otra respuesta.",
      qTitle: "Aviso de calidad de impresión (opcional)", freeMode: "Personalización libre", noSetup: "Sin configurar",
      freeNote2: "Plan Gratis: hasta 3 personalizaciones por artículo, {f} campos adicionales y archivos de hasta {m} MB. ",
      types: { text: "Texto", textarea: "Texto largo", number: "Número", select: "Desplegable", radio: "Opción única", checkbox: "Casilla", date: "Fecha", color: "Color", file: "Subir archivo" }
    }
  };
  var t = I[L];
  // Labels for the translation box, written in the language being translated to
  var OL = {
    en: { head: { en: "English version", es: "Versión en inglés · English" }, name: "Field name", help: "Help text", opts: "Options (comma separated)", ph: "Your design",
      title: { en: "Title in English", es: "Título en inglés (para clientes que compran en inglés)" }, tph: "Customize your order",
      note: { en: "Leave it empty and English shoppers will see the main text.", es: "Si lo dejas vacío, el cliente en inglés verá el texto principal." },
      places: "Places (comma separated)", pph: "Front, Back, Sleeve", fhelp: "Message for the shopper" },
    es: { head: { en: "Spanish version · Español", es: "Versión en español" }, name: "Nombre del campo", help: "Ayuda", opts: "Opciones (separadas por coma)", ph: "Tu diseño",
      title: { en: "Title in Spanish (for shoppers browsing in Spanish)", es: "Título en español" }, tph: "Personaliza tu pedido",
      note: { en: "Leave it empty and Spanish shoppers will see the main text.", es: "Si lo dejas vacío, el cliente en español verá el texto principal." },
      places: "Ubicaciones (separadas por coma)", pph: "Frente, Espalda, Manga", fhelp: "Mensaje para el cliente" }
  };
  function rid() { return "f" + Math.random().toString(36).slice(2, 8); }
  function ids(list) { (list || []).forEach(function (f) { if (!f.id) f.id = rid(); }); return list; }
  function fmt(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }

  var PRE_LAUNCH = true;
  var LIMITS = { none: { fields: 0, mb: 25 }, free: { fields: 3, mb: 25 }, pro: { fields: 99, mb: 100 }, business: { fields: 99, mb: 100 } };
  var PLAN_LABEL = { none: t.none, free: t.free, pro: "Pro", business: "Business" };
  var TYPES = ["text", "textarea", "number", "select", "radio", "checkbox", "date", "color", "file"];
  var FILE_TYPES = ["png", "jpg", "jpeg", "webp", "heic", "pdf", "svg", "ai", "eps", "psd", "tiff", "cdr", "dxf", "dst", "pes", "zip", "rar", "docx", "txt"];
  function defFree() { return { on: true, places: [], text: true, files: true, notes: true, brief: true, links: true, custom: true, required: true, max: 10, maxFiles: 5, accept: [] }; }

  // Templates: label in the admin's language + translation for the other language
  function tf(o, en, es) { var a = L === "es" ? es : en, b = L === "es" ? en : es; var f = Object.assign({}, o, a); f.i18n = {}; f.i18n[OTHER] = b; return f; }
  var TEMPLATES = {
    files: { en: "Receive files", es: "Recibir archivos", f: [
      tf({ id: "fl1", type: "file", required: true, accept: ["png", "jpg", "pdf", "ai", "svg", "zip"] }, { label: "Your file", help: "Upload the file we should use for your order." }, { label: "Tu archivo", help: "Sube el archivo que usaremos para tu pedido." }),
      tf({ id: "fl2", type: "textarea", maxLength: 500 }, { label: "Instructions" }, { label: "Instrucciones" })] },
    text: { en: "Text or logo", es: "Texto o logo", f: [
      tf({ id: "tx1", type: "radio", required: true }, { label: "What do you want to add?", options: ["Text", "Logo", "Text and logo"] }, { label: "¿Qué quieres añadir?", options: ["Texto", "Logo", "Texto y logo"] }),
      tf({ id: "tx2", type: "text", required: true, maxLength: 40, showIf: { id: "tx1", v: "0|2" } }, { label: "Your text" }, { label: "Tu texto" }),
      tf({ id: "tx3", type: "select", showIf: { id: "tx1", v: "0|2" } }, { label: "Font", options: ["Classic", "Modern", "Script"] }, { label: "Fuente", options: ["Clásica", "Moderna", "Script"] }),
      tf({ id: "tx4", type: "file", required: true, accept: ["png", "svg", "ai", "pdf"], showIf: { id: "tx1", v: "1|2" } }, { label: "Your logo" }, { label: "Tu logo" })] },
    size: { en: "Custom size", es: "Medidas", f: [
      tf({ id: "sz1", type: "number", required: true, min: 1, step: 0.5 }, { label: "Width (in)" }, { label: "Ancho (pulg.)" }),
      tf({ id: "sz2", type: "number", required: true, min: 1, step: 0.5 }, { label: "Height (in)" }, { label: "Alto (pulg.)" }),
      tf({ id: "sz3", type: "select", required: true }, { label: "Material", options: ["Vinyl", "Canvas", "Other"] }, { label: "Material", options: ["Vinil", "Lona", "Otro"] }),
      tf({ id: "sz4", type: "text", required: true, showIf: { id: "sz3", v: "2" } }, { label: "Which material?" }, { label: "¿Cuál material?" })] },
    gift: { en: "Gift", es: "Regalo", f: [
      tf({ id: "gf1", type: "text", maxLength: 40 }, { label: "Name" }, { label: "Nombre" }),
      tf({ id: "gf2", type: "checkbox", checkedValue: t.yes }, { label: "Gift wrap" }, { label: "Envolver para regalo" }),
      tf({ id: "gf3", type: "textarea", maxLength: 200, showIf: { id: "gf2" } }, { label: "Card message" }, { label: "Mensaje de la tarjeta" }),
      tf({ id: "gf4", type: "date" }, { label: "Date you need it" }, { label: "Fecha que lo necesitas" })] },
    shirts: { en: "Apparel", es: "Ropa", f: [
      tf({ id: "sh1", type: "file", required: true, accept: ["png", "jpg", "pdf", "svg", "ai", "eps", "psd"] }, { label: "Your design", help: "Any file: logo, photo or design." }, { label: "Tu diseño", help: "Cualquier archivo: logo, foto o diseño." }),
      tf({ id: "sh2", type: "select", required: true }, { label: "Placement", options: ["Front", "Back", "Front and back"] }, { label: "Ubicación", options: ["Frente", "Espalda", "Frente y espalda"] }),
      tf({ id: "sh3", type: "checkbox", checkedValue: t.yes }, { label: "Add a name on the back" }, { label: "Añadir nombre en la espalda" }),
      tf({ id: "sh4", type: "text", required: true, maxLength: 20, showIf: { id: "sh3" } }, { label: "Name" }, { label: "Nombre" })] }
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
      var n = 0, fr = false; try { var pc = p.metafield ? JSON.parse(p.metafield.value) : {}; n = (pc.fields || []).length; fr = !!pc.free; } catch (e) {}
      var lab = [fr ? t.freeMode : "", n ? n + " " + (n === 1 ? t.fields1 : t.fieldsN) : ""].filter(Boolean).join(" + ") || t.noSetup;
      b.innerHTML = img + "<span>" + esc(p.title) + "<small>" + esc(lab) + "</small></span>";
      b.onclick = function () { open(p); };
      $("plist").appendChild(b);
    });
  }

  function open(p) {
    S.current = p; var cfg = {};
    try { cfg = p.metafield ? JSON.parse(p.metafield.value) : {}; } catch (e) {}
    S.fields = ids(cfg.fields || []); S.title = cfg.title || t.titleDef;
    // New products start in free mode; products saved before v2 keep their fields and start with free mode off
    S.free = cfg.free ? Object.assign(defFree(), cfg.free, { on: true }) : Object.assign(defFree(), { on: !p.metafield });
    S.extraI18n = cfg.i18n || {};
    var has = function (k) { return (cfg.i18n && cfg.i18n[k]) || (cfg.free && cfg.free.i18n && cfg.free.i18n[k]) || (cfg.fields || []).some(function (f) { return f.i18n && f.i18n[k]; }); };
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
      '<div id="fbox"></div>' +
      '<h2 style="margin-top:6px">' + esc(t.exTitle) + '</h2><p class="muted">' + esc(t.exT) + '</p>' +
      '<div><p class="muted" style="margin-bottom:8px">' + esc(t.tpls) + '</p><div class="tpls">' + Object.keys(TEMPLATES).map(function (k) { return '<button type="button" data-tpl="' + k + '">' + esc(TEMPLATES[k][L]) + "</button>"; }).join("") + "</div></div>" +
      '<div id="flist" style="display:flex;flex-direction:column;gap:12px"></div>' +
      '<div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" id="add">' + esc(t.add) + '</button><span style="flex:1"></span>' +
      '<button type="button" class="primary" id="save">' + esc(t.save) + "</button></div>" +
      (S.plan === "free" ? '<p class="muted">' + esc(fmt(t.freeNote2, { f: lim.fields, m: lim.mb })) + '<a href="' + esc($("plansBtn").href) + '" target="_top">' + esc(t.upgrade) + "</a>" + esc(t.upgradeT) + "</p>" : "");
    $("editor").innerHTML = h;
    $("ftitle").oninput = function (e) { S.title = e.target.value; };
    $("ftitleO").oninput = function (e) { S.titleOther = e.target.value; };
    document.querySelectorAll("[data-tpl]").forEach(function (b) { b.onclick = function () { S.fields = JSON.parse(JSON.stringify(TEMPLATES[b.dataset.tpl].f));
      // Keep the product's main language: if it was set up in the other language, swap the template texts
      if (OTHER !== DEF_OTHER) S.fields.forEach(function (f) { var tr = f.i18n[DEF_OTHER], mine = {}; ["label", "help", "options"].forEach(function (k) { if (f[k] != null) mine[k] = f[k]; if (tr[k] != null) f[k] = tr[k]; else delete f[k]; }); f.i18n = {}; f.i18n[OTHER] = mine; }); var map = {}; S.fields.forEach(function (f) { var n = rid(); map[f.id] = n; f.id = n; }); S.fields.forEach(function (f) { if (f.showIf) f.showIf.id = map[f.showIf.id]; }); renderEditorKeep(); }; });
    $("add").onclick = function () { S.fields.push({ id: rid(), type: "text", label: "", required: false }); renderFields(); };
    $("save").onclick = save;
    renderFree();
    renderFields();
  }

  // Free customization mode settings
  function renderFree() {
    var F = S.free, o = (F.i18n && F.i18n[OTHER]) || {};
    var ck = function (k, label) { return '<label class="chk"><input type="checkbox" data-fr="' + k + '"' + (F[k] !== false ? " checked" : "") + "> " + esc(label) + "</label>"; };
    var h = '<div class="free' + (F.on ? " on" : "") + '"><label class="chk big"><input type="checkbox" data-fr="on"' + (F.on ? " checked" : "") + '> <span><b>' + esc(t.frTitle) + '</b> · ' + esc(t.frOn) + '</span></label>' +
      '<p class="muted">' + esc(t.frT) + "</p>";
    if (F.on) {
      h += '<label>' + esc(t.frPlaces) + '<input data-frl="places" value="' + esc((F.places || []).join(", ")) + '" placeholder="' + esc(t.frPlacesPh) + '"><span class="muted">' + esc(t.frPlacesT) + "</span></label>" +
        '<div class="row">' + ck("text", t.frText) + ck("files", t.frFiles) + ck("notes", t.frNotes) + ck("custom", t.frCustom) + ck("brief", t.frBrief) + ck("links", t.frLinks) + ck("required", t.frReq) + "</div>" +
        '<div class="two-col"><label>' + esc(t.frMax) + '<input type="number" min="1" max="20" data-frn="max" value="' + esc(F.max || 10) + '"></label>' +
        "<label>" + esc(t.frMaxF) + '<input type="number" min="1" max="10" data-frn="maxFiles" value="' + esc(F.maxFiles || 5) + '"></label></div>' +
        "<label>" + esc(t.frHelp) + '<input data-frs="help" value="' + esc(F.help) + '" placeholder="' + esc(t.frHelpPh) + '"></label>' +
        '<details><summary>' + esc(t.frTypes) + ": " + esc(F.accept && F.accept.length ? F.accept.join(", ").toUpperCase() : t.frAll) + '</summary><div class="row" style="margin-top:8px">' +
        '<label class="chk"><input type="checkbox" data-fall' + (F.accept && F.accept.length ? "" : " checked") + "> " + esc(t.frAll) + "</label>" +
        FILE_TYPES.filter(function (k) { return k !== "jpeg"; }).map(function (k) { return '<label class="chk"><input type="checkbox" data-facc="' + k + '"' + ((F.accept || []).indexOf(k) >= 0 ? " checked" : "") + "> " + k.toUpperCase() + "</label>"; }).join("") + "</div></details>" +
        '<details' + (o.places || o.help ? "" : "") + '><summary>' + esc(OL[OTHER].head[L]) + '</summary><div class="grid-en">' +
        "<label>" + esc(OL[OTHER].places) + '<input data-fro="places" value="' + esc((o.places || []).join(", ")) + '" placeholder="' + esc(OL[OTHER].pph) + '"></label>' +
        "<label>" + esc(OL[OTHER].fhelp) + '<input data-fro="help" value="' + esc(o.help) + '"></label></div><p class="muted" style="margin:6px 0 0">' + esc(OL[OTHER].note[L]) + "</p></details>";
    }
    h += "</div>";
    var box = $("fbox"); box.innerHTML = h;
    var list = function (v) { return v.split(",").map(function (x) { return x.trim(); }).filter(Boolean); };
    box.querySelectorAll("[data-fr]").forEach(function (c) { c.onchange = function () { F[c.dataset.fr] = c.checked; if (c.dataset.fr === "on") renderFree(); }; });
    box.querySelectorAll("[data-frl]").forEach(function (c) { c.oninput = function () { F.places = list(c.value); }; });
    box.querySelectorAll("[data-frn]").forEach(function (c) { c.oninput = function () { F[c.dataset.frn] = Number(c.value) || undefined; }; });
    box.querySelectorAll("[data-frs]").forEach(function (c) { c.oninput = function () { F.help = c.value; }; });
    box.querySelectorAll("[data-fro]").forEach(function (c) { c.oninput = function () {
      F.i18n = F.i18n || {}; var x = F.i18n[OTHER] = F.i18n[OTHER] || {}, v = c.dataset.fro === "places" ? list(c.value) : c.value.trim();
      if (!v.length) delete x[c.dataset.fro]; else x[c.dataset.fro] = v; }; });
    var all = box.querySelector("[data-fall]");
    if (all) all.onchange = function () { if (all.checked) { F.accept = []; box.querySelectorAll("[data-facc]").forEach(function (x) { x.checked = false; }); } };
    box.querySelectorAll("[data-facc]").forEach(function (c) { c.onchange = function () {
      F.accept = Array.prototype.map.call(box.querySelectorAll("[data-facc]:checked"), function (x) { return x.dataset.facc; });
      if (F.accept.indexOf("jpg") >= 0) F.accept.push("jpeg");
      all.checked = !F.accept.length; }; });
  }

  function renderEditorKeep() { var f = S.fields; renderEditor(); S.fields = f; renderFields(); }

  // Conditional logic: a field can depend on any field above it (option indexes work in both languages)
  function condHtml(f, i) {
    var prev = S.fields.slice(0, i).filter(function (p) { return p.type !== "file" && (p.label || "").trim(); });
    var c = f.showIf || {}, mode = !c.id ? "" : c.not ? "not" : "if";
    if (c.id && !prev.some(function (p) { return p.id === c.id; })) { mode = ""; }
    var h = '<div class="full cond"><label>' + esc(t.cShow) + ' <select data-cm><option value="">' + esc(t.cAlways) + '</option>' +
      (prev.length ? '<option value="if"' + (mode === "if" ? " selected" : "") + ">" + esc(t.cIf) + '</option><option value="not"' + (mode === "not" ? " selected" : "") + ">" + esc(t.cNot) + "</option>" : "") + "</select></label>";
    if (!prev.length) return h + '<p class="muted" style="margin:4px 0 0">' + esc(i ? t.cHint : t.cNone) + "</p></div>";
    if (mode) {
      var src = prev.filter(function (p) { return p.id === c.id; })[0];
      h += ' <label>' + esc(t.cField) + ' <select data-cf>' + prev.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === c.id ? " selected" : "") + ">" + esc(p.label) + "</option>"; }).join("") + "</select></label>";
      if (src.type === "select" || src.type === "radio") {
        var sel = c.v ? String(c.v).split("|") : [];
        h += '<p class="muted" style="margin:6px 0 4px">' + esc(t.cPick) + '</p><div class="row">' + (src.options || []).map(function (o, j) {
          return '<label class="chk"><input type="checkbox" data-cv="' + j + '"' + (sel.indexOf(String(j)) >= 0 ? " checked" : "") + "> " + esc(o) + "</label>"; }).join("") + "</div>";
      } else h += ' <span class="muted">' + esc(src.type === "checkbox" ? t.cChecked : t.cAny) + "</span>";
    }
    return h + "</div>";
  }
  function condWire(d, f) {
    var m = d.querySelector("[data-cm]"), cf = d.querySelector("[data-cf]");
    if (m) m.onchange = function () {
      if (!m.value) delete f.showIf;
      else { var i = S.fields.indexOf(f), first = S.fields.slice(0, i).filter(function (p) { return p.type !== "file" && (p.label || "").trim(); }).pop(); f.showIf = { id: (f.showIf && f.showIf.id) || first.id }; if (m.value === "not") f.showIf.not = true; }
      renderFields();
    };
    if (cf) cf.onchange = function () { f.showIf = { id: cf.value, not: f.showIf && f.showIf.not || undefined }; renderFields(); };
    d.querySelectorAll("[data-cv]").forEach(function (x) { x.onchange = function () {
      var v = Array.prototype.map.call(d.querySelectorAll("[data-cv]:checked"), function (y) { return y.dataset.cv; }).join("|");
      if (v) f.showIf.v = v; else delete f.showIf.v;
    }; });
  }

  function renderFields() {
    var box = $("flist"); box.innerHTML = "";
    if (!S.fields.length) { box.innerHTML = S.free.on ? "" : '<div class="empty">' + esc(t.empty) + "</div>"; return; }
    S.fields.forEach(function (f, i) {
      var d = document.createElement("div"); d.className = "field";
      var typeOpts = TYPES.map(function (k) { return '<option value="' + k + '"' + (f.type === k ? " selected" : "") + ">" + esc(t.types[k]) + "</option>"; }).join("");
      var h = '<label class="two">' + esc(t.fname) + '<input data-k="label" value="' + esc(f.label) + '" placeholder="' + esc(t.fnamePh) + '"></label>' +
        "<label>" + esc(t.type) + '<select data-k="type">' + typeOpts + "</select></label>" +
        '<label class="chk" style="align-self:end"><input type="checkbox" data-k="required"' + (f.required ? " checked" : "") + "> " + esc(t.req) + "</label>" +
        '<label class="full">' + esc(t.help) + '<input data-k="help" value="' + esc(f.help) + '"></label>';
      if (f.type === "select" || f.type === "radio") h += '<label class="full">' + esc(t.opts) + '<input data-k="options" value="' + esc((f.options || []).join(", ")) + '"></label>';
      if (f.type === "number") h += "<label>" + esc(t.nMin) + '<input type="number" step="any" data-k="min" value="' + esc(f.min) + '"></label><label>' + esc(t.nMax) + '<input type="number" step="any" data-k="max" value="' + esc(f.max) + '"></label><label>' + esc(t.nStep) + '<input type="number" step="any" min="0" data-k="step" value="' + esc(f.step) + '"></label>';
      if (f.type === "text" || f.type === "textarea") h += "<label>" + esc(t.maxc) + '<input type="number" min="1" data-k="maxLength" value="' + esc(f.maxLength) + '"></label>';
      if (f.type === "file") {
        h += '<div class="full"><p class="muted" style="margin:0 0 6px">' + esc(t.ftypes) + '</p><div class="row">' + FILE_TYPES.map(function (k) {
          return '<label class="chk"><input type="checkbox" data-acc="' + k + '"' + ((f.accept || ["png", "jpg", "jpeg", "pdf", "ai", "svg", "psd", "zip"]).indexOf(k) >= 0 ? " checked" : "") + "> " + k.toUpperCase() + "</label>"; }).join("") + "</div></div>" +
          "<label>" + esc(t.maxmb) + '<input type="number" min="1" max="' + LIMITS[S.plan].mb + '" data-k="maxMB" value="' + esc(f.maxMB || LIMITS[S.plan].mb) + '"></label>' +
          '<details class="full"' + (f.printWidthIn ? " open" : "") + "><summary>" + esc(t.qTitle) + '</summary><div class="grid-en" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
          "<label>" + esc(t.pw) + '<input type="number" step="0.1" min="0" data-k="printWidthIn" value="' + esc(f.printWidthIn) + '"></label>' +
          "<label>" + esc(t.ph) + '<input type="number" step="0.1" min="0" data-k="printHeightIn" value="' + esc(f.printHeightIn) + '"></label>' +
          "<label>" + esc(t.dpi) + '<input type="number" min="50" max="600" data-k="minDPI" value="' + esc(f.minDPI || 150) + '"></label></div>' +
          '<p class="muted" style="margin:6px 0 0">' + esc(t.dpiT) + "</p></details>";
      }
      var o = (f.i18n && f.i18n[OTHER]) || {};
      h += '<details class="full"' + (o.label ? "" : " open") + "><summary>" + esc(OL[OTHER].head[L]) + '</summary><div class="grid-en">' +
        "<label>" + esc(OL[OTHER].name) + '<input data-o="label" value="' + esc(o.label) + '" placeholder="' + esc(OL[OTHER].ph) + '"></label>' +
        "<label>" + esc(OL[OTHER].help) + '<input data-o="help" value="' + esc(o.help) + '"></label>' +
        ((f.type === "select" || f.type === "radio") ? '<label class="full">' + esc(OL[OTHER].opts) + '<input data-o="options" value="' + esc((o.options || []).join(", ")) + '"></label>' : "") +
        '</div><p class="muted" style="margin:6px 0 0">' + esc(OL[OTHER].note[L]) + "</p></details>";
      h += condHtml(f, i);
      h += '<div class="row"><button type="button" data-mv="-1" aria-label="' + esc(t.up) + '">↑</button><button type="button" data-mv="1" aria-label="' + esc(t.down) + '">↓</button><span style="flex:1"></span><button type="button" class="danger" data-rm>' + esc(t.remove) + "</button></div>";
      d.innerHTML = h;
      d.querySelectorAll("[data-k]").forEach(function (inp) {
        inp.addEventListener(inp.tagName === "SELECT" || inp.type === "checkbox" ? "change" : "input", function () {
          var k = inp.dataset.k, v = inp.type === "checkbox" ? inp.checked : inp.value;
          if (k === "options") v = v.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
          if (["maxLength", "maxMB", "printWidthIn", "printHeightIn", "minDPI", "min", "max", "step"].indexOf(k) >= 0) v = v === "" ? undefined : Number(v);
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
      condWire(d, f);
      d.querySelector("[data-rm]").onclick = function () { S.fields.splice(i, 1); renderFields(); };
      box.appendChild(d);
    });
  }

  async function save() {
    var lim = LIMITS[S.plan];
    var clean = S.fields.filter(function (f) { return (f.label || "").trim(); }).map(function (f) {
      var o = {}; Object.keys(f).forEach(function (k) { if (f[k] !== undefined && f[k] !== "" && f[k] !== false) o[k] = f[k]; });
      if (o.maxMB) o.maxMB = Math.min(o.maxMB, lim.mb);
      if (o.showIf) {
        var i = S.fields.indexOf(f), src = S.fields.slice(0, i).filter(function (p) { return p.id === o.showIf.id && p.type !== "file"; })[0];
        if (!src) delete o.showIf;
        else { o.showIf = { id: src.id, v: (src.type === "select" || src.type === "radio") ? o.showIf.v : undefined, not: o.showIf.not || undefined }; }
      }
      if (o.i18n) { Object.keys(o.i18n).forEach(function (k) { if (!Object.keys(o.i18n[k] || {}).length) delete o.i18n[k]; }); if (!Object.keys(o.i18n).length) delete o.i18n; }
      return o;
    });
    if (clean.length > lim.fields) return toast(fmt(t.limit, { f: lim.fields }));
    if (clean.some(function (f) { return (f.type === "select" || f.type === "radio") && !(f.options || []).length; })) return toast(t.needOpts);
    var i18n = Object.assign({}, S.extraI18n || {});
    if (S.titleOther.trim()) i18n[OTHER] = Object.assign({}, i18n[OTHER] || {}, { title: S.titleOther.trim() }); else if (i18n[OTHER]) delete i18n[OTHER].title;
    Object.keys(i18n).forEach(function (k) { if (!Object.keys(i18n[k] || {}).length) delete i18n[k]; });
    var cfg = { v: 2, title: S.title, fields: clean }; if (Object.keys(i18n).length) cfg.i18n = i18n;
    if (S.free.on) {
      var F = {}; Object.keys(S.free).forEach(function (k) { var v = S.free[k]; if (k !== "on" && v !== undefined && v !== "" && !(Array.isArray(v) && !v.length)) F[k] = v; });
      if (F.i18n) { Object.keys(F.i18n).forEach(function (k) { if (!Object.keys(F.i18n[k] || {}).length) delete F.i18n[k]; }); if (!Object.keys(F.i18n).length) delete F.i18n; }
      if (F.text === false && F.files === false) return toast(t.frNeed);
      cfg.free = F;
    }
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
