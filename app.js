'use strict';
const $ = s => document.querySelector(s);
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]));
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();

const ICONS = {
 clip:'M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9',
 package:'M12 2.5 21 7.5v9L12 22l-9-5.5v-9L12 2.5ZM3 7.5l9 5 9-5m-9 5V22M7.5 5l9 5',
 file:'M14 2.5H6q-2 0-2 2v15Q4 22 6 22h12q2 0 2-2V8.5Zm0 0v6h6M8 12h8m-8 4h6M8 8h2',
 flag:'M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
 calendar:'M3 8h18M7 2v4m10-4v4M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM7 12h1m3 0h1m3 0h1m-9 4h1m3 0h1',
 mail:'M4.5 4.5h15q2.5 0 2.5 2.5v10q0 2.5-2.5 2.5h-15Q2 19.5 2 17V7q0-2.5 2.5-2.5ZM3 6l9 7 9-7',
 table:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Zm-2 6h18m-18 6h18M10 9v12',
 chart:'M3 3v18h18m-13-5v-5m5 5V5m5 11V8',
 contract:'M19 9V5q0-2-2-2H6Q4 3 4 5v14q0 2 2 2h4M8 8h7m-7 4h4m-4 4h1m3 5 3.5-.5L22 14l-3-3-6.5 6.5Z',
 slides:'M3 3h18M4 3v13h16V3M12 16v3m-4 2 4-2 4 2M7 12l3-3 3 2 4-4',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
 user:'M16 21v-2q0-4-4-4H6q-4 0-4 4v2m11-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-3q5 3 0 7m2 4q4 0 4 5',
 bot:'M12 3v4M9 3h3M6 7h12q2 0 2 2v9q0 2-2 2H6q-2 0-2-2V9q0-2 2-2Zm-2 5H2m20 0h-2M9 12v2m6-2v2m-5 3h4',
 notes:'M8 4H6Q4 4 4 6v14q0 2 2 2h12q2 0 2-2V6q0-2-2-2h-2M8 2h8v4H8zM8 11h8m-8 5h6',
 megaphone:'M3 9v6h6l11 5V4L9 9H3Zm6 0v6m-4 0 2 6h3l-2-6',
 edit:'M3 17l-1 5 5-1L21 7q2-2 0-4t-4 0ZM14 6l4 4M13 21h8',
 messages:'M4 4h12q2 0 2 2v7q0 2-2 2H8l-5 4V6q0-2 1-2Zm18 5v13l-5-3h-6',
 function:'M18 4q-6-5-7 3L9 17q-1 7-7 3M5 10h10m0 5 6 6m-6 0 6-6',
 layers:'M12 2 2 7l10 5 10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 image:'M3 3h18v18H3ZM3 18l6-6 4 4 3-3 5 5m-4-10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 video:'M2 5h14v14H2zM16 10l6-4v12l-6-4',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20',
 check:'M5 12l4 4 10-11',
 x:'M6 6l12 12M6 18 18 6',
 copy:'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM4 16q-2 0-2-2V4q0-2 2-2h10q2 0 2 2',
 download:'M12 3v12m-5-5 5 5 5-5M3 16v3q0 2 2 2h14q2 0 2-2v-3'
};
const icon = k => `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[k]}"/></svg>`;
const tile = (k, [bg, fg]) => `<span class="tile" style="background:${bg};color:${fg}">${icon(k)}</span>`;

const groupOf = Object.fromEntries(GROUPS.map(g => [g.id, g]));
const jobOf = Object.fromEntries(PROMPTS.map(p => [p.id, p]));
// SKILL_FILES chỉ có trong bản HTML một tệp.
const skillUrl = file => (typeof SKILL_FILES === 'undefined' ? 'skills/' + file : SKILL_FILES[file]);

for (const p of PROMPTS) {
  // Ô chữ viết gọn là [tên, ví dụ]. Ô chọn có thêm type và options.
  p.fields = p.fields.map(f => Array.isArray(f) ? {name: f[0], sample: f[1]} : f);
  const g = groupOf[p.group];
  p.main = fold([p.title, p.desc, p.keywords || ''].join(' '));
  p.key = fold([p.main, g.label, g.keywords, p.task, ...p.fields.map(f => f.name)].join(' '));
}

/* Trang chọn công việc */
let group = 'all';
const search = $('#search');

