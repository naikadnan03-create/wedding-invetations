/* Demo / reference integration for InvitationEngine. Serve the invitation-maker folder over HTTP. */
(async function () {
  const ROOT = '../templates/';
  const $ = (id) => document.getElementById(id);
  const index = await (await fetch(ROOT + 'index.json')).json();
  const fonts = await (await fetch('../fonts/fonts.json')).json();
  let inv = null;
  let current = null;
  let selected = null;

  // ---------- gallery
  const gallery = $('gallery');
  index.templates.forEach((t) => {
    const b = document.createElement('button');
    b.className = 'inv-thumb';
    b.type = 'button';
    b.innerHTML = `<img loading="lazy" src="${ROOT + t.preview}" alt=""><span>${t.name}</span>`;
    b.onclick = () => open(t);
    b.dataset.id = t.id;
    gallery.appendChild(b);
  });

  function displayWidth(cfg) {
    const wrap = $('canvas-wrap').parentElement;
    const maxW = Math.min(wrap.clientWidth - 30, 640);
    const maxH = window.innerHeight - 150;
    return Math.max(260, Math.min(maxW, (maxH * cfg.canvas.width) / cfg.canvas.height));
  }

  function freshCanvas() {
    if (inv) inv.dispose();
    $('canvas-wrap').innerHTML = '<canvas id="canvas"></canvas>';
    return $('canvas');
  }

  async function open(t) {
    current = t;
    [...gallery.children].forEach((el) => el.setAttribute('aria-current', String(el.dataset.id === t.id)));
    const el = freshCanvas();
    inv = await InvitationEngine.load(el, ROOT + t.path, { editable: true });
    inv.fitDisplay(displayWidth(inv.config));
    wire();
  }

  function wire() {
    buildForm();
    inv.on('select', (id) => { selected = id; showStyle(id); markActive(id); });
    inv.on('change', (e) => {
      if (!e || !e.fromCanvas) return;
      const input = document.querySelector(`[data-field="${e.id}"]`);
      if (input) input.value = e.value;
    });
    inv.on('style', ({ id }) => { if (id === selected) showStyle(id); });
    inv.on('fields', () => buildForm());
    selected = null;
    showStyle(null);
  }

  // ---------- form generated from the template's fields
  function buildForm() {
    const form = $('form');
    form.innerHTML = '';
    inv.fields().forEach((f) => {
      const wrap = document.createElement('div');
      wrap.className = 'inv-field';
      wrap.dataset.wrap = f.id;
      const multi = f.type === 'textarea' || (f.maxLines || 1) > 1;
      wrap.innerHTML = `<label><span>${f.label || f.id}</span><button type="button" class="inv-edit">style</button></label>`;
      const input = document.createElement(multi ? 'textarea' : 'input');
      input.dataset.field = f.id;
      input.value = inv.getValue(f.id);
      if (multi) input.rows = Math.min(6, String(input.value).split('\n').length);
      input.addEventListener('input', () => inv.setValue(f.id, input.value));
      input.addEventListener('focus', () => { inv.select(f.id); });
      wrap.querySelector('.inv-edit').onclick = () => inv.select(f.id);
      wrap.appendChild(input);
      form.appendChild(wrap);
    });
  }

  function markActive(id) {
    document.querySelectorAll('.inv-field[data-wrap]').forEach((w) => w.classList.toggle('is-active', w.dataset.wrap === id));
  }

  // ---------- style panel for the selected layer
  const fam = $('st-font');
  Object.keys(fonts).forEach((name) => { const o = document.createElement('option'); o.value = o.textContent = name; fam.appendChild(o); });

  function weightsFor(name, italic) {
    const f = fonts[name] || { normal: [400], italic: [] };
    const list = italic && f.italic.length ? f.italic : f.normal;
    return list;
  }

  function fillWeights(name, italic, value) {
    const sel = $('st-weight');
    sel.innerHTML = '';
    weightsFor(name, italic).forEach((w) => { const o = document.createElement('option'); o.value = o.textContent = w; sel.appendChild(o); });
    const ws = weightsFor(name, italic);
    sel.value = ws.includes(Number(value)) ? value : ws.reduce((a, b) => (Math.abs(b - value) < Math.abs(a - value) ? b : a), ws[0]);
  }

  function solid(fill) { return typeof fill === 'string' ? fill : (fill && fill.stops ? fill.stops[Math.floor(fill.stops.length / 2)][1] : '#000000'); }
  function hex(c) { const d = document.createElement('canvas').getContext('2d'); d.fillStyle = c; return d.fillStyle.startsWith('#') ? d.fillStyle : '#000000'; }

  function showStyle(id) {
    const p = $('style-panel');
    if (!id) { p.classList.remove('open'); return; }
    const f = inv._field(id);
    p.classList.add('open');
    $('style-title').textContent = `Style: ${f.label || id}`;
    fam.value = f.fontFamily;
    $('st-italic').setAttribute('aria-pressed', String(f.fontStyle === 'italic'));
    fillWeights(f.fontFamily, f.fontStyle === 'italic', f.fontWeight || 400);
    $('st-size').value = f.fontSize;
    $('st-size-val').textContent = `${Math.round(f.fontSize)}px (max)`;
    document.querySelectorAll('#st-align button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === (f.textAlign || 'center'))));
    $('st-color').value = hex(solid(f.fill));
    $('st-hl').value = hex(f.highlightColor || '#ffcc00');
    $('st-lines').value = f.maxLines || 1;
    $('st-spacing').value = f.charSpacing || 0;
  }

  const restyle = (props) => { if (selected) inv.setStyle(selected, props); };
  fam.onchange = () => {
    const italic = $('st-italic').getAttribute('aria-pressed') === 'true';
    fillWeights(fam.value, italic, Number($('st-weight').value));
    const ok = (fonts[fam.value].italic || []).length > 0;
    restyle({ fontFamily: fam.value, fontWeight: Number($('st-weight').value), fontStyle: italic && ok ? 'italic' : 'normal' });
  };
  $('st-weight').onchange = () => restyle({ fontWeight: Number($('st-weight').value) });
  $('st-italic').onclick = () => {
    const on = $('st-italic').getAttribute('aria-pressed') !== 'true';
    $('st-italic').setAttribute('aria-pressed', String(on));
    restyle({ fontStyle: on ? 'italic' : 'normal' });
  };
  $('st-size').oninput = () => { $('st-size-val').textContent = `${Math.round($('st-size').value)}px (max)`; restyle({ fontSize: Number($('st-size').value) }); };
  document.querySelectorAll('#st-align button').forEach((b) => { b.onclick = () => restyle({ textAlign: b.dataset.v }); });
  $('st-color').oninput = () => restyle({ fill: $('st-color').value });
  $('st-hl').oninput = () => restyle({ highlightColor: $('st-hl').value });
  $('st-lines').onchange = () => restyle({ maxLines: Math.max(1, Number($('st-lines').value) || 1) });
  $('st-spacing').onchange = () => restyle({ charSpacing: Number($('st-spacing').value) || 0 });
  $('st-reset').onclick = () => { if (selected) { const id = selected; inv.resetField(id); buildForm(); inv.select(id); } };

  // ---------- exports
  const base = () => (current ? current.id : 'invitation');
  function download(name, href) { const a = document.createElement('a'); a.href = href; a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
  $('dl-png').onclick = () => download(`${base()}.png`, inv.toDataURL({ format: 'png' }));
  $('dl-jpg').onclick = () => download(`${base()}.jpg`, inv.toDataURL({ format: 'jpeg', quality: 0.95 }));
  $('dl-svg').onclick = () => {
    const svg = inv.toSVG({ embedBackground: true, fontsCss: new URL('../fonts/fonts.css', location.href).href });
    download(`${base()}.svg`, URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })));
  };
  $('save-design').onclick = () => download(`${base()}-design.json`, URL.createObjectURL(new Blob([JSON.stringify(inv.getState(), null, 2)], { type: 'application/json' })));
  $('load-design').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const state = JSON.parse(await file.text());
    const t = index.templates.find((x) => x.id === state.template);
    if (t && (!current || current.id !== t.id)) await open(t);
    inv.setState(state);
    buildForm();
    e.target.value = '';
  };
  $('reset').onclick = () => { inv.resetAll(); buildForm(); };

  // ---------- template builder
  $('toggle-builder').onclick = () => {
    const on = !$('app').classList.contains('builder');
    $('app').classList.toggle('builder', on);
    $('toggle-builder').setAttribute('aria-pressed', String(on));
  };
  $('b-bg').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = await new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.src = url; });
    const id = file.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const cfg = { id, name: file.name.replace(/\.[^.]+$/, ''), category: 'custom', version: 1,
      canvas: { width: img.naturalWidth, height: img.naturalHeight },
      background: { src: url, original: 'original.jpg' }, fontsCss: '../../../fonts/fonts.css', preview: 'preview.jpg', fields: [] };
    current = { id };
    inv = await InvitationEngine.loadConfig(freshCanvas(), cfg, location.href, { editable: true });
    inv.fitDisplay(displayWidth(cfg));
    wire();
  };
  $('b-add').onclick = () => {
    const id = ($('b-id').value || '').trim().toLowerCase().replace(/[^a-z0-9_]+/g, '_');
    if (!id) { $('b-id').focus(); return; }
    try {
      inv.addField({ id, label: $('b-label').value || id, default: $('b-label').value || id.replace(/_/g, ' ') });
      $('b-id').value = ''; $('b-label').value = '';
    } catch (err) { alert(err.message); }
  };
  $('b-remove').onclick = () => { if (selected) inv.removeField(selected); };
  $('b-export').onclick = () => {
    const cfg = inv.toTemplateConfig();
    cfg.background = { src: 'background.jpg', original: 'original.jpg' };
    download('template.json', URL.createObjectURL(new Blob([JSON.stringify(cfg, null, 2)], { type: 'application/json' })));
  };

  window.addEventListener('resize', () => { if (inv) inv.fitDisplay(displayWidth(inv.config)); });
  await open(index.templates[0]);
  window.__inv = () => inv; // handy for debugging in the console
})();
