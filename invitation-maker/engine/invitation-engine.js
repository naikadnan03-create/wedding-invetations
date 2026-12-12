/*!
 * Invitation Engine v1.0 — dynamic, editable invitation templates on Fabric.js 6.
 *
 * The background JPG is drawn as the canvas background image and is never modified.
 * Every piece of invitation text is a separate Fabric Textbox with a unique id
 * (bride_name, venue, date …). Values typed into the website update those layers
 * in place; text is auto-fitted (shrinks/wraps) so long names never overflow.
 *
 * Usage:
 *   const inv = await InvitationEngine.load(canvasElement, 'templates/cricket/cricket-01/template.json');
 *   inv.setValue('venue', 'Wankhede Stadium, Mumbai');
 *   const png = inv.toDataURL({ format: 'png' });
 *
 * Text markup in values: [[text]] uses the field's highlightColor,
 * {{text}} uses highlight2Color (for two-colour lines such as "SGC [[MOHALI]]").
 */
(function (global) {
  'use strict';

  const fabric = global.fabric;
  if (!fabric) throw new Error('InvitationEngine needs Fabric.js 6 (window.fabric) loaded first.');

  const MARKUP = /\[\[([\s\S]+?)\]\]|\{\{([\s\S]+?)\}\}/g;
  const STYLE_KEYS = ['fontFamily', 'fontWeight', 'fontStyle', 'fontSize', 'fill', 'textAlign',
    'charSpacing', 'lineHeight', 'stroke', 'strokeWidth', 'highlightColor', 'highlight2Color',
    'left', 'top', 'width', 'angle', 'scaleX', 'uppercase', 'maxLines', 'minFontSize'];

  // Must match Fabric's own character indexing (Intl.Segmenter grapheme clusters) so colour ranges
  // land on the right characters in Hindi/Devanagari and emoji text.
  const graphemes = (s) => {
    const u = fabric.util || {};
    if (u.string && u.string.graphemeSplit) return u.string.graphemeSplit(s);
    if (u.graphemeSplit) return u.graphemeSplit(s);
    if (global.Intl && Intl.Segmenter) return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s), (x) => x.segment);
    return Array.from(s);
  };

  /** Split "[[x]]"/"{{y}}" markup into plain text + coloured ranges. */
  function parseMarkup(raw, uppercase) {
    raw = raw == null ? '' : String(raw);
    let text = '';
    let last = 0;
    const ranges = [];
    raw.replace(MARKUP, (m, a, b, off) => {
      text += raw.slice(last, off);
      const seg = a != null ? a : b;
      ranges.push({ start: text.length, end: text.length + seg.length, key: a != null ? 'highlightColor' : 'highlight2Color' });
      text += seg;
      last = off + m.length;
      return m;
    });
    text += raw.slice(last);
    if (uppercase) text = text.toUpperCase();
    return { text, ranges };
  }

  /** Convert string ranges to Fabric's per-line/per-grapheme style map. */
  function rangesToStyles(text, ranges, field) {
    const styles = {};
    if (!ranges.length) return styles;
    const lines = text.split('\n');
    let offset = 0;
    lines.forEach((line, li) => {
      let pos = offset;
      graphemes(line).forEach((g, ci) => {
        const r = ranges.find((rr) => pos >= rr.start && pos < rr.end);
        if (r && field[r.key]) {
          styles[li] = styles[li] || {};
          styles[li][ci] = { fill: field[r.key] };
        }
        pos += g.length;
      });
      offset += line.length + 1;
    });
    return styles;
  }

  function makeFill(fill) {
    if (!fill || typeof fill === 'string') return fill || '#000000';
    // { type:'linear', stops:[[0,'#fff'],[1,'#ccc']], direction:'vertical'|'horizontal' }
    const horizontal = fill.direction === 'horizontal';
    return new fabric.Gradient({
      type: 'linear',
      gradientUnits: 'percentage',
      coords: horizontal ? { x1: 0, y1: 0, x2: 1, y2: 0 } : { x1: 0, y1: 0, x2: 0, y2: 1 },
      colorStops: fill.stops.map(([offset, color]) => ({ offset, color })),
    });
  }

  function fontSpec(f) {
    return `${f.fontStyle || 'normal'} ${f.fontWeight || 400} 40px "${f.fontFamily}"`;
  }

  async function ensureFonts(fields) {
    if (!document.fonts) return;
    const specs = new Set(fields.map(fontSpec));
    await Promise.all([...specs].map((s) => document.fonts.load(s, 'AaBb₹१').catch(() => null)));
    // Fabric caches glyph widths per family; drop anything measured before the real font arrived.
    if (fabric.cache && fabric.cache.clearFontCache) new Set(fields.map((f) => f.fontFamily)).forEach((fam) => fabric.cache.clearFontCache(fam));
  }

  function resolve(url, base) {
    return new URL(url, new URL(base, global.location.href)).href;
  }

  /** Build the Fabric Textbox for one field config (also used by the calibration tool). */
  function createTextbox(field, value, opts = {}) {
    const { text, ranges } = parseMarkup(value != null ? value : field.default, field.uppercase);
    const tb = new fabric.Textbox(text, {
      id: field.id,
      left: field.left,
      top: field.top,
      originX: 'center',
      originY: 'center',
      width: field.width,
      angle: field.angle || 0,
      scaleX: field.scaleX || 1,
      scaleY: field.scaleY || 1,
      skewX: field.skewX || 0,
      fontFamily: field.fontFamily,
      fontWeight: field.fontWeight || 400,
      fontStyle: field.fontStyle || 'normal',
      fontSize: field.fontSize,
      lineHeight: field.lineHeight || 1.1,
      charSpacing: field.charSpacing || 0,
      textAlign: field.textAlign || 'center',
      fill: makeFill(field.fill),
      stroke: field.stroke || null,
      strokeWidth: field.stroke ? field.strokeWidth || 1 : 0,
      paintFirst: 'stroke',
      strokeLineJoin: 'round',
      shadow: field.shadow ? new fabric.Shadow(field.shadow) : null,
      opacity: field.opacity == null ? 1 : field.opacity,
      splitByGrapheme: false,
      editable: field.editable !== false && opts.editable !== false,
      selectable: field.editable !== false && opts.selectable !== false,
      evented: field.editable !== false && opts.selectable !== false,
      lockScalingFlip: true,
      lockSkewingX: true,
      lockSkewingY: true,
      objectCaching: false,
      cornerStyle: 'circle',
      cornerColor: '#ffffff',
      cornerStrokeColor: '#2563eb',
      borderColor: '#2563eb',
      transparentCorners: false,
    });
    tb.styles = rangesToStyles(text, ranges, field);
    tb.field = field;
    tb.initDimensions();
    return tb;
  }

  /**
   * Auto-fit: start from the field's base size and shrink until the text fits
   * its box: no more than maxLines lines, no word wider than the box,
   * and no taller than maxHeight. Text never overlaps neighbouring layers.
   */
  function fitTextbox(tb, field) {
    const maxSize = field.fontSize;
    const minSize = field.minFontSize || Math.max(8, Math.round(maxSize * 0.35));
    const maxLines = field.maxLines || 1;
    const maxHeight = field.maxHeight || Infinity;
    const fitsAt = (size) => {
      tb.set({ fontSize: size, width: field.width });
      tb.initDimensions();
      return tb.textLines.length <= maxLines && tb.width <= field.width + 0.5 && tb.height <= maxHeight + 0.5;
    };
    // binary search for the largest size that fits (a few measurements per keystroke instead of dozens)
    if (!fitsAt(maxSize)) {
      let lo = minSize, hi = maxSize;
      if (fitsAt(lo)) {
        while (hi - lo > 0.5) { const mid = (lo + hi) / 2; if (fitsAt(mid)) lo = mid; else hi = mid; }
      }
      fitsAt(lo);
    }
    // Words that still do not fit at the minimum size: compress horizontally instead of overflowing.
    tb.set({ scaleX: field.scaleX || 1 });
    if (tb.width > field.width + 0.5) {
      const squeeze = field.width / tb.width;
      tb.set({ width: field.width, scaleX: (field.scaleX || 1) * squeeze });
    }
    tb.setCoords();
    return tb;
  }

  class Invitation {
    constructor(canvasEl, config, templateUrl, options) {
      this.config = config;
      this.templateUrl = templateUrl;
      this.options = Object.assign({ editable: true, displayWidth: null }, options);
      this.values = {};
      this.overrides = {};
      this.objects = {};
      this.listeners = {};
      const { width, height } = config.canvas;
      this.canvas = new fabric.Canvas(canvasEl, {
        width,
        height,
        preserveObjectStacking: true,
        selection: false,
        backgroundColor: '#ffffff',
        enableRetinaScaling: false,   // the card is shown smaller than its real size, so extra screen pixels only slow phones down
      });
      this.fitDisplay(this.options.displayWidth);
      this._bindEditing();
    }

    // ---------- events
    on(evt, fn) { (this.listeners[evt] = this.listeners[evt] || []).push(fn); return this; }
    emit(evt, data) { (this.listeners[evt] || []).forEach((fn) => fn(data)); }

    /** Scale the canvas on screen only (CSS). Exports always use the original template resolution. */
    fitDisplay(displayWidth) {
      const { width, height } = this.config.canvas;
      const w = displayWidth || width;
      this.canvas.setDimensions({ width: `${w}px`, height: `${(w * height) / width}px` }, { cssOnly: true });
      this.canvas.calcOffset();
    }

    async init() {
      const c = this.config;
      const bgUrl = resolve(c.background.src, this.templateUrl);
      const img = await fabric.FabricImage.fromURL(bgUrl, { crossOrigin: 'anonymous' });
      img.set({ left: 0, top: 0, originX: 'left', originY: 'top', selectable: false, evented: false,
        scaleX: c.canvas.width / img.width, scaleY: c.canvas.height / img.height });
      this.canvas.backgroundImage = img; // drawn as-is: never filtered, cropped or covered by patches
      await ensureFonts(c.fields);
      c.fields.forEach((f) => this._addField(f));
      this.canvas.requestRenderAll();
      return this;
    }

    _field(id) {
      const base = this.config.fields.find((f) => f.id === id);
      if (!base) throw new Error(`Unknown field "${id}"`);
      return Object.assign({}, base, this.overrides[id] || {});
    }

    _addField(f) {
      const field = this._field(f.id);
      const tb = createTextbox(field, this.values[f.id], { selectable: this.options.editable });
      fitTextbox(tb, field);
      this.objects[f.id] = tb;
      this.canvas.add(tb);
      return tb;
    }

    /** Re-create a layer from config + overrides + value (keeps stacking order). */
    _rebuild(id) {
      const old = this.objects[id];
      const idx = old ? this.canvas.getObjects().indexOf(old) : -1;
      const wasActive = old && this.canvas.getActiveObject() === old;
      if (old) this.canvas.remove(old);
      const field = this._field(id);
      const tb = createTextbox(field, this.values[id], { selectable: this.options.editable });
      fitTextbox(tb, field);
      this.objects[id] = tb;
      if (idx >= 0) this.canvas.insertAt(idx, tb); else this.canvas.add(tb);
      if (wasActive) this.canvas.setActiveObject(tb);
      this.canvas.requestRenderAll();
      return tb;
    }

    // ---------- public API
    /** Editable fields, in form order: [{id,label,type,default,group,...}] */
    fields() { return this.config.fields.filter((f) => f.editable !== false).map((f) => this._field(f.id)); }

    getValue(id) { return this.values[id] != null ? this.values[id] : this._field(id).default; }

    getValues() {
      const out = {};
      this.config.fields.forEach((f) => { out[f.id] = this.getValue(f.id); });
      return out;
    }

    /** Replace the text of one layer (the same layer is updated; nothing is drawn over the old text). */
    setValue(id, value) {
      this.values[id] = value;
      const field = this._field(id);
      const tb = this.objects[id];
      const { text, ranges } = parseMarkup(value, field.uppercase);
      tb.set({ text });
      tb.styles = rangesToStyles(text, ranges, field);
      fitTextbox(tb, field);
      this.canvas.requestRenderAll();
      this.emit('change', { id, value });
    }

    setValues(obj) { Object.keys(obj || {}).forEach((id) => { if (this.objects[id]) this.setValue(id, obj[id]); }); }

    /** Style/position overrides for one layer: fontFamily, fontSize, fill, textAlign, left, top, width, angle … */
    setStyle(id, props) {
      const clean = {};
      Object.keys(props).forEach((k) => { if (STYLE_KEYS.includes(k)) clean[k] = props[k]; });
      this.overrides[id] = Object.assign({}, this.overrides[id] || {}, clean);
      this._rebuild(id);
      this.emit('style', { id, props: clean });
      if (clean.fontFamily || clean.fontWeight || clean.fontStyle) {
        // load the newly chosen font, then measure again so wrapping/auto-fit use the real glyph widths
        return ensureFonts([this._field(id)]).then(() => { this._rebuild(id); this.emit('style', { id, props: clean }); });
      }
      return Promise.resolve();
    }

    resetField(id) {
      delete this.overrides[id];
      delete this.values[id];
      this._rebuild(id);
      this.emit('change', { id, value: this.getValue(id) });
    }

    resetAll() {
      this.overrides = {};
      this.values = {};
      this.config.fields.forEach((f) => this._rebuild(f.id));
      this.emit('change', {});
    }

    select(id) {
      const o = this.objects[id];
      if (o && o.selectable) { this.canvas.setActiveObject(o); this.canvas.requestRenderAll(); }
    }

    /** Serializable design (values + per-layer overrides) to store in your database. */
    getState() { return { template: this.config.id, values: Object.assign({}, this.values), overrides: JSON.parse(JSON.stringify(this.overrides)) }; }

    setState(state) {
      this.values = Object.assign({}, (state && state.values) || {});
      this.overrides = JSON.parse(JSON.stringify((state && state.overrides) || {}));
      this.config.fields.forEach((f) => this._rebuild(f.id));
      this.emit('change', {});
    }

    /** PNG/JPG export at the original background resolution (multiplier 2 = double size). */
    toDataURL({ format = 'png', quality = 0.92, multiplier = 1 } = {}) {
      this.canvas.discardActiveObject();
      this.canvas.renderAll();
      return this.canvas.toDataURL({ format: format === 'jpg' ? 'jpeg' : format, quality, multiplier, enableRetinaScaling: false });
    }

    toBlob(opts = {}) {
      return fetch(this.toDataURL(opts)).then((r) => r.blob());
    }

    /**
     * Editable SVG: the untouched JPG as <image id="background"> plus one <g id="{field}"> per text layer.
     * opts.backgroundHref: href to write for the background (default: template background path).
     * opts.fontsCss: URL of fonts.css to @import (default: relative to the template folder).
     * opts.embedBackground: true to inline the JPG as base64 (standalone file).
     */
    toSVG(opts = {}) {
      const { width, height } = this.config.canvas;
      const bgHref = opts.embedBackground
        ? this.canvas.backgroundImage.getSrc()
        : opts.backgroundHref || this.config.background.src;
      const fontsCss = opts.fontsCss || this.config.fontsCss || '../../../fonts/fonts.css';
      let bgData = bgHref;
      if (opts.embedBackground) {
        const el = this.canvas.backgroundImage.getElement();
        const c = document.createElement('canvas');
        c.width = el.naturalWidth || el.width; c.height = el.naturalHeight || el.height;
        c.getContext('2d').drawImage(el, 0, 0);
        bgData = c.toDataURL('image/jpeg', 0.95);
      }
      const defs = [];
      const layers = this.config.fields.map((f) => layerToSVG(this.objects[f.id], this._field(f.id), defs));
      return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" data-template="${this.config.id}">`,
        `  <title>${esc(this.config.name)}</title>`,
        `  <defs>\n    <style>@import url("${fontsCss}");</style>${defs.length ? '\n    ' + defs.join('\n    ') : ''}\n  </defs>`,
        `  <image id="background" x="0" y="0" width="${width}" height="${height}" preserveAspectRatio="none" href="${bgData}" xlink:href="${bgData}"/>`,
        '  <g id="text-layers">',
        layers.join('\n'),
        '  </g>',
        '</svg>',
      ].join('\n');
    }

    /** Current layout written back as a template config — used by the template builder. */
    toTemplateConfig() {
      const cfg = JSON.parse(JSON.stringify(this.config));
      cfg.fields = cfg.fields.map((f) => {
        const merged = Object.assign({}, f, this.overrides[f.id] || {});
        if (this.values[f.id] != null) merged.default = this.values[f.id];
        return merged;
      });
      return cfg;
    }

    /** Builder: add a brand-new text layer. */
    addField(field) {
      const f = Object.assign({
        label: field.id, type: 'text', default: 'Your text', fontFamily: 'Poppins', fontWeight: 600,
        fontSize: 40, fill: '#ffffff', textAlign: 'center', maxLines: 1,
        left: this.config.canvas.width / 2, top: this.config.canvas.height / 2, width: this.config.canvas.width * 0.6,
      }, field);
      if (this.config.fields.some((x) => x.id === f.id)) throw new Error(`Field id "${f.id}" already exists`);
      this.config.fields.push(f);
      const tb = this._addField(f);
      this.canvas.setActiveObject(tb);
      this.canvas.requestRenderAll();
      this.emit('fields', {});
      return f;
    }

    removeField(id) {
      const o = this.objects[id];
      if (o) this.canvas.remove(o);
      delete this.objects[id];
      delete this.values[id];
      delete this.overrides[id];
      this.config.fields = this.config.fields.filter((f) => f.id !== id);
      this.emit('fields', {});
    }

    dispose() { this.canvas.dispose(); }

    // ---------- on-canvas editing (move / resize / rotate / type)
    _bindEditing() {
      const c = this.canvas;
      c.on('selection:created', (e) => this.emit('select', idOf(e.selected && e.selected[0])));
      c.on('selection:updated', (e) => this.emit('select', idOf(e.selected && e.selected[0])));
      c.on('selection:cleared', () => this.emit('select', null));
      c.on('object:modified', (e) => {
        const o = e.target;
        if (!o || !o.field) return;
        const field = this._field(o.id);
        const baseSX = field.scaleX || 1;
        const baseSY = field.scaleY || 1;
        const sy = o.scaleY / baseSY;
        const ov = { left: round(o.left), top: round(o.top), angle: round(o.angle) };
        if (Math.abs(sy - 1) > 0.001) { // corner drag = bigger/smaller text
          ov.fontSize = round(field.fontSize * sy);
          ov.width = round((o.width * o.scaleX) / baseSX / 1);
        } else if (Math.abs(o.width - field.width) > 0.5) { // side drag = wider/narrower box
          ov.width = round(o.width);
        }
        this.overrides[o.id] = Object.assign({}, this.overrides[o.id] || {}, ov);
        this._rebuild(o.id);
        this.canvas.setActiveObject(this.objects[o.id]);
        this.emit('style', { id: o.id, props: ov });
      });
      c.on('text:changed', (e) => {
        const o = e.target;
        if (!o || !o.field) return;
        this.values[o.id] = o.text;
        this.emit('change', { id: o.id, value: o.text, fromCanvas: true });
      });
      c.on('text:editing:exited', (e) => {
        const o = e.target;
        if (o && o.field) this.setValue(o.id, o.text);
      });
    }
  }


  // ---------- clean, editable SVG for one layer: <text id> + one <tspan> per line, highlight runs as nested tspans
  function layerToSVG(o, field, defs) {
    const id = field.id;
    const n = (v) => Math.round(v * 100) / 100;
    let fill = field.fill;
    if (fill && typeof fill === 'object') {
      const gid = `grad-${id}`;
      const h = fill.direction === 'horizontal';
      defs.push(`<linearGradient id="${gid}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">${fill.stops.map(([off, c]) => `<stop offset="${off}" stop-color="${c}"/>`).join('')}</linearGradient>`);
      fill = `url(#${gid})`;
    }
    let filter = '';
    if (field.shadow) {
      const sh = field.shadow;
      defs.push(`<filter id="shadow-${id}" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="${sh.offsetX || 0}" dy="${sh.offsetY || 0}" stdDeviation="${(sh.blur || 0) / 2}" flood-color="${sh.color || '#000'}"/></filter>`);
      filter = ` filter="url(#shadow-${id})"`;
    }
    const fontSize = o.fontSize;
    let y = -o.height / 2;
    const lines = o._textLines.map((chars, i) => {
      const h = o.getHeightOfLine(i);
      const baseline = y + (h / o.lineHeight) * (1 - o._fontSizeFraction);
      y += h;
      const x = -o.width / 2 + o._getLineLeftOffset(i);
      // group consecutive characters with the same fill
      const runs = [];
      chars.forEach((ch, ci) => {
        const d = o._getStyleDeclaration(i, ci) || {};
        const f = d.fill || null;
        if (runs.length && runs[runs.length - 1].fill === f) runs[runs.length - 1].text += ch;
        else runs.push({ fill: f, text: ch });
      });
      const body = runs.map((r) => (r.fill ? `<tspan fill="${r.fill}">${esc(r.text)}</tspan>` : esc(r.text))).join('');
      return `      <tspan x="${n(x)}" y="${n(baseline)}">${body}</tspan>`;
    });
    const tf = `translate(${n(o.left)} ${n(o.top)})${o.angle ? ` rotate(${n(o.angle)})` : ''}${o.scaleX !== 1 || o.scaleY !== 1 ? ` scale(${n(o.scaleX)} ${n(o.scaleY)})` : ''}`;
    const ls = o.charSpacing ? ` letter-spacing="${n((o.charSpacing / 1000) * fontSize)}"` : '';
    const stroke = o.stroke && o.strokeWidth ? ` stroke="${o.stroke}" stroke-width="${o.strokeWidth}" stroke-linejoin="round" paint-order="stroke"` : '';
    const data = [
      `data-label="${esc(field.label || id)}"`, `data-default="${esc(field.default || '')}"`,
      `data-align="${field.textAlign || 'center'}"`, `data-box-width="${n(field.width * (field.scaleX || 1))}"`,
      `data-max-lines="${field.maxLines || 1}"`, `data-font-size="${n(field.fontSize)}"`, `data-min-font-size="${field.minFontSize || ''}"`,
      `data-editable="${field.editable !== false}"`,
    ].join(' ');
    return [
      `    <text id="${id}" ${data} transform="${tf}" font-family="${esc(o.fontFamily)}" font-size="${n(fontSize)}" font-weight="${o.fontWeight}" font-style="${o.fontStyle}" fill="${fill || '#000'}"${ls}${stroke}${filter} xml:space="preserve">`,
      ...lines,
      '    </text>',
    ].join('\n');
  }

  const round = (n) => Math.round(n * 100) / 100;
  const idOf = (o) => (o && o.id) || null;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  async function load(canvasEl, templateUrl, options = {}) {
    const res = await fetch(templateUrl);
    if (!res.ok) throw new Error(`Cannot load template ${templateUrl}: ${res.status}`);
    const config = await res.json();
    const inv = new Invitation(canvasEl, config, res.url || templateUrl, options);
    await inv.init();
    if (options.values) inv.setValues(options.values);
    if (options.state) inv.setState(options.state);
    return inv;
  }

  async function loadConfig(canvasEl, config, templateUrl, options = {}) {
    const inv = new Invitation(canvasEl, JSON.parse(JSON.stringify(config)), templateUrl, options);
    await inv.init();
    return inv;
  }

  global.InvitationEngine = { load, loadConfig, createTextbox, fitTextbox, parseMarkup, ensureFonts, Invitation, version: '1.0.0' };
})(typeof window !== 'undefined' ? window : globalThis);