function findJobs() {
  const phrase = fold(search.value), words = phrase.split(' ').filter(Boolean);
  let rows = PROMPTS.filter(p => (group === 'all' || p.group === group) && words.every(w => p.key.includes(w)));
  if (words.length > 1 && rows.some(p => p.key.includes(phrase))) rows = rows.filter(p => p.key.includes(phrase));
  const score = p => words.reduce((n, w) => n + (fold(p.title).includes(w) ? 5 : p.main.includes(w) ? 2 : 0), 0);
  return words.length ? rows.sort((a, b) => score(b) - score(a)) : rows;
}

const card = p => `<a class="card" href="#${p.id}">${tile(p.icon, groupOf[p.group].color)}<span><b>${p.title}</b><small>${p.desc}</small></span></a>`;

function renderHome() {
  $('#groups').innerHTML = [{id: 'all', label: 'Tất cả'}, ...GROUPS]
    .map(g => `<button data-group="${g.id}" aria-pressed="${g.id === group}">${g.label}</button>`).join('');
  const rows = findJobs();
  if (!rows.length) $('#list').innerHTML = '<p class="empty">Chưa có công việc này. Hãy thử từ khóa ngắn hơn.</p>';
  else if (search.value.trim()) $('#list').innerHTML = `<div class="grid">${rows.map(card).join('')}</div>`;
  else $('#list').innerHTML = GROUPS.filter(g => rows.some(p => p.group === g.id))
    .map(g => `<h2>${g.label}</h2><div class="grid">${rows.filter(p => p.group === g.id).map(card).join('')}</div>`).join('');
}

/* Trang tạo prompt */
const drafts = {}; // Chỉ giữ trong lúc mở trang, không lưu lại.

const blank = f => f.options ? f.options.flatMap((o, i) => o[2] ? [i] : []) : '';

function fieldText(f, v = blank(f)) {
  if (f.options) return v.map(i => (f.type === 'checkbox' ? '- ' : '') + f.options[i][1]).join('\n') || `[${f.name}]`;
  return v.trim() || f.optional || `[${f.name}]`;
}

function makePrompt(p, values = []) {
  if (p.template) return p.template.replace(/\{(\d)\}/g, (_, i) => fieldText(p.fields[i], values[i]));
  const info = p.fields.map((f, i) => `- ${f.name} — ${fieldText(f, values[i])}`).join('\n');
  return p.task + '\n\nThông tin sử dụng\n' + info + '\n\n'
    + (p.attach ? 'Nếu có tệp đính kèm, hãy đọc tệp trước khi làm. Với tệp mẫu, chỉ theo bố cục và cách viết, không lấy lại tên, ngày hay số liệu cũ. Với tệp dữ liệu, dùng để bổ sung những mục còn trống và ghi rõ lấy từ tệp nào.\n\n' : '')
    + (p.group === 'dang' ? 'Chỉ xử lý mẫu trống công khai hoặc dữ liệu giả định, không yêu cầu tài liệu nội bộ. ' : '')
    + 'Nếu còn chỗ trống hoặc thiếu thông tin ảnh hưởng đến kết quả, hãy hỏi lại. Không tự đặt số liệu, tên người hoặc nguồn. Trả lời bằng tiếng Việt.';
}

function fieldInput(f, i) {
  if (f.options) return `<fieldset data-i="${i}"><legend>${f.name}</legend>${f.options.map((o, k) => `<label class="opt"><input type="${f.type}" name="f${i}" value="${k}">${o[0]}</label>`).join('')}</fieldset>`;
  return `<label for="f${i}">${f.name}${f.optional ? ' (không bắt buộc)' : ''}</label><textarea id="f${i}" data-i="${i}" rows="2" autocomplete="off" placeholder="Ví dụ: ${esc(f.sample)}"></textarea>`;
}

