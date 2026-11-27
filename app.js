/* Mira — landing page. Todos os projetos, pessoas, datas e números abaixo são exemplos. */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // datas sempre relativas a hoje, para o exemplo nunca parecer velho
  const fmt = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return String(d.getDate()).padStart(2, '0') + ' ' + MES[d.getMonth()]; };
  const hhmm = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  /* ---------- ícones (traço 1.75, grade 24, cantos arredondados, como no Torneza) ---------- */
  const P = {
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 19c.6-3.3 3.1-5 6.5-5s5.9 1.7 6.5 5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14.2c2.4.2 4 1.6 4.5 4.3"/>',
    tasks: '<path d="M9.5 6.5H20M9.5 12H20M9.5 17.5H20"/><path d="m3.5 6.5 1.4 1.4 2.4-2.8M3.5 12l1.4 1.4 2.4-2.8M3.5 17.5l1.4 1.4 2.4-2.8"/>',
    chat: '<path d="M4 5.5h16V16H9.5L5.5 19.5V16H4z"/>',
    chart: '<path d="M5 20v-8M12 20V5M19 20v-5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    alert: '<path d="M12 4 3 19.5h18z"/><path d="M12 10v4M12 17v.01"/>',
    dashed: '<circle cx="12" cy="12" r="7.5" stroke-dasharray="3 3.2"/>',
    pencil: '<path d="m4 20 1-4.5L16 4.5a2 2 0 0 1 3 3L8.5 18.5z"/><path d="m14.5 6 3.5 3.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
  };
  const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
  const live = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle class="live-ring" cx="12" cy="12" r="9" fill="currentColor"/><circle cx="12" cy="12" r="4.5" fill="currentColor"/></svg>';
  const bars = (n) => `<svg viewBox="0 0 16 16" aria-hidden="true"><rect class="${n < 1 ? 'off' : ''}" x="2" y="9" width="3" height="5" rx="1"/><rect class="${n < 2 ? 'off' : ''}" x="6.5" y="6" width="3" height="8" rx="1"/><rect class="${n < 3 ? 'off' : ''}" x="11" y="3" width="3" height="11" rx="1"/></svg>`;
  const icon = (n) => (n === 'live' ? live : ico(n));

  /* ---------- dados de exemplo ---------- */
  const WHO = {
    marina: { name: 'Marina Alves', ini: 'MA', mail: 'marina@exemplo.com', admin: true },
    davi: { name: 'Davi Souza', ini: 'DS', mail: 'davi@exemplo.com' },
    lia: { name: 'Lia Fontes', ini: 'LF', mail: 'lia@exemplo.com' },
    caio: { name: 'Caio Mendes', ini: 'CM', mail: 'caio@exemplo.com' },
  };
  const REGISTERED = {
    'ana@exemplo.com': { name: 'Ana Paula Ramos', ini: 'AR' },
    'bruno@exemplo.com': { name: 'Bruno Teixeira', ini: 'BT' },
  };
  const ST = {
    pendente: { label: 'Pendente', icon: 'dashed', next: 'andamento', act: 'Iniciar' },
    andamento: { label: 'Em andamento', icon: 'live', next: 'concluida', act: 'Concluir' },
    concluida: { label: 'Concluída', icon: 'check', next: 'andamento', act: 'Reabrir' },
  };
  const PR = { alta: { label: 'Alta', n: 3 }, media: { label: 'Média', n: 2 }, baixa: { label: 'Baixa', n: 1 } };
  const SEED = [
    { id: 't1', title: 'Integrar o gateway de pagamento', status: 'concluida', prio: 'alta', due: -4, who: ['marina', 'davi'] },
    { id: 't2', title: 'Cadastrar o catálogo de produtos', status: 'concluida', prio: 'alta', due: -6, who: ['davi'] },
    { id: 't3', title: 'Fluxo de checkout', status: 'andamento', prio: 'alta', due: 3, who: ['marina'] },
    { id: 't4', title: 'Cálculo de frete e prazos', status: 'andamento', prio: 'media', due: 6, who: ['lia', 'caio'] },
    { id: 't5', title: 'Revisar as páginas de produto', status: 'pendente', prio: 'media', due: -1, who: ['davi'] },
    { id: 't6', title: 'Configurar e-mails de pedido', status: 'pendente', prio: 'alta', due: 12, who: ['marina', 'lia'] },
    { id: 't7', title: 'Publicar a política de trocas', status: 'pendente', prio: 'baixa', due: 16, who: ['caio'] },
  ];
  const isLate = (t) => t.due < 0 && t.status !== 'concluida';
  const byDue = (a, b) => a.due - b.due;
  const tag = (cls, i, text) => `<span class="tag ${cls}">${icon(i)}${text}</span>`;
  const stTag = (s) => tag('tag--' + s, ST[s].icon, ST[s].label);
  const av = (k, extra = '') => `<span class="av ${extra}" title="${esc(WHO[k].name)}"><span aria-hidden="true">${WHO[k].ini}</span><span class="vh">${esc(WHO[k].name)}</span></span>`;
  const avs = (list) => `<span class="avs">${list.map((k) => av(k)).join('')}</span>`;
  const prio = (p) => `<span class="prio prio--${p}">${bars(PR[p].n)}${PR[p].label}</span>`;
  const due = (t) => (isLate(t)
    ? `<span class="due due--late">${ico('alert')}<span class="vh">Atrasada, prazo </span>${fmt(t.due)}</span>`
    : `<span class="due">${fmt(t.due)}</span>`);
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  /* ======================================================================
     1. Quadro do hero: mover uma tarefa registra no histórico
     ====================================================================== */
  const state = {
    tasks: SEED.map((t) => ({ ...t, who: [...t.who] })),
    hist: [
      { who: 'Davi', ini: 'DS', tid: 't6', text: 'alterou o prazo de <b>“Configurar e-mails de pedido”</b>', detail: `De ${fmt(9)} para ${fmt(12)}`, when: 'ontem 18:40' },
      { who: 'Lia', ini: 'LF', tid: 't4', text: 'adicionou Caio como responsável de <b>“Cálculo de frete e prazos”</b>', when: 'ontem 16:05' },
      { who: 'Marina', ini: 'MA', tid: 't3', text: 'alterou a prioridade de <b>“Fluxo de checkout”</b>', detail: 'De Média para Alta', when: 'há 2 dias' },
      { who: 'Davi', ini: 'DS', tid: 't2', text: 'alterou o status de <b>“Cadastrar o catálogo de produtos”</b>', detail: 'De Em andamento para Concluída', when: 'há 3 dias' },
      { who: 'Marina', ini: 'MA', tid: 't6', text: 'criou <b>“Configurar e-mails de pedido”</b>', when: 'há 5 dias' },
    ],
    fresh: null,
    touched: false,
    filter: null,
  };

  const board = $('#board');
  const segEl = $('#col-seg');

  const card = (t, i = 0) => `<li class="card${t.id === state.fresh ? ' is-fresh' : ''}" draggable="true" data-id="${t.id}" style="--i:${i}">
      <p class="card-title">${esc(t.title)}</p>
      <div class="card-meta">${prio(t.prio)}${due(t)}</div>
      <div class="card-foot">${avs(t.who)}<button class="move" type="button" data-id="${t.id}" aria-label="${ST[t.status].act} “${esc(t.title)}”">${ST[t.status].act}</button></div>
    </li>`;

  const histItem = (h, i = 0) => `<li class="hist-item${h.fresh ? ' is-new' : ''}"${h.tid ? ` data-tid="${h.tid}"` : ''} style="--i:${i}">
      <span class="av" aria-hidden="true">${esc(h.ini)}</span>
      <div><p class="hist-text"><b>${esc(h.who)}</b> ${h.text}</p>${h.detail ? `<p class="hist-detail">${h.detail}</p>` : ''}
      <time class="hist-time">${h.fresh ? 'agora' : esc(h.when)}</time></div>
    </li>`;

  function renderBoard() {
    const total = state.tasks.length;
    const done = state.tasks.filter((t) => t.status === 'concluida').length;
    const late = state.tasks.filter(isLate).length;
    const shown = state.filter ? state.tasks.filter((t) => t.who.includes(state.filter)) : state.tasks;
    const emptyMsg = state.filter
      ? `Nenhuma tarefa de ${esc(WHO[state.filter].name.split(' ')[0])} aqui.`
      : 'Nenhuma tarefa aqui. Arraste um cartão ou use o botão de um cartão.';
    Object.keys(ST).forEach((s) => {
      const list = shown.filter((t) => t.status === s).sort(byDue);
      $(`.col[data-col="${s}"] .cards`).innerHTML = list.length
        ? list.map(card).join('')
        : `<li class="card-empty">${emptyMsg}</li>`;
      $(`.col[data-col="${s}"] .col-count`).textContent = list.length;
      $(`#seg-${s} .n`).textContent = list.length;
    });
    const p = pct(done, total);
    $('#done').textContent = done;
    $('#total').textContent = total;
    $('#pct').textContent = p + '%';
    $('#fill').style.width = p + '%';
    $('#now').style.left = p + '%';
    $('#late-tag').hidden = late === 0;
    $('#late-n').textContent = late + (late === 1 ? ' atrasada' : ' atrasadas');
    $('#hist-list').innerHTML = state.hist.map(histItem).join('');
    $('#hist-count').textContent = state.hist.length + ' registros';
  }

  function setActiveCol(s) {
    $$('button', segEl).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.col === s)));
    $$('.col', board).forEach((c) => c.classList.toggle('is-active', c.dataset.col === s));
  }

  function move(id, to, actor) {
    const t = state.tasks.find((x) => x.id === id);
    if (!t || t.status === to) return;
    const from = t.status;
    t.status = to;
    state.fresh = id;
    state.hist.forEach((h) => { h.fresh = false; });
    state.hist.unshift({
      who: actor ? actor.name.split(' ')[0] : 'Você',
      ini: actor ? actor.ini : 'VC',
      tid: id,
      text: `alterou o status de <b>“${esc(t.title)}”</b>`,
      detail: `De ${ST[from].label} para ${ST[to].label}`,
      when: hhmm(),
      fresh: true,
    });
    state.hist.length = Math.min(state.hist.length, 20);
    if (getComputedStyle(segEl).display !== 'none') setActiveCol(to);
    renderBoard();
    if (!actor) $('#live').textContent = `“${t.title}” movida para ${ST[to].label}.`;
  }

  board.addEventListener('click', (e) => {
    const b = e.target.closest('.move');
    if (!b) return;
    state.touched = true;
    const t = state.tasks.find((x) => x.id === b.dataset.id);
    move(t.id, ST[t.status].next);
    const again = $(`.move[data-id="${t.id}"]`, board);
    if (again && again.offsetParent) again.focus();
  });
  segEl.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) setActiveCol(b.dataset.col);
  });

  const colsEl = $('.cols', board);
  colsEl.addEventListener('dragstart', (e) => {
    const c = e.target.closest('.card');
    if (!c) return;
    e.dataTransfer.setData('text/plain', c.dataset.id);
    e.dataTransfer.effectAllowed = 'move';
    c.classList.add('is-drag');
  });
  colsEl.addEventListener('dragend', () => {
    $$('.is-drag', colsEl).forEach((x) => x.classList.remove('is-drag'));
    $$('.col', colsEl).forEach((c) => c.classList.remove('is-over'));
  });
  colsEl.addEventListener('dragover', (e) => {
    const col = e.target.closest('.col');
    if (!col) return;
    e.preventDefault();
    $$('.col', colsEl).forEach((c) => c.classList.toggle('is-over', c === col));
  });
  colsEl.addEventListener('drop', (e) => {
    const col = e.target.closest('.col');
    if (!col) return;
    e.preventDefault();
    state.touched = true;
    move(e.dataTransfer.getData('text/plain'), col.dataset.col);
  });

  setActiveCol('andamento');
  renderBoard();

  /* ---- filtro por pessoa: "Visualização por participante" ---- */
  const peopleEl = $('.avs--pick', board);
  const hint = $('#filter-hint');
  const live2 = $('#live');
  function paintFilter() {
    $$('.av-btn', peopleEl).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.who === state.filter)));
    hint.hidden = !state.filter;
    if (state.filter) $('#filter-text').textContent = `Mostrando as tarefas de ${WHO[state.filter].name}.`;
  }
  function setFilter(k) {
    state.filter = state.filter === k ? null : k;
    paintFilter();
    renderBoard();
    live2.textContent = state.filter ? `Mostrando só as tarefas de ${WHO[state.filter].name}.` : 'Mostrando todas as tarefas.';
  }
  peopleEl.addEventListener('click', (e) => {
    const b = e.target.closest('.av-btn');
    if (!b) return;
    state.touched = true;
    setFilter(b.dataset.who);
  });
  $('#filter-clear').addEventListener('click', () => {
    setFilter(state.filter);
    $('.av-btn', peopleEl).focus();
  });

  /* ---- nova tarefa, com as regras do enunciado: título, prazo não anterior a hoje, ao menos um responsável ---- */
  const form = $('#task-form');
  const newBtn = $('#new-task');
  const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const showErr = (input, errEl, text) => {
    errEl.hidden = !text;
    errEl.textContent = text || '';
    if (input) input.setAttribute('aria-invalid', String(Boolean(text)));
  };
  const clearErrs = () => {
    showErr($('#nt-title', form), $('#nt-title-err', form), '');
    showErr($('#nt-due', form), $('#nt-due-err', form), '');
    showErr(null, $('#nt-who-err', form), '');
  };
  function openForm() {
    const now = new Date();
    const week = new Date(now);
    week.setDate(week.getDate() + 7);
    const dueEl = $('#nt-due', form);
    dueEl.min = isoDay(now);
    dueEl.value = isoDay(week);
    form.hidden = false;
    newBtn.setAttribute('aria-expanded', 'true');
    $('#nt-title', form).focus();
  }
  function closeForm(returnFocus) {
    form.hidden = true;
    newBtn.setAttribute('aria-expanded', 'false');
    form.reset();
    $$('.chip-pick', form).forEach((l) => l.classList.remove('is-on'));
    clearErrs();
    if (returnFocus) newBtn.focus();
  }
  newBtn.addEventListener('click', () => (form.hidden ? openForm() : closeForm(true)));
  $('#task-cancel').addEventListener('click', () => closeForm(true));
  form.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); closeForm(true); }
  });
  form.addEventListener('change', (e) => {
    const l = e.target.closest('.chip-pick');
    if (l) l.classList.toggle('is-on', e.target.checked);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = $('#nt-title', form).value.trim();
    const dueVal = $('#nt-due', form).value;
    const who = $$('input[name="who"]:checked', form).map((i) => i.value);
    const prioVal = ($('input[name="prio"]:checked', form) || {}).value || 'media';
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    const off = dueVal ? Math.round((new Date(dueVal + 'T12:00:00') - today) / 86400000) : null;
    const eTitle = title ? '' : 'Digite um título para a tarefa.';
    const eDue = off === null ? 'Escolha o prazo da tarefa.' : off < 0 ? 'O prazo não pode ser anterior a hoje. Escolha uma data a partir de hoje.' : '';
    const eWho = who.length ? '' : 'Escolha pelo menos uma pessoa responsável.';
    showErr($('#nt-title', form), $('#nt-title-err', form), eTitle);
    showErr($('#nt-due', form), $('#nt-due-err', form), eDue);
    showErr(null, $('#nt-who-err', form), eWho);
    if (eTitle || eDue || eWho) {
      (eTitle ? $('#nt-title', form) : eDue ? $('#nt-due', form) : $('input[name="who"]', form)).focus();
      return;
    }
    state.touched = true;
    const t = { id: 'n' + Date.now(), title, status: 'pendente', prio: prioVal, due: off, who };
    state.tasks.push(t);
    state.fresh = t.id;
    state.hist.forEach((h) => { h.fresh = false; });
    state.hist.unshift({ who: 'Você', ini: 'VC', tid: t.id, text: `criou <b>“${esc(title)}”</b>`, detail: `Prioridade ${PR[prioVal].label}, prazo ${fmt(off)}`, when: hhmm(), fresh: true });
    state.hist.length = Math.min(state.hist.length, 20);
    if (state.filter && !who.includes(state.filter)) { state.filter = null; paintFilter(); }
    if (getComputedStyle(segEl).display !== 'none') setActiveCol('pendente');
    closeForm(false);
    renderBoard();
    live2.textContent = `Tarefa “${title}” criada em Pendente.`;
    const mv = $(`.move[data-id="${t.id}"]`, board);
    if (mv && mv.offsetParent) mv.focus();
  });

  /* ---- cartão e histórico se destacam juntos ---- */
  const linkOn = (id) => {
    $$('.is-linked', board).forEach((x) => x.classList.remove('is-linked'));
    if (id) $$(`.card[data-id="${id}"], .hist-item[data-tid="${id}"]`, board).forEach((x) => x.classList.add('is-linked'));
  };
  const linkId = (el) => {
    const c = el.closest('.card');
    if (c) return c.dataset.id;
    const h = el.closest('.hist-item');
    return h ? h.dataset.tid : null;
  };
  board.addEventListener('mouseover', (e) => linkOn(linkId(e.target)));
  board.addEventListener('mouseleave', () => linkOn(null));
  board.addEventListener('focusin', (e) => linkOn(linkId(e.target)));
  board.addEventListener('focusout', () => linkOn(null));

  // O único movimento por conta própria da página: uma tarefa é concluída quando o quadro entra na tela.
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      setTimeout(() => { if (!state.touched) move('t3', 'concluida', WHO.marina); }, 1400);
    }, { threshold: 0.3 });
    io.observe(board);
  }

  /* ======================================================================
     2. Explorador: o app em cinco áreas
     ====================================================================== */
  const projectTag = { andamento: stTag('andamento'), planejamento: tag('tag--planejamento', 'pencil', 'Planejamento'), concluido: tag('tag--concluida', 'check', 'Concluído') };
  const prog = (done, total) => `<div class="prog"><div class="progress-text"><span><b>${done}</b> de ${total} tarefas</span><span class="mono">${pct(done, total)}%</span></div><div class="track"><div class="track-fill" style="width:${pct(done, total)}%"></div></div></div>`;

  function mockPainel(el) {
    const projects = [
      { mark: 'EC', cls: 'mark--ink', name: 'Lançamento do e-commerce', role: 'Administradora', n: 4, st: 'andamento', done: 2, total: 7 },
      { mark: 'CF', cls: 'mark--lilac', name: 'Campanha de fim de ano', role: 'Membro', n: 6, st: 'planejamento', done: 0, total: 5 },
      { mark: 'PF', cls: 'mark--lime', name: 'Programa de fidelidade', role: 'Membro', n: 3, st: 'concluido', done: 6, total: 6 },
    ];
    const stats = [[3, 'Projetos'], [9, 'Tarefas atribuídas'], [4, 'Pendentes'], [5, 'Concluídas'], [1, 'Atrasadas', true]];
    el.innerHTML = `
      <dl class="stats">${stats.map(([n, l, w]) => `<div class="stat${w ? ' stat--warn' : ''}"><dt class="stat-l">${w ? ico('alert') : ''}${l}</dt><dd class="stat-n">${n}</dd></div>`).join('')}</dl>
      <div class="list" role="table" aria-label="Projetos recentes" style="--cols:minmax(0,1fr) 210px 150px">
        <div class="list-head" role="row"><span role="columnheader">Projetos recentes</span><span role="columnheader">Tarefas</span><span role="columnheader">Situação</span></div>
        ${projects.map((p) => `<div class="row" role="row">
          <div class="row-main row-cell" role="cell"><span class="mark ${p.cls}" aria-hidden="true">${p.mark}</span><span><span class="row-name">${esc(p.name)}</span><span class="row-meta"><span>${p.role}</span><span>${p.n} participantes</span></span></span></div>
          <div class="row-cell" role="cell">${prog(p.done, p.total)}</div>
          <div class="row-cell" role="cell">${projectTag[p.st]}</div>
        </div>`).join('')}
      </div>`;
  }

  function mockEquipe(el) {
    const members = ['marina', 'davi', 'lia', 'caio'];
    const counts = (k) => {
      const mine = SEED.filter((t) => t.who.includes(k));
      return { n: mine.length, done: mine.filter((t) => t.status === 'concluida').length };
    };
    el.innerHTML = `
      <div class="panel">
        <p class="panel-title">Lançamento do e-commerce</p>
        <dl class="facts">
          <div><dt>Administradora</dt><dd>Marina Alves</dd></div>
          <div><dt>Início</dt><dd class="mono">${fmt(-23)}</dd></div>
          <div><dt>Previsão de conclusão</dt><dd class="mono">${fmt(18)}</dd></div>
          <div><dt>Situação</dt><dd>${stTag('andamento')}</dd></div>
          <div><dt>Participantes</dt><dd id="members-n">4</dd></div>
        </dl>
      </div>
      <div class="list" id="members" role="table" aria-label="Participantes" style="--cols:minmax(0,1fr) 150px 150px 96px"></div>
      <form class="add panel" id="add-form" novalidate>
        <label for="add-mail">Adicionar pessoa pelo e-mail</label>
        <div class="add-row"><input id="add-mail" type="email" autocomplete="off" placeholder="nome@exemplo.com"><button class="btn btn--secondary" type="submit">${ico('plus')}Adicionar</button></div>
        <p class="msg" id="add-msg" aria-live="polite">No exemplo, ana@exemplo.com e bruno@exemplo.com já têm conta.</p>
      </form>`;
    const list = $('#members', el);
    const msg = $('#add-msg', el);
    const say = (t, k) => { msg.textContent = t; msg.className = 'msg msg--' + k; };
    const draw = () => {
      $('#members-n', el).textContent = members.length;
      list.innerHTML = `<div class="list-head" role="row"><span role="columnheader">Participante</span><span role="columnheader">Papel</span><span role="columnheader">Tarefas</span><span role="columnheader"><span class="vh">Ação</span></span></div>`
        + members.map((k) => {
          const c = counts(k);
          const admin = WHO[k].admin;
          return `<div class="row" role="row">
            <div class="row-main row-cell" role="cell">${av(k, 'av--lg' + (admin ? ' av--you' : ''))}<span><span class="row-name">${esc(WHO[k].name)}</span><span class="row-desc">${esc(WHO[k].mail)}</span></span></div>
            <div class="row-cell" role="cell">${admin ? tag('tag--admin', 'check', 'Administradora') : tag('tag--membro', 'users', 'Membro')}</div>
            <div class="row-cell" role="cell">${c.n ? `<span class="mono">${c.done} de ${c.n}</span><span class="row-desc">concluídas</span>` : '<span class="row-desc">Sem tarefas</span>'}</div>
            <div class="row-cell" role="cell">${admin ? '<span class="row-desc">Você</span>' : `<button class="btn btn--ghost btn--sm" type="button" data-rm="${k}" aria-label="Remover ${esc(WHO[k].name)} do projeto">Remover</button>`}</div>
          </div>`;
        }).join('');
    };
    list.addEventListener('click', (e) => {
      const b = e.target.closest('[data-rm]');
      if (!b) return;
      const k = b.dataset.rm;
      members.splice(members.indexOf(k), 1);
      say(`${WHO[k].name} saiu do projeto.`, 'ok');
      draw();
    });
    $('#add-form', el).addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#add-mail', el);
      const v = input.value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return say('Digite um e-mail válido, como nome@exemplo.com.', 'err');
      const here = members.find((k) => WHO[k].mail === v);
      if (here) return say(`${WHO[here].name} já participa deste projeto.`, 'err');
      const reg = REGISTERED[v];
      if (!reg) return say('Nenhuma conta com este e-mail. A pessoa precisa se cadastrar antes de entrar no projeto.', 'err');
      const key = v.split('@')[0];
      WHO[key] = { name: reg.name, ini: reg.ini, mail: v };
      members.push(key);
      input.value = '';
      say(`${reg.name} entrou no projeto como membro.`, 'ok');
      draw();
    });
    draw();
  }

  function mockTarefas(el) {
    const tasks = SEED.map((t) => ({ ...t }));
    const filters = [['todas', 'Todas'], ['pendente', 'Pendentes'], ['andamento', 'Em andamento'], ['concluida', 'Concluídas']];
    const count = (f) => (f === 'todas' ? tasks.length : tasks.filter((t) => t.status === f).length);
    let f = 'todas';
    let q = '';
    el.innerHTML = `
      <div class="toolbar">
        <div class="seg" role="group" aria-label="Filtrar por situação">${filters.map(([k, l]) => `<button type="button" data-f="${k}" aria-pressed="${k === f}">${l}<span class="n">${count(k)}</span></button>`).join('')}</div>
        <div class="search"><label class="vh" for="tf-q">Buscar tarefa</label>${ico('search')}<input id="tf-q" type="search" placeholder="Buscar tarefa" autocomplete="off"></div>
      </div>
      <p class="vh" id="tf-count" aria-live="polite"></p>
      <div class="list" role="table" aria-label="Tarefas do projeto" style="--cols:minmax(0,1fr) 96px 78px 96px 140px">
        <div class="list-head" role="row"><span role="columnheader">Tarefa</span><span role="columnheader">Pessoas</span><span role="columnheader">Prazo</span><span role="columnheader">Prioridade</span><span role="columnheader">Situação</span></div>
        <div id="tf-rows"></div>
      </div>`;
    const rows = $('#tf-rows', el);
    const draw = () => {
      const list = tasks.filter((t) => (f === 'todas' || t.status === f) && t.title.toLowerCase().includes(q.toLowerCase())).sort(byDue);
      $('#tf-count', el).textContent = list.length + (list.length === 1 ? ' tarefa encontrada' : ' tarefas encontradas');
      rows.innerHTML = list.length ? list.map((t) => `<div class="row" role="row">
          <div class="row-cell" role="cell"><span class="row-name">${esc(t.title)}</span></div>
          <div class="row-cell" role="cell">${avs(t.who)}</div>
          <div class="row-cell" role="cell">${due(t)}</div>
          <div class="row-cell" role="cell">${prio(t.prio)}</div>
          <div class="row-cell" role="cell">${stTag(t.status)}</div>
        </div>`).join('')
        : `<div class="empty-row"><strong>Nenhuma tarefa encontrada${q ? ` para “${esc(q)}”` : ''}.</strong><button class="btn btn--secondary btn--sm" type="button" data-clear style="margin-top:12px">Limpar busca</button></div>`;
    };
    $('.seg', el).addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      f = b.dataset.f;
      $$('.seg button', el).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      draw();
    });
    $('#tf-q', el).addEventListener('input', (e) => { q = e.target.value.trim(); draw(); });
    rows.addEventListener('click', (e) => {
      if (!e.target.closest('[data-clear]')) return;
      q = ''; f = 'todas';
      $('#tf-q', el).value = '';
      $$('.seg button', el).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.f === 'todas')));
      draw();
    });
    draw();
  }

  function mockDetalhe(el) {
    const t = SEED.find((x) => x.id === 't3');
    const comments = [
      { k: 'davi', day: -2, time: '14:20', text: 'O cupom some quando o cliente volta ao carrinho. Quem pega essa?' },
      { k: 'marina', day: -2, time: '15:02', text: 'Eu pego. Atualizo o status quando subir a correção.', own: true },
      { k: 'lia', day: -1, time: '10:31', text: 'Quando terminar, me avisa para eu testar o frete com cupom.' },
    ];
    const log = [
      { k: 'marina', day: -7, time: '09:12', act: 'criou a tarefa' },
      { k: 'marina', day: -5, time: '17:30', act: 'alterou o status', from: 'Pendente', to: 'Em andamento' },
      { k: 'marina', day: -2, time: '15:05', act: 'alterou a prioridade', from: 'Média', to: 'Alta' },
      { k: 'lia', day: -1, time: '11:48', act: 'alterou o prazo', from: fmt(1), to: fmt(3) },
    ];
    const msgItem = (c) => `<li class="msg-item"><span class="av" aria-hidden="true">${WHO[c.k] ? WHO[c.k].ini : 'VC'}</span><div>
        <p class="msg-who"><b>${esc(c.k === 'voce' ? 'Você' : WHO[c.k].name)}</b><span class="due">${c.day === 0 ? 'hoje' : fmt(c.day)} ${esc(c.time)}</span></p>
        <p class="msg-body">${esc(c.text)}</p>
        ${c.own ? '<div class="msg-actions"><button type="button" data-edit>Editar</button><button type="button" data-del>Excluir</button></div>' : ''}
      </div></li>`;
    el.innerHTML = `<div class="detail">
      <div class="panel detail-top">
        <h4>${esc(t.title)}</h4>
        <div class="detail-tags">${stTag(t.status)}${prio(t.prio)}<span class="due">Prazo ${fmt(t.due)}</span>${avs(t.who)}</div>
      </div>
      <div class="panel">
        <p class="panel-title">Comentários</p>
        <ul class="thread" id="thread">${comments.map(msgItem).join('')}</ul>
        <form class="compose" id="compose" novalidate>
          <label class="vh" for="compose-in">Escrever comentário</label>
          <div class="compose-row"><input id="compose-in" type="text" autocomplete="off" placeholder="Escreva um comentário"><button class="btn btn--primary btn--sm" type="submit">Comentar</button></div>
          <p class="msg" id="compose-msg" aria-live="polite"></p>
        </form>
      </div>
      <div class="panel">
        <p class="panel-title">Histórico de atividades</p>
        <ol class="log">${log.map((l) => `<li><time>${fmt(l.day)} ${l.time}</time><div><b>${esc(WHO[l.k].name.split(' ')[0])}</b> ${l.act}${l.from ? `<small>De <span class="chip">${esc(l.from)}</span> para <span class="chip">${esc(l.to)}</span></small>` : ''}</div></li>`).join('')}</ol>
      </div>
    </div>`;
    const thread = $('#thread', el);
    const msg = $('#compose-msg', el);
    $('#compose', el).addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#compose-in', el);
      const text = input.value.trim();
      if (!text) { msg.textContent = 'Escreva algo antes de comentar.'; msg.className = 'msg msg--err'; return; }
      thread.insertAdjacentHTML('beforeend', msgItem({ k: 'voce', day: 0, time: hhmm(), text, own: true }));
      input.value = '';
      msg.textContent = 'Comentário publicado.';
      msg.className = 'msg msg--ok';
    });
    thread.addEventListener('click', (e) => {
      const item = e.target.closest('.msg-item');
      if (!item) return;
      if (e.target.closest('[data-del]')) { item.remove(); return; }
      if (e.target.closest('[data-edit]')) {
        const body = $('.msg-body', item);
        const old = body.textContent;
        $('.msg-actions', item).hidden = true;
        body.outerHTML = `<form class="compose-row" data-save style="margin-top:4px"><label class="vh" for="edit-in">Editar comentário</label><input id="edit-in" type="text" value="${esc(old)}" style="height:36px;padding:0 10px;border:1px solid var(--line-strong);border-radius:var(--radius-md);flex:1;min-width:0"><button class="btn btn--primary btn--sm" type="submit">Salvar</button></form>`;
        $('#edit-in', item).focus();
      }
    });
    thread.addEventListener('submit', (e) => {
      const form = e.target.closest('[data-save]');
      if (!form) return;
      e.preventDefault();
      const v = $('input', form).value.trim();
      if (!v) return;
      form.outerHTML = `<p class="msg-body">${esc(v)}</p>`;
      $$('.msg-actions', thread).forEach((a) => { a.hidden = false; });
    });
  }

  function mockRelatorios(el) {
    const n = SEED.length;
    const by = (s) => SEED.filter((t) => t.status === s).length;
    const byP = (p) => SEED.filter((t) => t.prio === p).length;
    const late = SEED.filter(isLate);
    const people = Object.keys(WHO).filter((k) => SEED.some((t) => t.who.includes(k))).map((k) => {
      const mine = SEED.filter((t) => t.who.includes(k));
      return { k, n: mine.length, done: mine.filter((t) => t.status === 'concluida').length };
    });
    const projects = [['Lançamento do e-commerce', 2, 7], ['Campanha de fim de ano', 0, 5], ['Programa de fidelidade', 6, 6]];
    el.innerHTML = `<div class="report">
      <div class="panel">
        <p class="panel-title">Tarefas por situação</p>
        <div class="stack" role="img" aria-label="${by('pendente')} pendentes, ${by('andamento')} em andamento, ${by('concluida')} concluídas">
          <i class="seg-pendente" style="flex:${by('pendente')}"></i><i class="seg-andamento" style="flex:${by('andamento')}"></i><i class="seg-concluida" style="flex:${by('concluida')}"></i>
        </div>
        <ul class="legend">
          <li><i class="seg-pendente"></i><span>Pendente</span><span>${by('pendente')}</span></li>
          <li><i class="seg-andamento"></i><span>Em andamento</span><span>${by('andamento')}</span></li>
          <li><i class="seg-concluida"></i><span>Concluída</span><span>${by('concluida')}</span></li>
        </ul>
      </div>
      <div class="panel">
        <p class="panel-title">Tarefas por prioridade</p>
        <div class="hbars">${['alta', 'media', 'baixa'].map((p) => `<div class="hbar"><span>${PR[p].label}</span><span class="bar"><i style="width:${pct(byP(p), n)}%"></i></span><span class="mono">${byP(p)}</span></div>`).join('')}</div>
      </div>
      <div class="panel">
        <p class="panel-title">Progresso dos projetos</p>
        <div class="people">${projects.map(([name, d, t]) => `<div><p style="font-size:13px;line-height:18px;font-weight:600;margin-bottom:2px">${esc(name)}</p>${prog(d, t)}</div>`).join('')}</div>
      </div>
      <div class="panel">
        <p class="panel-title">Produtividade da equipe</p>
        <ul class="people">${people.map((p) => `<li class="person">${av(p.k)}<span><b>${esc(WHO[p.k].name)}</b></span><span class="mono">${p.done} de ${p.n}</span><span class="bar"><i style="width:${pct(p.done, p.n)}%"></i></span></li>`).join('')}</ul>
      </div>
      <div class="panel panel--wide">
        <p class="panel-title">Tarefas atrasadas</p>
        ${late.length ? late.map((t) => `<div class="late-row"><span><b>${esc(t.title)}</b></span>${avs(t.who)}${due(t)}${stTag(t.status)}</div>`).join('') : '<p class="msg">Nenhuma tarefa atrasada.</p>'}
      </div>
    </div>`;
  }

  const mocks = { painel: mockPainel, equipe: mockEquipe, tarefas: mockTarefas, detalhe: mockDetalhe, relatorios: mockRelatorios };
  $$('[data-mock]').forEach((el) => mocks[el.dataset.mock](el));

  /* abas do explorador (padrão WAI-ARIA: setas, Home e End) */
  const tabs = $$('.app-tab');
  const panes = $$('.pane');
  // Ao abrir uma área, a mudança aparece: o painel entra, as barras crescem e os números sobem.
  function countUp(p) {
    $$('.stat-n', p).forEach((el) => {
      const end = parseInt(el.textContent, 10);
      if (Number.isNaN(end)) return;
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 600);
        el.textContent = k < 1 ? Math.round(end * (1 - Math.pow(1 - k, 3))) : end;
        if (k < 1) requestAnimationFrame(step);
      };
      el.textContent = 0;
      requestAnimationFrame(step);
    });
  }
  function animatePane(p) {
    if (reduce || !p) return;
    p.classList.remove('is-entering');
    void p.offsetWidth;
    p.classList.add('is-entering');
    countUp(p);
    clearTimeout(p._t);
    p._t = setTimeout(() => p.classList.remove('is-entering'), 900);
  }
  function pick(i, focus, animate = true) {
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    panes.forEach((p, k) => { p.hidden = k !== i; });
    if (animate) animatePane(panes[i]);
    if (focus) tabs[i].focus();
  }
  tabs.forEach((t, i) => t.addEventListener('click', () => pick(i)));
  $('.app-nav').addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick((to + tabs.length) % tabs.length, true);
  });
  pick(0, false, false);

  // A primeira área anima quando a janela do app entra na tela.
  if (!reduce && 'IntersectionObserver' in window) {
    const ioApp = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      ioApp.disconnect();
      animatePane(panes.find((p) => !p.hidden));
    }, { threshold: 0.3 });
    ioApp.observe($('.app'));
  }

  /* ---- o menu mostra a seção que está na tela ---- */
  const navLinks = $$('.nav a');
  const spy = ['recursos', 'como-funciona', 'regras', 'perguntas'].map((id) => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window && spy.length) {
    const seen = new Map();
    const ioSpy = new IntersectionObserver((entries) => {
      entries.forEach((en) => seen.set(en.target.id, en.isIntersecting));
      const current = spy.find((s) => seen.get(s.id));
      navLinks.forEach((a) => {
        if (current && a.getAttribute('href') === '#' + current.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    spy.forEach((s) => ioSpy.observe(s));
  }

  /* ======================================================================
     3. Movimento: a rolagem conduz a página (só com html.motion)
     ====================================================================== */
  const htmlEl = document.documentElement;
  htmlEl.dataset.ready = '1';
  const clamp01 = (v) => Math.min(1, Math.max(0, v));

  // separa um texto em palavras, mantendo negrito e demais marcações
  function splitWords(el) {
    let n = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span');
            w.className = 'w';
            w.style.setProperty('--i', n++);
            const inner = document.createElement('span');
            inner.className = 'wi';
            inner.textContent = part;
            w.appendChild(inner);
            frag.appendChild(w);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1) {
          walk(c);
        }
      });
    };
    walk(el);
    el.style.setProperty('--n', n);
  }

  function initMotion() {
    $$('[data-split]').forEach(splitWords);
    $$('[data-stagger]').forEach((g) => Array.from(g.children).forEach((ch, i) => {
      ch.setAttribute('data-reveal', '');
      ch.style.setProperty('--i', i);
    }));

    const hero = $('.hero');
    const heroHead = $('.hero-head');
    const boardEl = $('#board');
    const cta = $('.cta');
    const scenes = $$('.scene');
    const steps = $$('.trail li');
    const dotLinks = $$('.dots a');
    const mqScenes = window.matchMedia('(min-width: 1000px) and (min-height: 700px)');
    const sceneOn = () => htmlEl.classList.contains('scenes');

    // abertura: o nome aparece, o alvo trava e a tela sobe; depois o hero entra em sequência
    const startHero = () => {
      htmlEl.classList.add('hero-in');
      boardEl.classList.add('board-intro');
      setTimeout(() => boardEl.classList.remove('board-intro'), 3600);
    };
    if (htmlEl.classList.contains('intro')) {
      const screen = $('.intro-screen');
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const fonts = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, wait(2200)]) : Promise.resolve();
      Promise.all([wait(1300), fonts]).then(() => {
        screen.classList.add('is-leaving');
        setTimeout(() => { htmlEl.classList.remove('intro'); startHero(); }, 480);
        setTimeout(() => screen.remove(), 1300);
      });
    } else {
      requestAnimationFrame(() => requestAnimationFrame(startHero));
    }

    // o que entra na tela aparece; a cena fixa conduz o resto
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        if (!sceneOn() && en.target.matches('.trail li')) en.target.classList.add('is-on');
        revealIO.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    $$('[data-reveal], [data-flow], [data-split]').forEach((el) => { if (!el.closest('.hero')) revealIO.observe(el); });

    // progresso da rolagem: página, hero, cenas e chamada final
    let queued = false;
    function update() {
      queued = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = htmlEl.scrollHeight - vh;
      htmlEl.style.setProperty('--sp', (max > 0 ? y / max : 0).toFixed(4));
      const hp = clamp01(y / (heroHead.offsetHeight + 160));
      hero.style.setProperty('--hp', hp.toFixed(3));
      hero.classList.toggle('is-gone', hp > 0.9);
      const bt = boardEl.getBoundingClientRect().top;
      hero.style.setProperty('--bp', clamp01((vh * 0.98 - bt) / (vh * 0.4)).toFixed(3));
      if (sceneOn()) {
        scenes.forEach((s) => {
          const r = s.getBoundingClientRect();
          const span = r.height - (vh - 71);
          const p = span > 0 ? clamp01((71 - r.top) / span) : 0;
          s.style.setProperty('--p', p.toFixed(4));
          if (s.id === 'como-funciona') steps.forEach((li, i) => li.classList.toggle('is-on', p >= 0.1 + i * 0.2));
        });
      }
      const cr = cta.getBoundingClientRect();
      const cp = clamp01((vh - cr.top) / (vh * 0.8));
      cta.style.setProperty('--cp', cp.toFixed(3));
      cta.classList.toggle('is-locked', cp > 0.98);
    }
    const request = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    mqScenes.addEventListener('change', () => { htmlEl.classList.toggle('scenes', mqScenes.matches); request(); });
    update();

    // pontos de navegação: o ponto da seção atual acende
    const secs = ['topo', 'problema', 'recursos', 'como-funciona', 'regras', 'perguntas', 'chamada'].map((id) => document.getElementById(id)).filter(Boolean);
    const seenSec = new Map();
    const dotsIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => seenSec.set(en.target.id, en.isIntersecting));
      const cur = secs.find((s) => seenSec.get(s.id));
      dotLinks.forEach((a) => {
        if (cur && a.getAttribute('href') === '#' + cur.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    secs.forEach((s) => dotsIO.observe(s));
  }

  if (htmlEl.classList.contains('motion')) {
    try { initMotion(); } catch (err) { htmlEl.classList.remove('motion', 'scenes', 'intro'); console.error(err); }
  }

  document.documentElement.classList.remove('no-js');
})();
