/* SendArt — embedded admin panel (App Bridge Direct API, no app server) · English / Español */
(function () {
  "use strict";
  var BACKEND = "https://sendart.divine-dust-049c.workers.dev";
  var CLIENT_ID = document.querySelector('meta[name="shopify-api-key"]').content;
  // Language: the merchant's choice (ES | EN switch, remembered), otherwise the Shopify admin language
  var loc = ((window.shopify && shopify.config && shopify.config.locale) || navigator.language || "en").slice(0, 2).toLowerCase();
  var saved = null; try { saved = localStorage.getItem("sendart-lang"); } catch (e) {}
  var L = saved === "es" || saved === "en" ? saved : loc === "es" ? "es" : "en", OTHER = L === "es" ? "en" : "es", DEF_OTHER = OTHER;

  var I = {
    en: {
      gText: "Text and data", gChoice: "Choices", gFile: "Files", gLayout: "Layout", tplLoad: "Load a template…", stOn: "Shoppers see this set on its products.", stOff: "Saved but hidden from shoppers.",
      navSets: "Option sets", langL: "Language", extrasPaid: "On the Free plan your options work, but extras ($) are only charged on Pro and Business.", setsT: "Create a set of options once and apply it to all products, specific products, collections or tags. When a product matches several active sets, they stack in this order.",
      create: "Create option set", colName: "Option set", colApply: "Applies to", colFields: "Options", colStatus: "Status", active: "Active", draft: "Draft",
      edit: "Edit", dup: "Duplicate", del: "Delete", delQ: "Delete", copySuffix: " (copy)", setsEmpty: "You don’t have option sets yet. Start from a template or a blank set.",
      blank: "Blank set", blankT: "Start from scratch", fromTpl: "Start with a template or a blank set", tplN: "{n} options ready to edit", back: "Option sets", cancel: "Cancel",
      setNamePh: "Option set name", setNameT: "Only you see this name.", newSet: "New option set", tabApply: "Apply to", statusL: "Status",
      apAll: "All products", apAllT: "Every product in your store, including new ones.", apProducts: "Specific products", apProductsT: "Choose products one by one.",
      apCollections: "Collections", apCollectionsT: "Products in these collections, including ones you add later.", apTags: "Product tags", apTagsT: "Products with any of these tags.",
      pickProducts: "Choose products", pickColl: "Choose collections", tagsL: "Tags (comma separated)", tagsPh: "custom, personalized",
      exclude: "Exclude products", excludeT: "These products won’t show this set.", pickEx: "Choose products to exclude", nothing: "Nothing selected yet.",
      sumAll: "All products", sumP: "{n} products", sumP1: "1 product", sumC: "{n} collections", sumC1: "1 collection", sumT: "Tags: {x}", sumEx: " · {n} excluded", sumEx1: " · 1 excluded", sumNone: "Not assigned",
      needApply: "Choose where this set applies.", applying: "Applying to your products…", appliedAll: "Saved · shown on every product", appliedN: "Saved · applied to {n} products",
      setLimit: "The Free plan includes 1 active option set. Upgrade for unlimited sets.", setSync: "Sync", syncNow: "Sync now", synced: "Synced · {n} products updated", never: "never",
      syncInfo: "Sets by collection or tag update every time you open SendArt, so new products get their options. Last sync: {d}.", mvUp: "Move up", mvDown: "Move down",
      bPrice: "Extra $", bCond: "Condition", on: "On", storeSet: "Whole store", groupName: "{t} and {n} more", saveSet: "Save",
      plan: "Plan:", seePlans: "See plans", none: "No plan", free: "Free", test: "Test mode (development store)", cShow: "Show this field", cAlways: "Always", cIf: "Only when…", cNot: "Hide when…", cField: "Field", cAny: "has an answer", cChecked: "is checked", cPick: "Answer is any of:", cNone: "Add a field above this one to use conditions.", cHint: "Conditions use the fields above this one.", nMin: "Minimum", nMax: "Maximum", nStep: "Step",
      choose: "Choose your plan to start", chooseT: "SendArt needs a plan before you can create option sets. The Free plan costs nothing.", chooseBtn: "Choose a plan",
      start: "Get started in 3 steps", s1: "1. Create an option set", s1t: "Start from a template or blank, add your options and choose the products it applies to.",
      s2: "2. Turn on the block in your theme", s2t: "Add the “SendArt” block to your product page.", s2b: "Open theme editor",
      s3: "3. Place a test order", s3t: "Add a customization with a file and open the order: you’ll see every answer and file in the “SendArt” block.",
      products: "Products", search: "Search", searchPh: "Product name", loading: "Loading…", pick: "Pick a product to set up its customization.",
      noProducts: "No products match that name.", fields1: "field", fieldsN: "fields", noFields: "No fields",
      title: "Title above the fields", titleOther: "Title in Spanish (for shoppers browsing in Spanish)", titleDef: "Customize your order", titlePh: "Personaliza tu pedido",
      tpls: "Quick templates:", add: "Add field", save: "Save", empty: "No extra fields. Turn on free customization above, use a template or add a field.",
      freeNote: "Free plan: up to {f} fields per product and files up to {m} MB. ", upgrade: "Upgrade your plan", upgradeT: " to charge extras and accept 100 MB files.",
      fname: "Field name", fnamePh: "e.g. Your design", type: "Type", req: "Required", help: "Help for the shopper (optional)",
      opts: "Options (comma separated)", maxc: "Max. characters", ftypes: "Allowed file types", maxmb: "Max. MB",
      pw: "Print width (in)", ph: "Print height (in)", dpi: "Minimum DPI", dpiT: "With the print size, SendArt warns shoppers if their image will look blurry.",
      other: "Spanish version · Español", oName: "Nombre del campo", oHelp: "Ayuda", oOpts: "Opciones (separadas por coma)", oPh: "Tu diseño",
      otherT: "Leave it empty and Spanish shoppers will see the English text.", up: "Move field up", down: "Move field down", remove: "Remove",
      limit: "Your plan allows {f} fields per option set.", needOpts: "Add options to the dropdowns.", saved: "Saved", saveErr: "Couldn’t save: ", loadErr: "Couldn’t load: ",
      support: "Support", privacy: "Privacy", yes: "Yes",
      frTitle: "Free customization", frOn: "Let shoppers add any customization", frT: "Shoppers add as many customizations as they need: where it goes, their text, any files (logos, photos, designs, references in any format) and notes. Nothing to set up and no mockups: you get everything in the order.",
      frPlaces: "Places they can choose (comma separated, optional)", frPlacesPh: "Front, Back, Sleeve", frPlacesT: "Leave it empty to skip the “Where does it go?” question.",
      frText: "Text", frFiles: "Files", frNotes: "Notes per customization", frBrief: "“Describe your order” box", frLinks: "Reference links", frCustom: "Allow “Somewhere else”", frReq: "Required before adding to cart",
      frMax: "Max. customizations", frMaxF: "Max. files per customization", frHelp: "Message for the shopper (optional)", frHelpPh: "e.g. Send us your logo and tell us where you want it.",
      frTypes: "Accepted files", frAll: "Any format", frOther: "Places and message in the other language", frNeed: "Turn on text or files for the free customization.",
      exTitle: "Extra fields (optional)", exT: "Ask for anything else with your own fields: sizes, dates, dropdowns… They can appear or hide depending on another answer.",
      qTitle: "Print-quality warning (optional)", freeMode: "Free customization", noSetup: "Not set up",
      freeNote2: "Free plan: unlimited option sets and fields, up to 3 free customizations per order line and files up to {m} MB. ",
      navHome: "Home", navProducts: "Products", navSettings: "Settings", s1b: "Create option set", whatTitle: "What you can do",
      f1: "Any option type", f1t: "Buttons, color and image swatches, dropdowns, multiple choice, text, dates and file uploads.",
      f2: "Charge for extras", f2t: "Add a price to any option or per letter. It’s added in the cart and checkout on every Shopify plan.",
      f3: "Steps and sections", f3t: "Group options in numbered steps that open one by one, so long forms feel short.",
      f4: "Apply it anywhere", f4t: "One set for all products, specific products, collections or tags. Several sets can stack on the same product.",
      setPlan: "Your plan", setPrice: "Price extras", setTheme: "Theme block", setThemeT: "SendArt shows on the product page through the “SendArt” app block. Add it once in the theme editor.",
      setHelp: "Help", setHelpT: "Write to info@neroillusion.com — we reply in English or Spanish.", ctRetry: "Try again",
      ctOk: "Active: extras are added to the price in the cart and checkout.", tabFields: "Options", tabFree: "Free customization", tabGeneral: "General",
      unnamed: "Untitled", secHint: "Fields below this section are grouped in a step that opens and closes.", optsN: "options", saveHint: "Changes are saved when you press Save.",
      oLabel: "Option", oPrice: "Extra $", oColor: "Color", oImage: "Image URL", oUpload: "Upload", oUploading: "Uploading…", oAdd: "Add option", oOther: "In English",
      fPrice: "Extra if answered ($)", fPriceChar: "Extra per letter ($)", minSel: "Min. choices", maxSel: "Max. choices", maxFiles: "Max. files", frPrice: "Extra per customization ($)",
      store: "Whole store", storeT: "Form for every product without its own setup", storeH: "Whole store · products without their own setup",
      hide: "Hide SendArt on this product", copy: "Copy to other products", copied: "Copied to {n} products", ctOn: "Price extras are charged at checkout", ctOff: "Couldn’t turn on price extras: ",
      needLabels: "Every option needs a name.", upErr: "Couldn’t upload the image: ", priceT: "Extras are added to the product price in the cart and checkout. Discount codes still apply.",
      types: { text: "Text", textarea: "Long text", number: "Number", email: "Email", phone: "Phone", date: "Date", color: "Color picker", select: "Dropdown", radio: "Single choice (list)", buttons: "Buttons", swatch: "Color swatches", imgswatch: "Image swatches", multi: "Multiple choice", checkbox: "Checkbox", file: "File upload", heading: "Heading", paragraph: "Paragraph", section: "Section (step)" }
    },
    es: {
      gText: "Texto y datos", gChoice: "Opciones para escoger", gFile: "Archivos", gLayout: "Organización", tplLoad: "Cargar una plantilla…", stOn: "Los clientes ven este conjunto en sus productos.", stOff: "Guardado, pero oculto para los clientes.",
      navSets: "Conjuntos de opciones", langL: "Idioma", extrasPaid: "En el plan Gratis tus opciones funcionan, pero los recargos ($) solo se cobran en Pro y Business.", setsT: "Crea un conjunto de opciones una vez y aplícalo a todos los productos, a productos específicos, a colecciones o a etiquetas. Si un producto coincide con varios conjuntos activos, se suman en este orden.",
      create: "Crear conjunto", colName: "Conjunto", colApply: "Se aplica a", colFields: "Opciones", colStatus: "Estado", active: "Activo", draft: "Borrador",
      edit: "Editar", dup: "Duplicar", del: "Eliminar", delQ: "Eliminar", copySuffix: " (copia)", setsEmpty: "Aún no tienes conjuntos de opciones. Empieza con una plantilla o con un conjunto en blanco.",
      blank: "Conjunto en blanco", blankT: "Empieza desde cero", fromTpl: "Empieza con una plantilla o en blanco", tplN: "{n} opciones listas para editar", back: "Conjuntos", cancel: "Cancelar",
      setNamePh: "Nombre del conjunto", setNameT: "Solo tú ves este nombre.", newSet: "Nuevo conjunto", tabApply: "Aplicar a", statusL: "Estado",
      apAll: "Todos los productos", apAllT: "Todos los productos de tu tienda, también los nuevos.", apProducts: "Productos específicos", apProductsT: "Escoge los productos uno por uno.",
      apCollections: "Colecciones", apCollectionsT: "Los productos de estas colecciones, también los que añadas después.", apTags: "Etiquetas de producto", apTagsT: "Los productos con cualquiera de estas etiquetas.",
      pickProducts: "Escoger productos", pickColl: "Escoger colecciones", tagsL: "Etiquetas (separadas por coma)", tagsPh: "personalizado, custom",
      exclude: "Excluir productos", excludeT: "Estos productos no mostrarán este conjunto.", pickEx: "Escoger productos a excluir", nothing: "Aún no hay nada seleccionado.",
      sumAll: "Todos los productos", sumP: "{n} productos", sumP1: "1 producto", sumC: "{n} colecciones", sumC1: "1 colección", sumT: "Etiquetas: {x}", sumEx: " · {n} excluidos", sumEx1: " · 1 excluido", sumNone: "Sin asignar",
      needApply: "Escoge dónde se aplica este conjunto.", applying: "Aplicando a tus productos…", appliedAll: "Guardado · aparece en todos los productos", appliedN: "Guardado · aplicado a {n} productos",
      setLimit: "El plan Gratis incluye 1 conjunto activo. Mejora tu plan para conjuntos ilimitados.", setSync: "Sincronización", syncNow: "Sincronizar ahora", synced: "Sincronizado · {n} productos actualizados", never: "nunca",
      syncInfo: "Los conjuntos por colección o etiqueta se actualizan cada vez que abres SendArt, así los productos nuevos reciben sus opciones. Última sincronización: {d}.", mvUp: "Subir", mvDown: "Bajar",
      bPrice: "Recargo", bCond: "Condición", on: "Activa", storeSet: "Toda la tienda", groupName: "{t} y {n} más", saveSet: "Guardar",
      plan: "Plan:", seePlans: "Ver planes", none: "Sin plan", free: "Gratis", test: "Modo de prueba (tienda de desarrollo)", cShow: "Mostrar este campo", cAlways: "Siempre", cIf: "Solo si…", cNot: "Ocultar si…", cField: "Campo", cAny: "tiene respuesta", cChecked: "está marcado", cPick: "La respuesta es alguna de:", cNone: "Añade un campo arriba de este para usar condiciones.", cHint: "Las condiciones usan los campos que están arriba.", nMin: "Mínimo", nMax: "Máximo", nStep: "Intervalo",
      choose: "Escoge tu plan para empezar", chooseT: "SendArt necesita un plan antes de crear conjuntos de opciones. El plan Gratis no cuesta nada.", chooseBtn: "Escoger plan",
      start: "Empieza en 3 pasos", s1: "1. Crea un conjunto de opciones", s1t: "Empieza con una plantilla o en blanco, añade tus opciones y escoge a qué productos se aplica.",
      s2: "2. Activa el bloque en tu tema", s2t: "Añade el bloque «SendArt» en la página de producto.", s2b: "Abrir editor de tema",
      s3: "3. Haz un pedido de prueba", s3t: "Añade una personalización con un archivo y abre la orden: verás cada respuesta y archivo en el bloque «SendArt».",
      products: "Productos", search: "Buscar", searchPh: "Nombre del producto", loading: "Cargando…", pick: "Elige un producto para configurar su personalización.",
      noProducts: "No hay productos con ese nombre.", fields1: "campo", fieldsN: "campos", noFields: "Sin campos",
      title: "Título encima de los campos", titleOther: "Título en inglés (para clientes que compran en inglés)", titleDef: "Personaliza tu pedido", titlePh: "Customize your order",
      tpls: "Plantillas rápidas:", add: "Añadir campo", save: "Guardar", empty: "Sin campos adicionales. Activa la personalización libre arriba, usa una plantilla o añade un campo.",
      freeNote: "Plan Gratis: hasta {f} campos por producto y archivos de hasta {m} MB. ", upgrade: "Mejora tu plan", upgradeT: " para cobrar recargos y recibir archivos de 100 MB.",
      fname: "Nombre del campo", fnamePh: "Ej.: Tu diseño", type: "Tipo", req: "Obligatorio", help: "Ayuda para el cliente (opcional)",
      opts: "Opciones (separadas por coma)", maxc: "Máx. caracteres", ftypes: "Tipos permitidos", maxmb: "Máx. MB",
      pw: "Ancho de impresión (pulg.)", ph: "Alto de impresión (pulg.)", dpi: "DPI mínimo", dpiT: "Con el tamaño de impresión, SendArt avisa al cliente si su imagen se verá borrosa.",
      other: "Versión en inglés · English", oName: "Field name", oHelp: "Help text", oOpts: "Options (comma separated)", oPh: "Your design",
      otherT: "Si lo dejas vacío, el cliente en inglés verá el texto en español.", up: "Subir campo", down: "Bajar campo", remove: "Quitar",
      limit: "Tu plan permite {f} campos por conjunto.", needOpts: "Añade opciones a los desplegables.", saved: "Guardado", saveErr: "No se pudo guardar: ", loadErr: "No se pudo cargar: ",
      support: "Soporte", privacy: "Privacidad", yes: "Sí",
      frTitle: "Personalización libre", frOn: "Deja que el cliente añada cualquier personalización", frT: "El cliente añade todas las personalizaciones que necesite: dónde va, su texto, cualquier archivo (logos, fotos, diseños o referencias en cualquier formato) y notas. Sin configurar nada y sin mockups: todo te llega en la orden.",
      frPlaces: "Ubicaciones para escoger (separadas por coma, opcional)", frPlacesPh: "Frente, Espalda, Manga", frPlacesT: "Déjalo vacío para no preguntar «¿Dónde va?».",
      frText: "Texto", frFiles: "Archivos", frNotes: "Notas en cada personalización", frBrief: "Caja «Describe tu pedido»", frLinks: "Enlaces de referencia", frCustom: "Permitir «Otro lugar»", frReq: "Obligatorio antes de añadir al carrito",
      frMax: "Máx. personalizaciones", frMaxF: "Máx. archivos por personalización", frHelp: "Mensaje para el cliente (opcional)", frHelpPh: "Ej.: Envíanos tu logo y dinos dónde lo quieres.",
      frTypes: "Archivos aceptados", frAll: "Cualquier formato", frOther: "Ubicaciones y mensaje en el otro idioma", frNeed: "Activa texto o archivos en la personalización libre.",
      exTitle: "Campos adicionales (opcional)", exT: "Pide cualquier otra cosa con tus propios campos: tallas, fechas, desplegables… Pueden aparecer u ocultarse según otra respuesta.",
      qTitle: "Aviso de calidad de impresión (opcional)", freeMode: "Personalización libre", noSetup: "Sin configurar",
      freeNote2: "Plan Gratis: conjuntos y campos ilimitados, hasta 3 personalizaciones libres por artículo y archivos de hasta {m} MB. ",
      navHome: "Inicio", navProducts: "Productos", navSettings: "Ajustes", s1b: "Crear conjunto", whatTitle: "Lo que puedes hacer",
      f1: "Cualquier tipo de opción", f1t: "Botones, muestras de color e imagen, desplegables, selección múltiple, texto, fechas y subida de archivos.",
      f2: "Cobrar extras", f2t: "Ponle precio a cualquier opción o por letra. Se suma en el carrito y el pago en cualquier plan de Shopify.",
      f3: "Pasos y secciones", f3t: "Agrupa las opciones en pasos numerados que se abren uno a uno: los formularios largos se sienten cortos.",
      f4: "Aplícalo donde quieras", f4t: "Un conjunto para todos los productos, productos específicos, colecciones o etiquetas. Varios conjuntos se pueden sumar en el mismo producto.",
      setPlan: "Tu plan", setPrice: "Recargos de precio", setTheme: "Bloque del tema", setThemeT: "SendArt aparece en la página del producto con el bloque de app «SendArt». Añádelo una vez en el editor del tema.",
      setHelp: "Ayuda", setHelpT: "Escríbenos a info@neroillusion.com — respondemos en español o inglés.", ctRetry: "Intentar otra vez",
      ctOk: "Activo: los recargos se suman al precio en el carrito y el pago.", tabFields: "Opciones", tabFree: "Personalización libre", tabGeneral: "General",
      unnamed: "Sin nombre", secHint: "Los campos debajo de esta sección se agrupan en un paso que se abre y se cierra.", optsN: "opciones", saveHint: "Los cambios se guardan al tocar Guardar.",
      oLabel: "Opción", oPrice: "Recargo $", oColor: "Color", oImage: "URL de la imagen", oUpload: "Subir", oUploading: "Subiendo…", oAdd: "Añadir opción", oOther: "En inglés",
      fPrice: "Recargo si lo llenan ($)", fPriceChar: "Recargo por letra ($)", minSel: "Mín. opciones", maxSel: "Máx. opciones", maxFiles: "Máx. archivos", frPrice: "Recargo por personalización ($)",
      store: "Toda la tienda", storeT: "Formulario para los productos sin configuración propia", storeH: "Toda la tienda · productos sin configuración propia",
      hide: "Ocultar SendArt en este producto", copy: "Copiar a otros productos", copied: "Copiado a {n} productos", ctOn: "Los recargos se cobran en el carrito y el pago", ctOff: "No se pudo activar el cobro de recargos: ",
      needLabels: "Cada opción necesita un nombre.", upErr: "No se pudo subir la imagen: ", priceT: "Los recargos se suman al precio del producto en el carrito y el pago. Los cupones de descuento siguen funcionando.",
      types: { text: "Texto", textarea: "Texto largo", number: "Número", email: "Email", phone: "Teléfono", date: "Fecha", color: "Selector de color", select: "Desplegable", radio: "Opción única (lista)", buttons: "Botones", swatch: "Muestras de color", imgswatch: "Muestras con imagen", multi: "Selección múltiple", checkbox: "Casilla", file: "Subir archivo", heading: "Título", paragraph: "Párrafo", section: "Sección (paso)" }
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
  var LIMITS = { none: { fields: 0, mb: 25, sets: 0, extras: false }, free: { fields: 999, mb: 25, sets: 999, extras: false }, pro: { fields: 999, mb: 100, sets: 999, extras: true }, business: { fields: 999, mb: 100, sets: 999, extras: true } };
  var PLAN_LABEL = { none: t.none, free: t.free, pro: "Pro", business: "Business" };
  var TYPES = ["text", "textarea", "number", "email", "phone", "date", "color", "select", "radio", "buttons", "swatch", "imgswatch", "multi", "checkbox", "file", "section", "heading", "paragraph"];
  var CHO = { select: 1, radio: 1, buttons: 1, swatch: 1, imgswatch: 1, multi: 1 }, STAT = { heading: 1, paragraph: 1, section: 1 };
  var FILE_TYPES = ["png", "jpg", "jpeg", "webp", "heic", "pdf", "svg", "ai", "eps", "psd", "tiff", "cdr", "dxf", "dst", "pes", "zip", "rar", "docx", "txt"];
  function defFree() { return { on: true, places: [], text: true, files: true, notes: true, brief: true, links: true, custom: true, required: true, max: 10, maxFiles: 5, accept: [] }; }

  // Templates: label in the admin's language + translation for the other language
  function tf(o, en, es) { var a = L === "es" ? es : en, b = L === "es" ? en : es; var f = Object.assign({}, o, a); f.i18n = {}; f.i18n[OTHER] = b; return f; }
  var TEMPLATES = {
    files: { en: "Receive files", es: "Recibir archivos", f: [
      tf({ id: "fl1", type: "file", required: true, accept: ["png", "jpg", "pdf", "ai", "svg", "zip"] }, { label: "Your file", help: "Upload the file we should use for your order." }, { label: "Tu archivo", help: "Sube el archivo que usaremos para tu pedido." }),
      tf({ id: "fl2", type: "textarea", maxLength: 500 }, { label: "Instructions" }, { label: "Instrucciones" })] },
    text: { en: "Text or logo", es: "Texto o logo", f: [
      tf({ id: "tx1", type: "buttons", required: true, prices: [0, 5, 8] }, { label: "What do you want to add?", options: ["Text", "Logo", "Text and logo"] }, { label: "¿Qué quieres añadir?", options: ["Texto", "Logo", "Texto y logo"] }),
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
    shirts: { en: "Apparel (steps)", es: "Ropa (por pasos)", f: [
      tf({ id: "sx1", type: "section" }, { label: "Your design", help: "Logo, photo or artwork" }, { label: "Tu diseño", help: "Logo, foto o arte" }),
      tf({ id: "sh1", type: "file", required: true, accept: ["png", "jpg", "pdf", "svg", "ai", "eps", "psd"] }, { label: "Your design", help: "Any file: logo, photo or design." }, { label: "Tu diseño", help: "Cualquier archivo: logo, foto o diseño." }),
      tf({ id: "sx2", type: "section" }, { label: "Placement and color" }, { label: "Ubicación y color" }),
      tf({ id: "sh2", type: "buttons", required: true, prices: [0, 0, 6] }, { label: "Placement", options: ["Front", "Back", "Front and back"] }, { label: "Ubicación", options: ["Frente", "Espalda", "Frente y espalda"] }),
      tf({ id: "sh5", type: "swatch", required: true, colors: ["#111111", "#ffffff", "#c8102e", "#d4af37"], prices: [0, 0, 0, 3] }, { label: "Print color", options: ["Black", "White", "Red", "Gold"] }, { label: "Color de impresión", options: ["Negro", "Blanco", "Rojo", "Dorado"] }),
      tf({ id: "sx3", type: "section" }, { label: "Extras" }, { label: "Extras" }),
      tf({ id: "sh3", type: "checkbox", checkedValue: t.yes, price: 4 }, { label: "Add a name on the back" }, { label: "Añadir nombre en la espalda" }),
      tf({ id: "sh4", type: "text", required: true, maxLength: 20, showIf: { id: "sh3" } }, { label: "Name" }, { label: "Nombre" })] },
    engrave: { en: "Engraving", es: "Grabado", f: [
      tf({ id: "en1", type: "text", required: true, maxLength: 25, priceChar: 0.5 }, { label: "Text to engrave" }, { label: "Texto a grabar" }),
      tf({ id: "en2", type: "buttons", required: true, prices: [0, 0, 2] }, { label: "Font", options: ["Classic", "Modern", "Script"] }, { label: "Fuente", options: ["Clásica", "Moderna", "Script"] }),
      tf({ id: "en3", type: "multi", prices: [5, 8], maxSel: 2 }, { label: "Extras", options: ["Gift box", "Rush order"] }, { label: "Extras", options: ["Caja de regalo", "Pedido urgente"] })] }
  };

  var S = { plan: "none", shop: "", installId: null, set: null, draft: null, fields: [], title: "", titleOther: "" };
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
  document.querySelectorAll("[data-ia]").forEach(function (n) { n.setAttribute("aria-label", t[n.dataset.ia]); });
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    var on = b.dataset.lang === L; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    b.onclick = function () { if (on) return; try { localStorage.setItem("sendart-lang", b.dataset.lang); } catch (e) {} location.reload(); };
  });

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
    await Promise.all([syncPlan(), ensureDefinition(), ensureCartTransform()]);
    if (S.plan === "none") {
      $("nopl").hidden = false; $("nopl-btn").href = plansUrl;
      $("main").hidden = true; $("topnav").hidden = true;
      try { if (!sessionStorage.getItem("sa-plans")) { sessionStorage.setItem("sa-plans", "1"); window.open(plansUrl, "_top"); } } catch (e) {}
      return;
    }
    await loadSets();
    renderList();
    // Merchants who already have sets land on Option sets; new ones on Home (the 3 steps)
    go(SETS.sets.length ? "sets" : "home");
    if (SETS.sets.length && SETS.plan !== S.plan) { try { await compile(); } catch (e) { console.warn("SendArt plan sync", e); } } else autoSync();
  }

  async function syncPlan() {
    await gql("mutation($m:[MetafieldsSetInput!]!){ metafieldsSet(metafields:$m){ userErrors{ message } } }",
      { m: [{ ownerId: S.installId, namespace: "sendart", key: "plan", type: "single_line_text_field", value: S.plan }] });
  }
  // Price extras: one cart transform per shop, running the "sendart-pricing" function (works on every plan)
  async function ensureCartTransform() {
    try {
      var d = await gql("{ cartTransforms(first:10){ nodes{ id functionId } } }");
      if (d.cartTransforms.nodes.length) { S.ctId = d.cartTransforms.nodes[0].id; return; }
      var r = await gql('mutation { cartTransformCreate(functionHandle:"sendart-pricing", blockOnFailure:false){ cartTransform{ id } userErrors{ message } } }');
      if (r.cartTransformCreate.userErrors.length) throw new Error(r.cartTransformCreate.userErrors[0].message);
      S.ctId = r.cartTransformCreate.cartTransform.id;
    } catch (e) { console.warn("SendArt cart transform", e); S.ctErr = e.message; }
  }
  async function ensureDefinition() {
    try {
      await gql('mutation { metafieldDefinitionCreate(definition:{ name:"SendArt · fields", namespace:"sendart", key:"fields", type:"json", ownerType:PRODUCT, description:"SendArt custom fields", access:{ storefront: PUBLIC_READ } }){ userErrors{ code message } } }');
    } catch (e) { /* already exists */ }
  }

  // Line icons (no emoji)
  var IC = {
    plus: '<path d="M12 5v14M5 12h14"/>', back: '<path d="M15 18l-6-6 6-6"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', down: '<path d="M12 5v14M18 13l-6 6-6-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>', copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    check: '<path d="M5 12l5 5L20 7"/>', file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'
  };
  function ic(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + "</svg>"; }

  // ---------- Option sets (like Globo): stored in shop metafield sendart.sets, compiled to product metafields ----------
  // SETS = { v:1, sets:[{ id, name, status:"active"|"draft", apply:{ mode:"all"|"products"|"collections"|"tags", products:[{id,title}], collections:[{id,title}], tags:[], exclude:[{id,title}] }, cfg:{v3 form} }], owned:[productIds], synced }
  var SETS = null;
  var MF = "mutation($m:[MetafieldsSetInput!]!){ metafieldsSet(metafields:$m){ userErrors{ message } } }";
  var MD = "mutation($m:[MetafieldIdentifierInput!]!){ metafieldsDelete(metafields:$m){ userErrors{ message } } }";
  function sid() { return "s" + Math.random().toString(36).slice(2, 8); }
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  // Names SendArt gave automatically follow the panel language
  function setName(s) { var n = s.name || ""; if (n === I.en.storeSet || n === I.es.storeSet) return t.storeSet; return n || t.newSet; }
  function fieldCount(cfg) { return ((cfg && cfg.fields) || []).filter(function (f) { return !STAT[f.type]; }).length + (cfg && cfg.free ? 1 : 0); }
  function applySummary(a) {
    if (!a || !a.mode) return t.sumNone;
    var ex = (a.exclude || []).length && a.mode !== "products" ? (a.exclude.length === 1 ? t.sumEx1 : fmt(t.sumEx, { n: a.exclude.length })) : "";
    if (a.mode === "all") return t.sumAll + ex;
    if (a.mode === "products") { var n = (a.products || []).length; return !n ? t.sumNone : n === 1 ? a.products[0].title : fmt(t.sumP, { n: n }); }
    if (a.mode === "collections") { var c = (a.collections || []).length; return !c ? t.sumNone : (c === 1 ? a.collections[0].title : fmt(t.sumC, { n: c })) + ex; }
    if (a.mode === "tags") return (a.tags || []).length ? fmt(t.sumT, { x: a.tags.join(", ") }) + ex : t.sumNone;
    return t.sumNone;
  }
  function validApply(a) { return a && (a.mode === "all" || (a.mode === "products" && (a.products || []).length) || (a.mode === "collections" && (a.collections || []).length) || (a.mode === "tags" && (a.tags || []).length)); }

  async function loadSets() {
    var d = await gql('{ shop { id sets: metafield(namespace:"sendart", key:"sets"){ value } def: metafield(namespace:"sendart", key:"default"){ value } } }');
    S.shopId = d.shop.id;
    if (d.shop.sets) { try { SETS = JSON.parse(d.shop.sets.value); } catch (e) { SETS = null; } }
    if (!SETS || !Array.isArray(SETS.sets)) { SETS = await migrate(d.shop.def); await storeSets(); }
  }
  async function storeSets() { await setMeta([{ ownerId: S.shopId, namespace: "sendart", key: "sets", type: "json", value: JSON.stringify(SETS) }]); }

  // First open after the update: turn the old per-product forms and "Whole store" into option sets (same results in the store)
  async function migrate(defMf) {
    var out = { v: 1, sets: [], owned: [], synced: null }, def = null;
    try { def = defMf ? JSON.parse(defMf.value) : null; } catch (e) {}
    if (def) out.sets.push({ id: sid(), name: t.storeSet, status: "active", apply: { mode: "all", exclude: [] }, cfg: def });
    var groups = {}, order = [], after = null, offs = [];
    for (var page = 0; page < 20; page++) {
      var r = await gql('query($a:String){ products(first:250, after:$a){ nodes{ id title metafield(namespace:"sendart", key:"fields"){ value } } pageInfo{ hasNextPage endCursor } } }', { a: after });
      r.products.nodes.forEach(function (p) {
        if (!p.metafield) return; out.owned.push(p.id);
        var v = p.metafield.value, c; try { c = JSON.parse(v); } catch (e) { return; }
        if (c.off) { offs.push({ id: p.id, title: p.title }); return; }
        if (!groups[v]) { groups[v] = { cfg: c, products: [] }; order.push(v); }
        groups[v].products.push({ id: p.id, title: p.title });
      });
      if (!r.products.pageInfo.hasNextPage) break; after = r.products.pageInfo.endCursor;
    }
    order.forEach(function (v) { var g = groups[v], n = g.products.length;
      out.sets.push({ id: sid(), name: n === 1 ? g.products[0].title : fmt(t.groupName, { t: g.products[0].title, n: n - 1 }), status: "active", apply: { mode: "products", products: g.products }, cfg: g.cfg }); });
    if (def) out.sets[0].apply.exclude = offs;
    return out;
  }

  // Product ids a set reaches (not used for "all")
  async function resolve(a) {
    var ids = {}, add = function (id) { ids[id] = 1; };
    if (a.mode === "products") (a.products || []).forEach(function (p) { add(p.id); });
    if (a.mode === "collections") {
      for (var i = 0; i < (a.collections || []).length; i++) {
        var after = null;
        for (var pg = 0; pg < 20; pg++) {
          var r = await gql("query($id:ID!,$a:String){ collection(id:$id){ products(first:250, after:$a){ nodes{ id } pageInfo{ hasNextPage endCursor } } } }", { id: a.collections[i].id, a: after });
          if (!r.collection) break; r.collection.products.nodes.forEach(function (p) { add(p.id); });
          if (!r.collection.products.pageInfo.hasNextPage) break; after = r.collection.products.pageInfo.endCursor;
        }
      }
    }
    if (a.mode === "tags" && (a.tags || []).length) {
      var q = a.tags.map(function (x) { return "tag:'" + x.replace(/'/g, "\\'") + "'"; }).join(" OR "), aft = null;
      for (var pg2 = 0; pg2 < 20; pg2++) {
        var r2 = await gql("query($q:String,$a:String){ products(first:250, query:$q, after:$a){ nodes{ id } pageInfo{ hasNextPage endCursor } } }", { q: q, a: aft });
        r2.products.nodes.forEach(function (p) { add(p.id); });
        if (!r2.products.pageInfo.hasNextPage) break; aft = r2.products.pageInfo.endCursor;
      }
    }
    if (a.mode !== "products") (a.exclude || []).forEach(function (p) { delete ids[p.id]; });
    return Object.keys(ids);
  }
  // Several sets on one product stack in list order; field ids stay stable so carts keep their prices
  function merge(list) {
    var out = { v: 3, fields: [] }, used = {};
    list.forEach(function (s) {
      var c = s.cfg || {}, ren = {};
      if (!out.title && c.title) { out.title = c.title; if (c.i18n) out.i18n = clone(c.i18n); }
      (c.fields || []).forEach(function (f) { var id = used[f.id] ? s.id + "_" + f.id : f.id; if (id !== f.id) ren[f.id] = id; used[id] = 1; });
      (c.fields || []).forEach(function (f) { var g = clone(f); if (ren[g.id]) g.id = ren[g.id]; if (g.showIf && ren[g.showIf.id]) g.showIf.id = ren[g.showIf.id]; out.fields.push(g); });
      if (!out.free && c.free) out.free = clone(c.free);
    });
    if (!LIMITS[S.plan].extras) noExtras(out);
    return out;
  }
  // Free plan: options are kept in the set but no extra is charged (Pro and Business only)
  function noExtras(c) {
    (c.fields || []).forEach(function (f) { delete f.prices; delete f.price; delete f.priceChar; });
    if (c.free) delete c.free.price;
    return c;
  }
  // Writes what the store reads: product metafields (sendart.fields) and the store-wide form (sendart.default)
  async function compile() {
    var active = SETS.sets.filter(function (s) { return s.status !== "draft" && validApply(s.apply); });
    var alls = active.filter(function (s) { return s.apply.mode === "all"; }), hit = {};
    for (var i = 0; i < active.length; i++) {
      var s = active[i];
      if (s.apply.mode === "all") { (s.apply.exclude || []).forEach(function (p) { hit[p.id] = hit[p.id] || {}; }); continue; }
      (await resolve(s.apply)).forEach(function (id) { (hit[id] = hit[id] || {})[s.id] = 1; });
    }
    var writes = [], owned = Object.keys(hit), shown = 0;
    owned.forEach(function (pid) {
      var list = active.filter(function (s) { return s.apply.mode === "all" ? !(s.apply.exclude || []).some(function (p) { return p.id === pid; }) : hit[pid][s.id]; });
      if (list.length) shown++;
      writes.push({ ownerId: pid, namespace: "sendart", key: "fields", type: "json", value: JSON.stringify(list.length ? merge(list) : { off: true }) });
    });
    var stale = (SETS.owned || []).filter(function (id) { return owned.indexOf(id) < 0; }).map(function (id) { return { ownerId: id, namespace: "sendart", key: "fields" }; });
    if (alls.length) {
      var dv = JSON.stringify(merge(alls));
      writes.push({ ownerId: S.shopId, namespace: "sendart", key: "default", type: "json", value: dv });
      if (S.ctId) writes.push({ ownerId: S.ctId, namespace: "sendart", key: "default", type: "json", value: dv });
    } else {
      stale.push({ ownerId: S.shopId, namespace: "sendart", key: "default" }); if (S.ctId) stale.push({ ownerId: S.ctId, namespace: "sendart", key: "default" });
    }
    await setMeta(writes);
    for (var k = 0; k < stale.length; k += 25) await gql(MD, { m: stale.slice(k, k + 25) });
    SETS.owned = owned; SETS.synced = new Date().toISOString(); SETS.plan = S.plan;
    await storeSets();
    return { all: !!alls.length, n: shown };
  }
  async function autoSync() {
    if (!SETS.sets.some(function (s) { return s.status !== "draft" && (s.apply.mode === "collections" || s.apply.mode === "tags"); })) return;
    try { await compile(); } catch (e) { console.warn("SendArt sync", e); }
  }

  // ---------- Sets list ----------
  function renderList() {
    var box = $("setsList"), lim = LIMITS[S.plan];
    $("editor").hidden = true; box.hidden = false;
    $("s1").classList.toggle("done", SETS.sets.length > 0);
    var h = '<section class="card"><div class="head"><div><h2>' + esc(t.navSets) + '</h2><p class="muted">' + esc(t.setsT) + "</p></div>" +
      '<button type="button" class="primary" id="newSet">' + ic("plus") + esc(t.create) + "</button></div>";
    if (!SETS.sets.length) {
      h += '<div class="empty">' + esc(t.setsEmpty) + "</div>" + tplPicker();
    } else {
      h += '<div class="tblwrap"><table class="tbl"><thead><tr><th class="pri">#</th><th>' + esc(t.colName) + '</th><th class="hide-m">' + esc(t.colApply) + '</th><th class="hide-m">' + esc(t.colFields) + "</th><th>" + esc(t.colStatus) + "</th><th></th></tr></thead><tbody>";
      SETS.sets.forEach(function (s, i) {
        var on = s.status !== "draft";
        h += '<tr class="row" data-i="' + i + '"><td class="pri">' + (i + 1) + '</td><td><div class="nmc"><button type="button" data-a="edit">' + esc(setName(s)) + "</button>" +
          '<span class="muted" style="font-size:12px">' + esc(applySummary(s.apply)) + "</span></div></td>" +
          '<td class="hide-m">' + esc(applySummary(s.apply)) + '</td><td class="hide-m">' + fieldCount(s.cfg) + "</td>" +
          '<td><button type="button" class="st ' + (on ? "on" : "off") + '" data-a="status">' + esc(on ? t.active : t.draft) + "</button></td>" +
          '<td><div class="act">' +
          '<button type="button" class="ibtn hide-m" data-a="up" title="' + esc(t.mvUp) + '" aria-label="' + esc(t.mvUp) + '"' + (i ? "" : " disabled") + ">" + ic("up") + "</button>" +
          '<button type="button" class="ibtn hide-m" data-a="down" title="' + esc(t.mvDown) + '" aria-label="' + esc(t.mvDown) + '"' + (i < SETS.sets.length - 1 ? "" : " disabled") + ">" + ic("down") + "</button>" +
          '<button type="button" class="ibtn" data-a="edit" title="' + esc(t.edit) + '" aria-label="' + esc(t.edit) + '">' + ic("edit") + "</button>" +
          '<button type="button" class="ibtn hide-m" data-a="dup" title="' + esc(t.dup) + '" aria-label="' + esc(t.dup) + '">' + ic("copy") + "</button>" +
          '<button type="button" class="ibtn danger" data-a="del" title="' + esc(t.del) + '" aria-label="' + esc(t.del) + '">' + ic("trash") + "</button></div></td></tr>";
      });
      h += "</tbody></table></div>";
      // the first column repeats the summary on small screens only
      h = h.replace(/<span class="muted" style="font-size:12px">/g, '<span class="muted show-m" style="font-size:12px">');
    }
    if (S.plan === "free") h += '<p class="muted">' + esc(t.extrasPaid) + ' <a href="' + esc($("plansBtn").href) + '" target="_top">' + esc(t.upgrade) + "</a></p>";
    box.innerHTML = h + "</section>";
    $("newSet").onclick = function () { if (!SETS.sets.length) { box.querySelector(".tpl-grid").scrollIntoView({ behavior: "smooth" }); return; } showPicker(); };
    wirePicker(box);
    box.querySelectorAll("tr[data-i]").forEach(function (r) {
      var i = +r.dataset.i, s = SETS.sets[i];
      r.querySelectorAll("[data-a]").forEach(function (b) { b.onclick = async function () {
        var a = b.dataset.a;
        if (a === "edit") return openSet(s);
        if (a === "del" && !b.classList.contains("danger-sure")) { b.classList.add("danger-sure"); b.innerHTML = esc(t.delQ); b.style.width = "auto"; b.style.padding = "0 10px"; setTimeout(function () { if (b.isConnected) renderList(); }, 4000); return; }
        if (a === "status" && s.status === "draft" && activeCount() >= lim.sets) { toast(t.setLimit); return; }
        if (a === "status") s.status = s.status === "draft" ? "active" : "draft";
        if (a === "up" || a === "down") { var j = i + (a === "up" ? -1 : 1); SETS.sets[i] = SETS.sets[j]; SETS.sets[j] = s; }
        if (a === "dup") { var c = clone(s); c.id = sid(); c.name = (s.name || "") + t.copySuffix; c.status = "draft"; SETS.sets.splice(i + 1, 0, c); }
        if (a === "del") SETS.sets.splice(i, 1);
        box.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        try { a === "dup" ? await storeSets() : await compile(); toast(t.saved); } catch (e) { toast(t.saveErr + e.message); }
        renderList();
      }; });
    });
  }
  function activeCount(except) { return SETS.sets.filter(function (s) { return s.status !== "draft" && s !== except; }).length; }
  function tplPicker() {
    return '<div class="subcard" id="picker"><b>' + esc(t.fromTpl) + '</b><div class="tpl-grid"><button type="button" class="tpl blank" data-new="">' + esc(t.blank) + "<span>" + esc(t.blankT) + "</span></button>" +
      Object.keys(TEMPLATES).map(function (k) { var n = TEMPLATES[k].f.filter(function (f) { return !STAT[f.type]; }).length;
        return '<button type="button" class="tpl" data-new="' + k + '">' + esc(TEMPLATES[k][L]) + "<span>" + esc(fmt(t.tplN, { n: n })) + "</span></button>"; }).join("") + "</div></div>";
  }
  function showPicker() {
    var box = $("setsList"), old = box.querySelector("#picker"); if (old) { old.remove(); return; }
    box.querySelector(".head").insertAdjacentHTML("afterend", tplPicker()); wirePicker(box);
  }
  function wirePicker(box) {
    box.querySelectorAll("[data-new]").forEach(function (b) { b.onclick = function () {
      var k = b.dataset.new, fields = k ? tplFields(k) : [];
      var s = { id: sid(), name: k ? TEMPLATES[k][L] : "", status: activeCount() < LIMITS[S.plan].sets ? "active" : "draft", apply: { mode: SETS.sets.length ? "products" : "all", products: [], collections: [], tags: [], exclude: [] }, cfg: { v: 3, title: t.titleDef, fields: fields, free: k ? undefined : defFreeCfg() }, isNew: true };
      openSet(s);
    }; });
  }
  function defFreeCfg() { var F = defFree(); delete F.on; return F; }
  function tplFields(k) {
    var fs = clone(TEMPLATES[k].f), map = {};
    fs.forEach(function (f) { var n = rid(); map[f.id] = n; f.id = n; });
    fs.forEach(function (f) { if (f.showIf) f.showIf.id = map[f.showIf.id]; });
    return fs;
  }

  // ---------- Set editor ----------
  function openSet(s) {
    S.set = s; S.draft = clone(s); S.openId = null; if (s.name) S.draft.name = setName(s);
    var cfg = S.draft.cfg || {};
    S.draft.apply = Object.assign({ mode: "all", products: [], collections: [], tags: [], exclude: [] }, S.draft.apply || {});
    S.fields = ids(clone(cfg.fields || [])); S.title = cfg.title || t.titleDef;
    S.free = cfg.free ? Object.assign(defFree(), clone(cfg.free), { on: true }) : Object.assign(defFree(), { on: false });
    S.extraI18n = clone(cfg.i18n || {});
    var has = function (k) { return (cfg.i18n && cfg.i18n[k]) || (cfg.free && cfg.free.i18n && cfg.free.i18n[k]) || (cfg.fields || []).some(function (f) { return f.i18n && f.i18n[k]; }); };
    OTHER = has("en") ? "en" : has("es") ? "es" : DEF_OTHER;
    S.titleOther = (S.extraI18n[OTHER] && S.extraI18n[OTHER].title) || "";
    $("setsList").hidden = true; $("editor").hidden = false;
    renderEditor(); window.scrollTo(0, 0);
  }

  // Field types grouped so merchants find them fast (like Globo's element list)
  var GROUPS = [["gText", ["text", "textarea", "number", "email", "phone", "date", "color"]], ["gChoice", ["buttons", "select", "radio", "swatch", "imgswatch", "multi", "checkbox"]], ["gFile", ["file"]], ["gLayout", ["section", "heading", "paragraph"]]];

  function renderEditor() {
    var lim = LIMITS[S.plan], host = $("editor"), D = S.draft, on = D.status !== "draft";
    var nf = S.fields.filter(function (f) { return !STAT[f.type]; }).length;
    var h = '<div class="etop"><button type="button" class="back ibtn" id="back" title="' + esc(t.back) + '" aria-label="' + esc(t.back) + '">' + ic("back") + "</button>" +
        '<input id="sname" value="' + esc(D.name) + '" placeholder="' + esc(t.setNamePh) + '" aria-label="' + esc(t.setNamePh) + '" title="' + esc(t.setNameT) + '"></div>' +
      '<div class="layout"><div class="maincol">' +
        // 1. Options
        '<section class="card"><div class="chead"><div><h2>' + esc(t.tabFields) + ' <span class="badge">' + nf + '</span></h2></div>' +
          '<select id="tplSel" aria-label="' + esc(t.tplLoad) + '"><option value="">' + esc(t.tplLoad) + "</option>" + Object.keys(TEMPLATES).map(function (k) { return '<option value="' + k + '">' + esc(TEMPLATES[k][L]) + "</option>"; }).join("") + "</select></div>" +
          '<p class="muted">' + esc(t.exT) + "</p>" + (lim.extras ? "" : '<p class="muted" style="color:var(--vd);background:#F3F1FF;border-radius:10px;padding:10px 12px">' + esc(t.extrasPaid) + ' <a href="' + esc($("plansBtn").href) + '" target="_top">' + esc(t.upgrade) + "</a></p>") +
          '<div id="flist" style="display:flex;flex-direction:column;gap:8px"></div>' +
          '<div class="addrow"><button type="button" class="primary" id="add">' + ic("plus") + esc(t.add) + "</button></div>" +
          '<div class="types" id="types" hidden>' + GROUPS.map(function (g) { return "<div><h3>" + esc(t[g[0]]) + '</h3><div class="tg">' + g[1].map(function (k) { return '<button type="button" data-addt="' + k + '">' + esc(t.types[k]) + "</button>"; }).join("") + "</div></div>"; }).join("") + "</div>" +
          '<p class="muted">' + esc(t.priceT) + "</p></section>" +
        // 2. Free customization
        '<section class="card"><div class="chead"><h2>' + esc(t.frTitle) + '</h2><label class="switch" title="' + esc(t.frOn) + '"><input type="checkbox" id="frOn" aria-label="' + esc(t.frOn) + '"' + (S.free.on ? " checked" : "") + "><span></span></label></div>" +
          '<div id="fbox"></div></section>' +
      '</div><div class="sidecol">' +
        // Status
        '<section class="card"><h2>' + esc(t.statusL) + '</h2><div class="seg" role="group" aria-label="' + esc(t.statusL) + '"><button type="button" data-st="active"' + (on ? ' class="on"' : "") + ">" + esc(t.active) + '</button><button type="button" data-st="draft"' + (on ? "" : ' class="on"') + ">" + esc(t.draft) + '</button></div><p class="muted" id="stHint">' + esc(on ? t.stOn : t.stOff) + "</p></section>" +
        // Apply to
        '<section class="card" id="apCard"><h2>' + esc(t.tabApply) + '</h2><div id="abox"></div></section>' +
        // Title
        '<section class="card"><h2>' + esc(t.tabGeneral) + "</h2>" +
          "<label>" + esc(t.title) + '<input id="ftitle" value="' + esc(S.title) + '"></label>' +
          "<label>" + esc(OL[OTHER].title[L]) + '<input id="ftitleO" value="' + esc(S.titleOther) + '" placeholder="' + esc(OL[OTHER].tph) + '"></label>' +
          (S.plan === "free" ? '<p class="muted">' + esc(fmt(t.freeNote2, { f: lim.fields, m: lim.mb })) + '<a href="' + esc($("plansBtn").href) + '" target="_top">' + esc(t.upgrade) + "</a>" + esc(t.upgradeT) + "</p>" : "") +
        "</section>" +
      "</div></div>" +
      '<div class="savebar"><span class="muted" id="asum">' + esc(applySummary(D.apply)) + '</span><span style="flex:1"></span><button type="button" id="cancel">' + esc(t.cancel) + "</button>" +
        '<button type="button" class="primary" id="save">' + esc(t.saveSet) + "</button></div>";
    host.innerHTML = h;
    $("sname").oninput = function (e) { D.name = e.target.value; };
    host.querySelectorAll("[data-st]").forEach(function (b) { b.onclick = function () {
      if (b.dataset.st === "active" && D.status === "draft" && activeCount(S.set) >= lim.sets) { toast(t.setLimit); return; }
      D.status = b.dataset.st; host.querySelectorAll("[data-st]").forEach(function (x) { x.classList.toggle("on", x === b); });
      $("stHint").textContent = D.status === "draft" ? t.stOff : t.stOn; }; });
    $("back").onclick = $("cancel").onclick = function () { S.set = null; renderList(); window.scrollTo(0, 0); };
    $("ftitle").oninput = function (e) { S.title = e.target.value; };
    $("ftitleO").oninput = function (e) { S.titleOther = e.target.value; };
    $("frOn").onchange = function (e) { S.free.on = e.target.checked; renderFree(); renderFields(); };
    $("tplSel").onchange = function (e) { var k = e.target.value; if (!k) return; S.fields = tplFields(k);
      // Keep the set's main language: if it was set up in the other language, swap the template texts
      if (OTHER !== DEF_OTHER) S.fields.forEach(function (f) { var tr = f.i18n[DEF_OTHER], mine = {}; ["label", "help", "options"].forEach(function (k) { if (f[k] != null) mine[k] = f[k]; if (tr[k] != null) f[k] = tr[k]; else delete f[k]; }); f.i18n = {}; f.i18n[OTHER] = mine; });
      S.openId = null; renderEditorKeep(); };
    $("add").onclick = function () { var p = $("types"); p.hidden = !p.hidden; if (!p.hidden) p.scrollIntoView({ behavior: "smooth", block: "nearest" }); };
    host.querySelectorAll("[data-addt]").forEach(function (b) { b.onclick = function () {
      var f = { id: rid(), type: b.dataset.addt, label: "", required: false }; if (CHO[f.type]) f.options = ["", ""];
      S.fields.push(f); S.openId = f.id; $("types").hidden = true; renderFields();
      var c = $("flist").lastElementChild; if (c) { c.scrollIntoView({ behavior: "smooth", block: "center" }); var i = c.querySelector('[data-k="label"]'); if (i) i.focus({ preventScroll: true }); }
    }; });
    $("save").onclick = save;
    renderFree();
    renderApply();
    renderFields();
  }

  // "Apply to": all products, specific products, collections or tags (+ exclusions)
  function renderApply() {
    var A = S.draft.apply, box = $("abox");
    var card = function (m, title, desc) { return '<label class="ap' + (A.mode === m ? " on" : "") + '"><input type="radio" name="apm" value="' + m + '"' + (A.mode === m ? " checked" : "") + "><span><b>" + esc(title) + "</b><span>" + esc(desc) + "</span></span></label>"; };
    var chips = function (list, key) { return (list || []).length ? '<div class="chips">' + list.map(function (x, j) { return '<span class="chip">' + esc(x.title) + '<button type="button" data-rmc="' + key + '" data-j="' + j + '" aria-label="' + esc(t.remove + " " + x.title) + '">' + ic("x") + "</button></span>"; }).join("") + "</div>" : '<p class="muted">' + esc(t.nothing) + "</p>"; };
    var h = '<div class="apgrid">' + card("all", t.apAll, t.apAllT) + card("products", t.apProducts, t.apProductsT) + card("collections", t.apCollections, t.apCollectionsT) + card("tags", t.apTags, t.apTagsT) + "</div>";
    if (A.mode === "products") h += '<div class="subcard">' + chips(A.products, "products") + '<div><button type="button" data-pick="product">' + ic("plus") + esc(t.pickProducts) + "</button></div></div>";
    if (A.mode === "collections") h += '<div class="subcard">' + chips(A.collections, "collections") + '<div><button type="button" data-pick="collection">' + ic("plus") + esc(t.pickColl) + "</button></div></div>";
    if (A.mode === "tags") h += '<div class="subcard"><label>' + esc(t.tagsL) + '<input id="atags" value="' + esc((A.tags || []).join(", ")) + '" placeholder="' + esc(t.tagsPh) + '"></label></div>';
    if (A.mode !== "products") h += '<div class="subcard"><b>' + esc(t.exclude) + '</b><p class="muted">' + esc(t.excludeT) + "</p>" + chips(A.exclude, "exclude") + '<div><button type="button" data-pick="exclude">' + ic("plus") + esc(t.pickEx) + "</button></div></div>";
    box.innerHTML = h;
    var sum = function () { $("asum").textContent = applySummary(A); };
    box.querySelectorAll('[name="apm"]').forEach(function (r) { r.onchange = function () { A.mode = r.value; renderApply(); sum(); }; });
    box.querySelectorAll("[data-rmc]").forEach(function (b) { b.onclick = function () { A[b.dataset.rmc].splice(+b.dataset.j, 1); renderApply(); sum(); }; });
    var tg = $("atags"); if (tg) tg.oninput = function () { A.tags = tg.value.split(",").map(function (x) { return x.trim(); }).filter(Boolean); sum(); };
    box.querySelectorAll("[data-pick]").forEach(function (b) { b.onclick = async function () {
      var k = b.dataset.pick, key = k === "product" ? "products" : k === "collection" ? "collections" : "exclude";
      try {
        var picked = await shopify.resourcePicker({ type: k === "collection" ? "collection" : "product", multiple: true, filter: { variants: false }, selectionIds: (A[key] || []).map(function (x) { return { id: x.id }; }) });
        if (!picked) return;
        A[key] = picked.map(function (p) { return { id: p.id, title: p.title }; });
        renderApply(); sum();
      } catch (e) { toast(t.saveErr + e.message); }
    }; });
  }

  // Free customization mode settings
  function renderFree() {
    var F = S.free, o = (F.i18n && F.i18n[OTHER]) || {};
    var ck = function (k, label) { return '<label class="chk"><input type="checkbox" data-fr="' + k + '"' + (F[k] !== false ? " checked" : "") + "> " + esc(label) + "</label>"; };
    var h = '<div class="free' + (F.on ? " on" : "") + '">' +
      '<p class="muted">' + esc(t.frT) + "</p>";
    if (F.on) {
      h += '<label>' + esc(t.frPlaces) + '<input data-frl="places" value="' + esc((F.places || []).join(", ")) + '" placeholder="' + esc(t.frPlacesPh) + '"><span class="muted">' + esc(t.frPlacesT) + "</span></label>" +
        '<div class="row">' + ck("text", t.frText) + ck("files", t.frFiles) + ck("notes", t.frNotes) + ck("custom", t.frCustom) + ck("brief", t.frBrief) + ck("links", t.frLinks) + ck("required", t.frReq) + "</div>" +
        '<div class="two-col"><label>' + esc(t.frMax) + '<input type="number" min="1" max="20" data-frn="max" value="' + esc(F.max || 10) + '"></label>' +
        "<label>" + esc(t.frMaxF) + '<input type="number" min="1" max="10" data-frn="maxFiles" value="' + esc(F.maxFiles || 5) + '"></label></div>' +
        '<label>' + esc(t.frPrice) + '<input type="number" min="0" step="0.01" data-frn="price" value="' + esc(F.price) + '" placeholder="0.00"></label>' +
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
    box.querySelectorAll("[data-fr]").forEach(function (c) { c.onchange = function () { F[c.dataset.fr] = c.checked; }; });
    box.querySelectorAll("[data-frl]").forEach(function (c) { c.oninput = function () { F.places = list(c.value); }; });
    box.querySelectorAll("[data-frn]").forEach(function (c) { c.oninput = function () { F[c.dataset.frn] = c.value === "" ? undefined : Number(c.value); }; });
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
    var prev = S.fields.slice(0, i).filter(function (p) { return p.type !== "file" && !STAT[p.type] && (p.label || "").trim(); });
    var c = f.showIf || {}, mode = !c.id ? "" : c.not ? "not" : "if";
    if (c.id && !prev.some(function (p) { return p.id === c.id; })) { mode = ""; }
    var h = '<div class="full cond"><label>' + esc(t.cShow) + ' <select data-cm><option value="">' + esc(t.cAlways) + '</option>' +
      (prev.length ? '<option value="if"' + (mode === "if" ? " selected" : "") + ">" + esc(t.cIf) + '</option><option value="not"' + (mode === "not" ? " selected" : "") + ">" + esc(t.cNot) + "</option>" : "") + "</select></label>";
    if (!prev.length) return h + '<p class="muted" style="margin:4px 0 0">' + esc(i ? t.cHint : t.cNone) + "</p></div>";
    if (mode) {
      var src = prev.filter(function (p) { return p.id === c.id; })[0];
      h += ' <label>' + esc(t.cField) + ' <select data-cf>' + prev.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === c.id ? " selected" : "") + ">" + esc(p.label) + "</option>"; }).join("") + "</select></label>";
      if (CHO[src.type]) {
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
      else { var i = S.fields.indexOf(f), first = S.fields.slice(0, i).filter(function (p) { return p.type !== "file" && !STAT[p.type] && (p.label || "").trim(); }).pop(); f.showIf = { id: (f.showIf && f.showIf.id) || first.id }; if (m.value === "not") f.showIf.not = true; }
      renderFields();
    };
    if (cf) cf.onchange = function () { f.showIf = { id: cf.value, not: f.showIf && f.showIf.not || undefined }; renderFields(); };
    d.querySelectorAll("[data-cv]").forEach(function (x) { x.onchange = function () {
      var v = Array.prototype.map.call(d.querySelectorAll("[data-cv]:checked"), function (y) { return y.dataset.cv; }).join("|");
      if (v) f.showIf.v = v; else delete f.showIf.v;
    }; });
  }

  // Options of a choice field: name, name in the other language, extra price, swatch color or image
  function optsHtml(f) {
    var o = (f.i18n && f.i18n[OTHER]) || {}, op = f.options = f.options || [];
    if (!op.length) op.push("");
    var h = '<div class="full opts"><div class="orow ohead"><span>' + esc(t.oLabel) + "</span><span>" + esc(OL[OTHER].head[L].split(" · ")[0]) + "</span><span>" + esc(t.oPrice) + "</span>" +
      (f.type === "swatch" ? "<span>" + esc(t.oColor) + "</span>" : f.type === "imgswatch" ? "<span>" + esc(t.oImage) + "</span>" : "<span></span>") + "<span></span></div>";
    op.forEach(function (v, j) {
      h += '<div class="orow" data-j="' + j + '"><input data-ol value="' + esc(v) + '" placeholder="' + esc(t.oLabel) + " " + (j + 1) + '">' +
        '<input data-oo value="' + esc((o.options || [])[j]) + '">' +
        '<input data-op type="number" min="0" step="0.01" placeholder="0.00" value="' + esc((f.prices || [])[j] || "") + '">' +
        (f.type === "swatch" ? '<input data-oc type="color" value="' + esc((f.colors || [])[j] || "#cccccc") + '">' :
          f.type === "imgswatch" ? '<span class="oimg">' + ((f.images || [])[j] ? '<img alt="" src="' + esc(f.images[j]) + '">' : "") + '<input data-oi value="' + esc((f.images || [])[j]) + '" placeholder="https://"><label class="btn up">' + esc(t.oUpload) + '<input data-of type="file" accept="image/*" hidden></label></span>' : "<span></span>") +
        '<span class="omv"><button type="button" class="ibtn" data-om="-1" aria-label="' + esc(t.up) + '">' + ic("up") + '</button><button type="button" class="ibtn" data-ox aria-label="' + esc(t.remove) + '">' + ic("x") + "</button></span></div>";
    });
    return h + '<button type="button" data-oa>' + ic("plus") + esc(t.oAdd) + "</button></div>";
  }
  function arr(f, k, n) { f[k] = f[k] || []; while (f[k].length < n) f[k].push(k === "options" ? "" : null); return f[k]; }
  function optsWire(d, f) {
    var other = function () { f.i18n = f.i18n || {}; f.i18n[OTHER] = f.i18n[OTHER] || {}; return arr(f.i18n[OTHER], "options", f.options.length); };
    d.querySelectorAll(".orow[data-j]").forEach(function (r) {
      var j = +r.dataset.j, q = function (s) { return r.querySelector(s); };
      q("[data-ol]").oninput = function (e) { f.options[j] = e.target.value; };
      q("[data-oo]").oninput = function (e) { other()[j] = e.target.value; };
      q("[data-op]").oninput = function (e) { arr(f, "prices", f.options.length)[j] = e.target.value === "" ? 0 : Number(e.target.value); };
      if (q("[data-oc]")) q("[data-oc]").oninput = function (e) { arr(f, "colors", f.options.length)[j] = e.target.value; };
      if (q("[data-oi]")) q("[data-oi]").oninput = function (e) { arr(f, "images", f.options.length)[j] = e.target.value.trim(); };
      if (q("[data-of]")) q("[data-of]").onchange = function (e) {
        var file = e.target.files[0]; if (!file) return;
        var lb = q("label.up"); lb.firstChild.textContent = t.oUploading;
        uploadImage(file).then(function (url) { arr(f, "images", f.options.length)[j] = url; renderFields(); })
          .catch(function (err) { toast(t.upErr + err.message); lb.firstChild.textContent = t.oUpload; });
      };
      var move = function (to) {
        ["options", "prices", "colors", "images"].forEach(function (k) { if (f[k]) { var a = arr(f, k, f.options.length), x = a[j]; a.splice(j, 1); if (to != null) a.splice(to, 0, x); } });
        if (f.i18n && f.i18n[OTHER] && f.i18n[OTHER].options) { var a = other(), x = a[j]; a.splice(j, 1); if (to != null) a.splice(to, 0, x); }
        renderFields();
      };
      q("[data-om]").onclick = function () { if (j > 0) move(j - 1); };
      q("[data-ox]").onclick = function () { move(null); };
    });
    var add = d.querySelector("[data-oa]"); if (add) add.onclick = function () { f.options.push(""); renderFields(); };
  }
  // Swatch images go to the store's Files (staged upload) and are referenced by their CDN URL
  async function uploadImage(file) {
    var r = await gql("mutation($i:[StagedUploadInput!]!){ stagedUploadsCreate(input:$i){ stagedTargets{ url resourceUrl parameters{ name value } } userErrors{ message } } }",
      { i: [{ resource: "IMAGE", filename: file.name, mimeType: file.type || "image/png", httpMethod: "POST" }] });
    var tg = r.stagedUploadsCreate.stagedTargets[0]; if (!tg) throw new Error((r.stagedUploadsCreate.userErrors[0] || {}).message || "upload");
    var fd = new FormData(); tg.parameters.forEach(function (p) { fd.append(p.name, p.value); }); fd.append("file", file);
    var up = await fetch(tg.url, { method: "POST", body: fd }); if (!up.ok) throw new Error("HTTP " + up.status);
    var c = await gql("mutation($f:[FileCreateInput!]!){ fileCreate(files:$f){ files{ id } userErrors{ message } } }", { f: [{ originalSource: tg.resourceUrl, contentType: "IMAGE" }] });
    if (c.fileCreate.userErrors.length) throw new Error(c.fileCreate.userErrors[0].message);
    var id = c.fileCreate.files[0].id;
    for (var k = 0; k < 20; k++) {
      await new Promise(function (ok) { setTimeout(ok, 1200); });
      var n = await gql("query($id:ID!){ node(id:$id){ ... on MediaImage { fileStatus image{ url(transform:{maxWidth:300}) } } } }", { id: id });
      if (n.node && n.node.image && n.node.image.url) return n.node.image.url;
      if (n.node && n.node.fileStatus === "FAILED") throw new Error("FAILED");
    }
    throw new Error("timeout");
  }

  function renderFields() {
    var box = $("flist"); box.innerHTML = "";
    if (!S.fields.length) { box.innerHTML = S.free.on ? "" : '<div class="empty">' + esc(t.empty) + "</div>"; return; }
    var sn = 0;
    S.fields.forEach(function (f, i) {
      // Card header: number, name, type, extras; the card opens to edit
      var card = document.createElement("div"), open = S.openId === f.id, isSec = f.type === "section";
      if (isSec) sn++;
      card.className = "fcard" + (open ? " open" : "") + (isSec ? " sec" : sn ? " in" : "");
      var pr = CHO[f.type] ? (f.prices || []).filter(function (x) { return +x; }).length : +f.price || +f.priceChar;
      card.innerHTML = '<button type="button" class="fhead" aria-expanded="' + open + '">' + (isSec ? '<span class="num">' + sn + "</span>" : '<span class="dot"></span>') + '<span class="nm' + ((f.label || "").trim() ? "" : " ph") + '">' + esc((f.label || "").trim() || t.unnamed) + "</span>" +
        '<span class="badge">' + esc(t.types[f.type] || f.type) + (CHO[f.type] ? " · " + (f.options || []).filter(Boolean).length + " " + esc(t.optsN) : "") + "</span>" +
        (pr ? '<span class="badge p">' + esc(t.bPrice) + "</span>" : "") + (f.required ? '<span class="badge r">' + esc(t.req) + "</span>" : "") + (f.showIf && f.showIf.id ? '<span class="badge">' + esc(t.bCond) + "</span>" : "") + '<span class="chev"></span></button>';
      card.querySelector(".fhead").onclick = function () { S.openId = open ? null : f.id; renderFields(); };
      box.appendChild(card);
      if (!open) return;
      var d = document.createElement("div"); d.className = "field";
      var typeOpts = TYPES.map(function (k) { return '<option value="' + k + '"' + (f.type === k ? " selected" : "") + ">" + esc(t.types[k]) + "</option>"; }).join("");
      var h = '<label class="two">' + esc(t.fname) + '<input data-k="label" value="' + esc(f.label) + '" placeholder="' + esc(t.fnamePh) + '"></label>' +
        "<label>" + esc(t.type) + '<select data-k="type">' + typeOpts + "</select></label>" +
        (STAT[f.type] ? "<span></span>" : '<label class="chk" style="align-self:end"><input type="checkbox" data-k="required"' + (f.required ? " checked" : "") + "> " + esc(t.req) + "</label>") +
        '<label class="full">' + esc(t.help) + '<input data-k="help" value="' + esc(f.help) + '"></label>';
      if (CHO[f.type]) h += optsHtml(f);
      else if (!STAT[f.type]) h += "<label>" + esc(t.fPrice) + '<input type="number" min="0" step="0.01" data-k="price" value="' + esc(f.price) + '" placeholder="0.00"></label>';
      if (f.type === "text" || f.type === "textarea") h += "<label>" + esc(t.fPriceChar) + '<input type="number" min="0" step="0.01" data-k="priceChar" value="' + esc(f.priceChar) + '" placeholder="0.00"></label>';
      if (f.type === "multi") h += "<label>" + esc(t.minSel) + '<input type="number" min="0" data-k="minSel" value="' + esc(f.minSel) + '"></label><label>' + esc(t.maxSel) + '<input type="number" min="1" data-k="maxSel" value="' + esc(f.maxSel) + '"></label>';
      if (f.type === "file") h += "<label>" + esc(t.maxFiles) + '<input type="number" min="1" max="20" data-k="maxFiles" value="' + esc(f.maxFiles || 1) + '"></label>';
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
        '</div><p class="muted" style="margin:6px 0 0">' + esc(OL[OTHER].note[L]) + "</p></details>";
      if (!STAT[f.type]) h += condHtml(f, i);
      h += '<div class="row"><button type="button" class="ibtn" data-mv="-1" aria-label="' + esc(t.up) + '" title="' + esc(t.up) + '">' + ic("up") + '</button><button type="button" class="ibtn" data-mv="1" aria-label="' + esc(t.down) + '" title="' + esc(t.down) + '">' + ic("down") + '</button><span style="flex:1"></span><button type="button" class="danger" data-rm>' + ic("trash") + esc(t.remove) + "</button></div>";
      d.innerHTML = h;
      d.querySelectorAll("[data-k]").forEach(function (inp) {
        inp.addEventListener(inp.tagName === "SELECT" || inp.type === "checkbox" ? "change" : "input", function () {
          var k = inp.dataset.k, v = inp.type === "checkbox" ? inp.checked : inp.value;
          if (k === "options") v = v.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
          if (["maxLength", "maxMB", "printWidthIn", "printHeightIn", "minDPI", "min", "max", "step", "price", "priceChar", "minSel", "maxSel", "maxFiles"].indexOf(k) >= 0) v = v === "" ? undefined : Number(v);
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
      d.querySelectorAll("[data-mv]").forEach(function (b) { b.onclick = function () { var j = i + Number(b.dataset.mv); if (j < 0 || j >= S.fields.length) return; var x = S.fields[i]; S.fields[i] = S.fields[j]; S.fields[j] = x; S.openId = x.id; renderFields(); }; });
      condWire(d, f);
      optsWire(d, f);
      d.querySelector("[data-rm]").onclick = function () { S.fields.splice(i, 1); renderFields(); };
      if (isSec) d.insertAdjacentHTML("afterbegin", '<p class="muted full" style="margin:0">' + esc(t.secHint) + "</p>");
      card.appendChild(d);
      var li = d.querySelector('[data-k="label"]'); li.addEventListener("input", function () { var nm = card.querySelector(".nm"); nm.textContent = li.value.trim() || t.unnamed; nm.classList.toggle("ph", !li.value.trim()); });
    });
  }

  // Builds the metafield JSON from the editor (null = invalid, a toast explains why)
  function buildCfg() {
    var lim = LIMITS[S.plan];
    var bad = null;
    var clean = S.fields.filter(function (f) { return (f.label || "").trim(); }).map(function (f) {
      var o = {}; Object.keys(f).forEach(function (k) { if (f[k] !== undefined && f[k] !== "" && f[k] !== false && f[k] !== null) o[k] = f[k]; });
      if (o.maxMB) o.maxMB = Math.min(o.maxMB, lim.mb);
      if (CHO[o.type]) {
        var n = (o.options || []).length;
        if (!n) bad = bad || t.needOpts;
        if ((o.options || []).some(function (x) { return !String(x || "").trim(); })) bad = bad || t.needLabels;
        o.options = (o.options || []).map(function (x) { return String(x).trim(); });
        ["prices", "colors", "images"].forEach(function (k) {
          if (!o[k]) return; var a = o[k].slice(0, n); while (a.length < n) a.push(k === "prices" ? 0 : "");
          a = a.map(function (x) { return k === "prices" ? (Number(x) > 0 ? Math.round(Number(x) * 100) / 100 : 0) : (x || ""); });
          if (a.every(function (x) { return !x; })) delete o[k]; else o[k] = a;
        });
        if (o.type !== "swatch") delete o.colors; if (o.type !== "imgswatch") delete o.images;
        if (o.i18n && o.i18n[OTHER] && o.i18n[OTHER].options) { var oo = o.i18n[OTHER].options.slice(0, n).map(function (x) { return x || ""; }); if (oo.some(Boolean)) o.i18n[OTHER].options = oo; else delete o.i18n[OTHER].options; }
        delete o.price; delete o.priceChar;
      } else { delete o.options; delete o.prices; delete o.colors; delete o.images; }
      if (o.type !== "text" && o.type !== "textarea") delete o.priceChar;
      if (o.type !== "multi") { delete o.minSel; delete o.maxSel; }
      if (o.type !== "file") delete o.maxFiles;
      if (STAT[o.type]) { delete o.required; delete o.price; }
      if (o.showIf) {
        var i = S.fields.indexOf(f), src = S.fields.slice(0, i).filter(function (p) { return p.id === o.showIf.id && p.type !== "file" && !STAT[p.type]; })[0];
        if (!src) delete o.showIf;
        else { o.showIf = { id: src.id, v: CHO[src.type] ? o.showIf.v : undefined, not: o.showIf.not || undefined }; }
      }
      if (o.i18n) { Object.keys(o.i18n).forEach(function (k) { if (!Object.keys(o.i18n[k] || {}).length) delete o.i18n[k]; }); if (!Object.keys(o.i18n).length) delete o.i18n; }
      return o;
    });
    if (bad) { toast(bad); return null; }
    if (clean.filter(function (f) { return !STAT[f.type]; }).length > lim.fields) { toast(fmt(t.limit, { f: lim.fields })); return null; }
    var i18n = Object.assign({}, S.extraI18n || {});
    if (S.titleOther.trim()) i18n[OTHER] = Object.assign({}, i18n[OTHER] || {}, { title: S.titleOther.trim() }); else if (i18n[OTHER]) delete i18n[OTHER].title;
    Object.keys(i18n).forEach(function (k) { if (!Object.keys(i18n[k] || {}).length) delete i18n[k]; });
    var cfg = { v: 3, title: S.title, fields: clean }; if (Object.keys(i18n).length) cfg.i18n = i18n;
    if (S.free.on) {
      var F = {}; Object.keys(S.free).forEach(function (k) { var v = S.free[k]; if (k !== "on" && v !== undefined && v !== "" && !(Array.isArray(v) && !v.length)) F[k] = v; });
      if (F.i18n) { Object.keys(F.i18n).forEach(function (k) { if (!Object.keys(F.i18n[k] || {}).length) delete F.i18n[k]; }); if (!Object.keys(F.i18n).length) delete F.i18n; }
      if (F.text === false && F.files === false) { toast(t.frNeed); return null; }
      if (!(F.price > 0)) delete F.price;
      cfg.free = F;
    }
    return cfg;
  }
  async function setMeta(list) {
    for (var i = 0; i < list.length; i += 25) {
      var r = await gql("mutation($m:[MetafieldsSetInput!]!){ metafieldsSet(metafields:$m){ userErrors{ message } } }", { m: list.slice(i, i + 25) });
      var errs = r.metafieldsSet.userErrors; if (errs.length) throw new Error(errs[0].message);
    }
  }
  async function save() {
    var D = S.draft, cfg = buildCfg(); if (!cfg) return;
    if (!validApply(D.apply)) { $("apCard").scrollIntoView({ behavior: "smooth", block: "center" }); toast(t.needApply); return; }
    if (!(D.name || "").trim()) D.name = applySummary(D.apply);
    if (D.status !== "draft" && activeCount(S.set) >= LIMITS[S.plan].sets) { toast(t.setLimit); return; }
    var btn = $("save"); btn.disabled = true; toast(t.applying);
    var prev = clone(SETS);
    try {
      var s = { id: D.id, name: D.name.trim(), status: D.status, apply: D.apply, cfg: cfg };
      var i = SETS.sets.indexOf(S.set); if (i >= 0) SETS.sets[i] = s; else SETS.sets.push(s);
      var r = await compile();
      S.set = null; renderList(); window.scrollTo(0, 0);
      toast(s.status === "draft" ? t.saved : s.apply.mode === "all" ? t.appliedAll : fmt(t.appliedN, { n: r.n }));
    } catch (e) { SETS = prev; toast(t.saveErr + e.message); btn.disabled = false; }
  }

  // Sections of the panel
  function go(sec) {
    document.querySelectorAll("[data-nav]").forEach(function (b) { b.classList.toggle("on", b.dataset.nav === sec); });
    document.querySelectorAll(".page").forEach(function (p) { p.hidden = p.id !== "sec-" + sec; });
    if (sec === "sets" && SETS) { S.set = null; renderList(); }
    if (sec === "settings") settings();
    window.scrollTo(0, 0);
  }
  document.querySelectorAll("[data-nav]").forEach(function (b) { b.onclick = function () { go(b.dataset.nav); }; });
  $("s1").querySelector("[data-go]").onclick = function () { go("sets"); if (SETS && SETS.sets.length) showPicker(); };
  function settings() {
    $("planInfo").textContent = $("plan").textContent; $("plansBtn2").href = $("plansBtn").href; $("themeBtn2").href = $("themeBtn").href;
    $("ctInfo").textContent = S.ctId ? t.ctOk : t.ctOff + (S.ctErr || "");
    $("ctInfo").style.color = S.ctId ? "var(--ok)" : "var(--err)";
    $("ctRetry").hidden = !!S.ctId;
    var d = SETS && SETS.synced ? new Date(SETS.synced).toLocaleString(L) : t.never;
    $("syncInfo").textContent = fmt(t.syncInfo, { d: d });
  }
  $("ctRetry").onclick = async function () { S.ctErr = null; await ensureCartTransform(); settings(); };
  $("syncNow").onclick = async function () {
    var b = $("syncNow"); b.disabled = true;
    try { var r = await compile(); toast(fmt(t.synced, { n: r.n })); } catch (e) { toast(t.saveErr + e.message); }
    b.disabled = false; settings();
  };

  start().catch(function (e) { $("setsList").innerHTML = '<p class="muted">' + esc(t.loadErr + e.message) + "</p>"; });
})();
