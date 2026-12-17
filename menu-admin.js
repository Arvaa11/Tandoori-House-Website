/* Menu admin tools: add / edit / delete dishes, add / delete categories.
   Works with menu.js (window.THMenu) and the backend (/api/menu). Visible only when signed in as admin. */
(function () {
  var T = window.THMenu;
  if (!T) return;

  var isAdmin = false;
  var bar = null, msgEl = null, dishDlg = null, catDlg = null;
  var editingId = null;

  /* ---------- Backend calls ---------- */
  function call(path, opts) {
    opts = opts || {};
    opts.credentials = 'include';
    return fetch(T.getAPI() + path, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) throw new Error(j.error || 'Request failed (' + r.status + ')');
        return j;
      });
    });
  }

  function saveMenu(cats, dishes, texts) {
    return call('/api/menu', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ categories: cats, dishes: dishes, texts: texts || T.getTexts() })
    }).then(function (j) {
      T.setMenu(j.menu.categories, j.menu.dishes, j.menu.texts);
    });
  }

  function checkSession() {
    if (!T.getAPI()) { isAdmin = false; refresh(); return; }
    call('/api/admin/session').then(function (j) {
      isAdmin = !!(j.authenticated && j.role === 'admin');
    }).catch(function () { isAdmin = false; }).then(refresh);
  }

  /* ---------- Small helpers ---------- */
  function say(text, bad) {
    if (!msgEl) return;
    msgEl.textContent = text || '';
    msgEl.style.color = bad ? '#a11a1a' : '#2c6b3a';
    if (text) setTimeout(function () { if (msgEl.textContent === text) msgEl.textContent = ''; }, 5000);
  }
  function slug(name) {
    return String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'category';
  }
  function newId() { return 'dish-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------- Styles ---------- */
  var css = document.createElement('style');
  css.textContent =
    '#thm-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:14px 0;padding:12px 14px;border:1px dashed #b88a1b;border-radius:14px;background:rgba(184,138,27,.12)}' +
    '#thm-bar b{color:#6d1a26;margin-right:6px}' +
    '.thm-btn{font:inherit;font-size:14px;font-weight:600;padding:8px 16px;border-radius:999px;border:1px solid #6d1a26;background:#6d1a26;color:#fff;cursor:pointer}' +
    '.thm-btn.alt{background:transparent;color:#6d1a26}' +
    '.thm-btn.danger{background:#a11a1a;border-color:#a11a1a}' +
    '.thm-btn:disabled{opacity:.6;cursor:wait}' +
    '#thm-msg{font-size:14px}' +
    '.thm-pen,.thm-x{display:inline-block;margin-left:8px;width:20px;height:20px;line-height:18px;text-align:center;border-radius:50%;background:#a11a1a;color:#fff;font-size:15px;font-weight:700}.thm-pen{background:#b88a1b;font-size:12px}' +
    '.thm-tools{position:absolute;top:8px;right:8px;z-index:6;display:flex;gap:6px}' +
    '.thm-tools button{font:inherit;font-size:12px;font-weight:600;padding:4px 11px;border-radius:999px;border:none;cursor:pointer;color:#fff;background:#6d1a26;box-shadow:0 2px 8px rgba(0,0,0,.25)}' +
    '.thm-tools button[data-act="del"]{background:#a11a1a}' +
    'dialog.thm{border:none;border-radius:16px;padding:22px;max-width:480px;width:92vw;background:#fdf6e3;color:#3b1a1f;box-shadow:0 20px 60px rgba(0,0,0,.4)}' +
    'dialog.thm::backdrop{background:rgba(0,0,0,.55)}' +
    'dialog.thm h3{margin:0 0 12px;color:#6d1a26}' +
    'dialog.thm label{display:block;margin:10px 0 0;font-size:13px;font-weight:600}' +
    'dialog.thm input[type=text],dialog.thm input[type=number],dialog.thm select,dialog.thm textarea{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px 11px;border:1px solid #c9b78a;border-radius:9px;font:inherit;background:#fff;color:#3b1a1f}' +
    'dialog.thm textarea{min-height:70px;resize:vertical}' +
    'dialog.thm .row{display:flex;gap:10px}dialog.thm .row>*{flex:1}' +
    'dialog.thm .chk{display:flex;align-items:center;gap:8px;font-weight:600}' +
    'dialog.thm .chk input{width:auto;margin:0}' +
    'dialog.thm .acts{display:flex;justify-content:flex-end;gap:10px;margin-top:16px}' +
    'dialog.thm .err{color:#a11a1a;font-size:13px;min-height:18px;margin-top:8px}' +
    'dialog.thm .pv{margin-top:8px;max-height:110px;border-radius:8px;display:none}';
  document.head.appendChild(css);

  /* ---------- Toolbar + buttons on categories and dishes ---------- */
  function ensureBar() {
    if (bar) return bar;
    var catsEl = document.getElementById('cats');
    if (!catsEl) return null;
    bar = el('div', { id: 'thm-bar' },
      '<b>Admin: menu tools</b>' +
      '<button type="button" class="thm-btn" data-a="dish">+ Add dish</button>' +
      '<button type="button" class="thm-btn" data-a="cat">+ Add category</button>' +
      '<button type="button" class="thm-btn" data-a="texts">Edit menu texts</button>' +
      '<button type="button" class="thm-btn alt" data-a="reset">Reset to original menu</button>' +
      '<span id="thm-msg" role="status"></span>');
    catsEl.parentNode.insertBefore(bar, catsEl);
    msgEl = bar.querySelector('#thm-msg');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-a]'); if (!b) return;
      if (b.dataset.a === 'dish') openDish(null);
      if (b.dataset.a === 'cat') openCat(null);
      if (b.dataset.a === 'texts') openTexts();
      if (b.dataset.a === 'reset') resetMenu();
    });
    return bar;
  }

  function refresh() {
    var b = ensureBar();
    if (b) b.style.display = isAdmin ? '' : 'none';
    decorate();
  }

  function decorate() {
    var catsEl = document.getElementById('cats'), grid = document.getElementById('mg');
    if (catsEl) catsEl.querySelectorAll('.thm-x,.thm-pen').forEach(function (x) { x.remove(); });
    if (grid) grid.querySelectorAll('.thm-tools').forEach(function (x) { x.remove(); });
    if (!isAdmin) return;

    if (catsEl) catsEl.querySelectorAll('button.cat').forEach(function (btn) {
      var k = btn.getAttribute('data-k');
      if (!k || k === 'all') return;
      var x = el('span', { 'class': 'thm-x', title: 'Delete this category', role: 'button', 'aria-label': 'Delete category' }, '&times;');
      x.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); deleteCategory(k); });
      var pen = el('span', { 'class': 'thm-pen', title: 'Edit this category', role: 'button', 'aria-label': 'Edit category' }, '&#9998;');
      pen.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); openCat(k); });
      btn.appendChild(pen);
      btn.appendChild(x);
    });

    if (grid) grid.querySelectorAll('.mi').forEach(function (card) {
      var pic = card.querySelector('.mi-pic') || card;
      var id = card.getAttribute('data-id');
      var tools = el('div', { 'class': 'thm-tools' },
        '<button type="button" data-act="edit">Edit</button><button type="button" data-act="del">Delete</button>');
      tools.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        e.stopPropagation(); e.preventDefault();
        if (b.dataset.act === 'edit') openDish(id); else deleteDish(id);
      });
      pic.appendChild(tools);
    });
  }

  /* ---------- Dishes ---------- */
  function ensureDishDlg() {
    if (dishDlg) return dishDlg;
    dishDlg = el('dialog', { 'class': 'thm', id: 'thm-dish-dlg' },
      '<form id="thm-dish-form" novalidate>' +
      '<h3 id="thm-dish-title">Add dish</h3>' +
      '<label>Dish name<input type="text" name="n" maxlength="80" required></label>' +
      '<div class="row"><label>Price (Rs)<input type="number" name="p" min="0" step="1" required></label>' +
      '<label>Spice<select name="sp"><option value="">None</option><option>Mild</option><option>Medium</option><option>Hot</option></select></label></div>' +
      '<label>Category<select name="c"></select></label>' +
      '<label>Description<textarea name="d" maxlength="400"></textarea></label>' +
      '<label>Picture address<input type="text" name="img" placeholder="images/Chicken Tikka.jpg  or  https://..."></label>' +
      '<label>...or upload a picture<input type="file" name="file" accept="image/*"></label>' +
      '<img class="pv" alt="Preview">' +
      '<label class="chk"><input type="checkbox" name="s"> Chef\u2019s special</label>' +
      '<p class="err" role="alert"></p>' +
      '<div class="acts"><button type="button" class="thm-btn alt" data-x="cancel">Cancel</button>' +
      '<button type="submit" class="thm-btn">Save dish</button></div></form>');
    document.body.appendChild(dishDlg);
    var f = dishDlg.querySelector('form');
    var pv = dishDlg.querySelector('.pv');
    function preview() {
      var v = f.elements.img.value.trim();
      if (v) { pv.src = T.imgSrc(v); pv.style.display = 'block'; } else { pv.style.display = 'none'; }
    }
    f.elements.img.addEventListener('input', preview);
    f.elements.file.addEventListener('change', function () {
      var file = f.elements.file.files[0]; if (!file) return;
      var err = dishDlg.querySelector('.err'); err.textContent = 'Uploading picture...';
      var fd = new FormData(); fd.append('image', file);
      call('/api/upload', { method: 'POST', body: fd }).then(function (j) {
        f.elements.img.value = j.url; err.textContent = ''; preview();
      }).catch(function (e) { err.textContent = e.message; });
    });
    dishDlg.querySelector('[data-x="cancel"]').addEventListener('click', function () { dishDlg.close(); });
    f.addEventListener('submit', onDishSubmit);
    return dishDlg;
  }

  function openDish(id) {
    var dlg = ensureDishDlg(), f = dlg.querySelector('form');
    var cats = T.getCats();
    if (!cats.length) { say('Add a category first.', true); return; }
    editingId = id;
    f.reset();
    dlg.querySelector('.err').textContent = '';
    f.elements.c.innerHTML = cats.map(function (c) { return '<option value="' + T.esc(c.k) + '">' + T.esc(c.t) + '</option>'; }).join('');
    var d = id ? T.getDishes().filter(function (x) { return x.id === id; })[0] : null;
    dlg.querySelector('#thm-dish-title').textContent = d ? 'Edit dish' : 'Add dish';
    if (d) {
      f.elements.n.value = d.n; f.elements.p.value = d.p; f.elements.sp.value = d.sp || '';
      f.elements.c.value = d.c; f.elements.d.value = d.d || ''; f.elements.img.value = d.img || '';
      f.elements.s.checked = !!d.s;
    }
    f.elements.img.dispatchEvent(new Event('input'));
    dlg.showModal();
  }

  function onDishSubmit(e) {
    e.preventDefault();
    var f = e.target, err = dishDlg.querySelector('.err'), btn = f.querySelector('[type=submit]');
    var n = f.elements.n.value.trim(), p = Number(f.elements.p.value);
    if (!n) { err.textContent = 'Please enter the dish name.'; return; }
    if (f.elements.p.value === '' || !isFinite(p) || p < 0) { err.textContent = 'Please enter a valid price.'; return; }
    var dishes = T.getDishes();
    var item = {
      id: editingId || newId(), n: n, p: Math.round(p), c: f.elements.c.value,
      img: f.elements.img.value.trim(), sp: f.elements.sp.value,
      s: f.elements.s.checked ? 1 : 0, d: f.elements.d.value.trim()
    };
    if (editingId) {
      dishes = dishes.map(function (x) { return x.id === editingId ? item : x; });
    } else {
      dishes.push(item);
    }
    btn.disabled = true; err.textContent = '';
    saveMenu(T.getCats(), dishes).then(function () {
      dishDlg.close(); say(editingId ? 'Dish updated.' : 'Dish added.');
    }).catch(function (ex) { err.textContent = ex.message; }).then(function () { btn.disabled = false; });
  }

  function deleteDish(id) {
    var d = T.getDishes().filter(function (x) { return x.id === id; })[0]; if (!d) return;
    if (!confirm('Delete "' + d.n + '" from the menu?')) return;
    var rest = T.getDishes().filter(function (x) { return x.id !== id; });
    saveMenu(T.getCats(), rest).then(function () { say('Dish deleted.'); })
      .catch(function (ex) { say(ex.message, true); });
  }

  /* ---------- Categories ---------- */
  function ensureCatDlg() {
    if (catDlg) return catDlg;
    catDlg = el('dialog', { 'class': 'thm', id: 'thm-cat-dlg' },
      '<form id="thm-cat-form" novalidate><h3 id="thm-cat-title">Add category</h3>' +
      '<label>Category name<input type="text" name="t" maxlength="60" placeholder="e.g. Soups" required></label>' +
      '<label>Short description (optional)<input type="text" name="d" maxlength="200"></label>' +
      '<label>Serves (optional)<input type="text" name="sv" maxlength="40" placeholder="e.g. Serves 1\u20132"></label>' +
      '<p class="err" role="alert"></p>' +
      '<div class="acts"><button type="button" class="thm-btn alt" data-x="cancel">Cancel</button>' +
      '<button type="submit" class="thm-btn">Save category</button></div></form>');
    document.body.appendChild(catDlg);
    catDlg.querySelector('[data-x="cancel"]').addEventListener('click', function () { catDlg.close(); });
    catDlg.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, err = catDlg.querySelector('.err'), btn = f.querySelector('[type=submit]');
      var t = f.elements.t.value.trim();
      if (!t) { err.textContent = 'Please enter a category name.'; return; }
      var cats = T.getCats();
      if (cats.some(function (c) { return c.k !== editingCat && c.t.toLowerCase() === t.toLowerCase(); })) { err.textContent = 'That category already exists.'; return; }
      var desc = f.elements.d.value.trim() || 'Fresh from our kitchen.', sv = f.elements.sv.value.trim();
      if (editingCat) {
        cats = cats.map(function (c) { return c.k === editingCat ? { k: c.k, t: t, d: desc, sv: sv } : c; });
      } else {
        var k = slug(t), base = k, i = 2;
        while (cats.some(function (c) { return c.k === k; }) || k === 'all') k = base + '-' + (i++);
        cats.push({ k: k, t: t, d: desc, sv: sv });
      }
      btn.disabled = true; err.textContent = '';
      saveMenu(cats, T.getDishes()).then(function () { catDlg.close(); say(editingCat ? 'Category updated.' : 'Category added.'); })
        .catch(function (ex) { err.textContent = ex.message; }).then(function () { btn.disabled = false; });
    });
    return catDlg;
  }

  var editingCat = null;
  function openCat(k) {
    var dlg = ensureCatDlg(), f = dlg.querySelector('form');
    editingCat = k || null;
    f.reset();
    dlg.querySelector('.err').textContent = '';
    dlg.querySelector('#thm-cat-title').textContent = k ? 'Edit category' : 'Add category';
    if (k) {
      var c = T.getCats().filter(function (x) { return x.k === k; })[0];
      if (c) { f.elements.t.value = c.t; f.elements.d.value = c.d || ''; f.elements.sv.value = c.sv || ''; }
    }
    dlg.showModal();
  }

  /* ---------- Menu texts (headings, "Showing X of Y dishes", search box...) ---------- */
  var textDlg = null;
  function ensureTextDlg() {
    if (textDlg) return textDlg;
    textDlg = el('dialog', { 'class': 'thm', id: 'thm-text-dlg' },
      '<form id="thm-text-form" novalidate><h3>Edit menu texts</h3>' +
      '<label>Title when "All dishes" is selected<input type="text" name="allTitle" maxlength="200"></label>' +
      '<label>Description under that title<input type="text" name="allDesc" maxlength="200"></label>' +
      '<label>Count line<input type="text" name="results" maxlength="200"></label>' +
      '<label>Count line while searching<input type="text" name="resultsSearch" maxlength="200"></label>' +
      '<label>Message when nothing matches<input type="text" name="none" maxlength="200"></label>' +
      '<label>Search box hint<input type="text" name="placeholder" maxlength="200"></label>' +
      '<p style="font-size:12px;margin:8px 0 0">In the count lines, <b>{shown}</b> is the number of dishes showing, <b>{total}</b> the whole menu and <b>{q}</b> the word searched. Category titles and descriptions are changed with the pencil on each category.</p>' +
      '<p class="err" role="alert"></p>' +
      '<div class="acts"><button type="button" class="thm-btn alt" data-x="cancel">Cancel</button>' +
      '<button type="submit" class="thm-btn">Save texts</button></div></form>');
    document.body.appendChild(textDlg);
    textDlg.querySelector('[data-x="cancel"]').addEventListener('click', function () { textDlg.close(); });
    textDlg.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target, err = textDlg.querySelector('.err'), btn = f.querySelector('[type=submit]');
      var t = {};
      ['allTitle', 'allDesc', 'results', 'resultsSearch', 'none', 'placeholder'].forEach(function (k) { t[k] = f.elements[k].value.trim(); });
      btn.disabled = true; err.textContent = '';
      saveMenu(T.getCats(), T.getDishes(), t).then(function () { textDlg.close(); say('Texts saved.'); })
        .catch(function (ex) { err.textContent = ex.message; }).then(function () { btn.disabled = false; });
    });
    return textDlg;
  }
  function openTexts() {
    var dlg = ensureTextDlg(), f = dlg.querySelector('form'), t = T.getTexts();
    Object.keys(t).forEach(function (k) { if (f.elements[k]) f.elements[k].value = t[k]; });
    dlg.querySelector('.err').textContent = '';
    dlg.showModal();
  }

  function deleteCategory(k) {
    var cats = T.getCats(), dishes = T.getDishes();
    var cat = cats.filter(function (c) { return c.k === k; })[0]; if (!cat) return;
    var inside = dishes.filter(function (d) { return d.c === k; });
    var msg = 'Delete the category "' + cat.t + '"?';
    if (inside.length) msg += '\n\nIts ' + inside.length + ' dish(es) will not be deleted; they move to a category called "Other".';
    if (!confirm(msg)) return;
    cats = cats.filter(function (c) { return c.k !== k; });
    if (inside.length) {
      var other = cats.filter(function (c) { return c.k === 'other'; })[0];
      if (!other) cats.push({ k: 'other', t: 'Other', d: 'More from our kitchen.', sv: '' });
      dishes = dishes.map(function (d) { if (d.c === k) d.c = 'other'; return d; });
    }
    saveMenu(cats, dishes).then(function () { say('Category deleted.'); })
      .catch(function (ex) { say(ex.message, true); });
  }

  function resetMenu() {
    if (!confirm('Replace the whole menu with the original 50-dish menu? Your added dishes and categories will be removed.')) return;
    var d = T.defaults();
    saveMenu(d.categories, d.dishes, d.texts).then(function () { say('Menu reset to the original.'); })
      .catch(function (ex) { say(ex.message, true); });
  }

  /* ---------- Start ---------- */
  T.onRender(decorate);
  window.addEventListener('th-admin-change', checkSession);
  checkSession();
})();