function renderJob(p) {
  const g = groupOf[p.group], values = drafts[p.id] ||= p.fields.map(blank);
  $('#job').innerHTML = `
    <a class="back" href="#">← Tất cả công việc</a>
    <div class="title">${tile(p.icon, g.color)}<div><h1 tabindex="-1">${p.title}</h1><p>${p.desc}</p></div></div>
    <div class="steps">
      <section class="panel">
        <div class="row"><h2>1. Điền thông tin</h2><button class="link" id="example"></button></div>
        ${p.fields.map(fieldInput).join('')}
        <p class="note">${p.group === 'dang' ? 'Chỉ dùng mẫu công khai hoặc tình huống giả định.' : 'Không nhập hoặc đính kèm thông tin mật, dữ liệu cá nhân.'}</p>
      </section>
      <div class="side">
        <section class="panel">
          <div class="row"><h2>2. Sao chép prompt</h2><button class="btn" id="copyPrompt">${icon('copy')}Sao chép</button></div>
          ${p.attach ? `<p class="attach">${icon('clip')}<span>${p.mustAttach ? `Cần đính kèm <b>${p.attach}</b> khi gửi prompt cho AI.` : `Nếu có thể, hãy đính kèm thêm <b>${p.attach}</b> khi gửi prompt để AI làm tốt hơn.`}</span></p>` : ''}
          <div class="prompt" id="prompt" tabindex="0"></div>
        </section>
        ${p.template ? '' : `<section class="panel">
          <h2>3. Dùng cùng Skill</h2>
          <p class="skill">${g.skill.title}</p>
          <div class="actions"><a class="btn" href="${skillUrl(g.skill.file)}" download="${g.skill.file}">${icon('download')}Tải Skill</a><button class="btn light" id="copySkill">${icon('copy')}Sao chép nội dung</button></div>
          <a class="link" href="#tao-skill">Tạo Skill riêng từ tệp mẫu của đơn vị</a>
        </section>`}
      </div>
    </div>`;

  const inputs = [...$('#job').querySelectorAll('[data-i]')], example = $('#example');
  const filled = () => p.fields.some((f, i) => !f.options && values[i].trim());
  // Đưa giá trị đang có lên các ô.
  const show = () => inputs.forEach((el, i) => {
    if (p.fields[i].options) el.querySelectorAll('input').forEach((c, k) => { c.checked = values[i].includes(k); });
    else el.value = values[i];
  });
  const update = () => {
    inputs.forEach((el, i) => {
      if (p.fields[i].options) values[i] = [...el.querySelectorAll('input:checked')].map(c => +c.value);
      else { values[i] = el.value; el.style.height = 'auto'; el.style.height = el.scrollHeight + 2 + 'px'; }
    });
    // Đánh dấu những chỗ chưa điền.
    let html = esc(makePrompt(p, values));
    const before = p.template ? '\n' : '— ';
    p.fields.forEach((f, i) => { const slot = `[${f.name}]`; if (fieldText(f, values[i]) === slot) html = html.replace(before + esc(slot), () => `${before}<mark>${esc(slot)}</mark>`); });
    $('#prompt').innerHTML = html;
    example.textContent = filled() ? 'Xóa hết' : 'Điền ví dụ';
  };
  inputs.forEach(el => { el.oninput = update; });
  example.onclick = () => {
    const clear = filled();
    p.fields.forEach((f, i) => { if (clear) values[i] = blank(f); else if (!f.options) values[i] = f.sample; });
    show(); update();
  };
  $('#copyPrompt').onclick = () => copy(makePrompt(p, values), p.mustAttach ? 'Đã sao chép. Nhớ đính kèm tệp khi gửi cho AI.' : 'Đã sao chép prompt');
  if (!p.template) $('#copySkill').onclick = () => copy(g.skill.text, 'Đã sao chép nội dung Skill');
  show();
  update();
}

async function copy(text, done) {
  let ok = true;
  try { await navigator.clipboard.writeText(text); } catch {
    const t = document.createElement('textarea'), focus = document.activeElement;
    t.value = text; t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.append(t); t.select();
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    t.remove(); focus?.focus({preventScroll: true});
  }
  toast(ok ? done : 'Trình duyệt đang chặn sao chép. Hãy bôi đen nội dung rồi nhấn Ctrl+C.');
}
let timer;
function toast(text) { const t = $('#toast'); t.textContent = text; t.hidden = false; clearTimeout(timer); timer = setTimeout(() => { t.hidden = true; }, 2500); }

/* Chuyển trang theo địa chỉ, nên nút Quay lại của trình duyệt vẫn dùng được. */
let homeScroll = 0;
function route() {
  const p = jobOf[location.hash.slice(1)];
  $('#toast').hidden = true;
  if (p && !$('#home').hidden) homeScroll = scrollY;
  $('#home').hidden = !!p; $('#job').hidden = !p;
  document.title = (p ? p.title + ' · ' : '') + 'Sổ tay AI văn phòng';
  if (p) { renderJob(p); scrollTo(0, 0); $('#job h1').focus({preventScroll: true}); }
  else { $('#job').replaceChildren(); scrollTo(0, homeScroll); }
}

document.querySelectorAll('[data-icon]').forEach(e => { e.outerHTML = icon(e.dataset.icon); });
document.querySelectorAll('[data-skill]').forEach(e => { e.href = skillUrl(e.dataset.skill); });
search.oninput = () => { group = 'all'; renderHome(); };
$('#groups').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  group = b.dataset.group; search.value = ''; renderHome();
  $('#groups [aria-pressed=true]').focus({preventScroll: true});
};
addEventListener('hashchange', route);
renderHome(); route();
