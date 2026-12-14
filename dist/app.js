'use strict';
const copyPassword = document.querySelector('.copy-password');
if (copyPassword) {
  const password = document.getElementById('demo-password');
  const status = document.getElementById('demo-copy-status');
  const label = copyPassword.querySelector('span');
  let resetCopy;
  copyPassword.addEventListener('click', async () => {
    clearTimeout(resetCopy);
    copyPassword.disabled = true;
    status.textContent = '';
    delete status.dataset.error;
    try {
      await navigator.clipboard.writeText(password.textContent.trim());
      label.textContent = 'Copied';
      copyPassword.dataset.copied = 'true';
      status.textContent = 'Demo password copied to clipboard.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(password);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = 'Copy';
      delete copyPassword.dataset.copied;
      status.dataset.error = 'true';
      status.textContent = 'Could not copy automatically. The password is selected; press Command+C on Mac or Ctrl+C to copy.';
    } finally {
      copyPassword.disabled = false;
      resetCopy = setTimeout(() => {
        label.textContent = 'Copy';
        delete copyPassword.dataset.copied;
      }, 3000);
    }
  });
}
const headerShell = document.querySelector('.header-shell');
if (headerShell) {
  const updateHeaderHeight = () => {
    document.documentElement.style.setProperty('--header-height', `${Math.ceil(headerShell.getBoundingClientRect().height)}px`);
  };
  updateHeaderHeight();
  new ResizeObserver(updateHeaderHeight).observe(headerShell);
}
const notes = window.portfolioNotes || [];
const grid = document.getElementById('reflection-grid');
const dialog = document.getElementById('reader');
const reader = document.getElementById('reader-content');
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const inline = value => escapeHtml(value).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
function markdown(text) {
  const blocks = text.replace(/\r\n/g, '\n').split(/(```[\s\S]*?```)/g);
  return blocks.map(block => {
    if (block.startsWith('```')) return `<pre>${escapeHtml(block.slice(3, -3).trim())}</pre>`;
    return block.split(/\n\s*\n/).map(paragraph => {
      const text = paragraph.trim();
      if (!text) return '';
      if (/^-{5,}$/.test(text)) return '<hr>';
      return `<p>${inline(text).replace(/\n/g, '<br>')}</p>`;
    }).join('');
  }).join('');
}
const reflections = notes.filter(note => note.category !== 'workshop').sort((a,b) => b.id.localeCompare(a.id));
grid.innerHTML = reflections.map(note => `<article class="reflection-card" data-category="${note.category}"><p class="eyebrow">${escapeHtml(note.topic)}</p><h3>${escapeHtml(note.title)}</h3><p class="reflection-summary">${escapeHtml(note.summary)}</p><p class="reflection-meta"><span>${escapeHtml(note.speaker)}</span></p><button class="text-button" data-open="${note.id}" aria-label="Read reflection: ${escapeHtml(note.title)}">Read reflection</button></article>`).join('');

document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(filter => {
    const active = filter === button;
    filter.classList.toggle('active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  let visible = 0;
  grid.querySelectorAll('.reflection-card').forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) visible++;
  });
  document.querySelector('.reflection-count').textContent = `${visible} reflection${visible === 1 ? '' : 's'}`;
}));

const gallery = (file, alt, caption) => `<figure><img src="assets/${file}" alt="${escapeHtml(alt)}" loading="lazy"><figcaption>${escapeHtml(caption)} <a href="assets/${file}" target="_blank" rel="noopener">Open full image</a></figcaption></figure>`;
const evidence = {
  s02: `<p>Different AI tasks need different behavior. Extracting facts from text calls for consistent, precise output, while brainstorming benefits from a wider range of ideas. This experiment explored how the model’s temperature setting affected those needs.</p><h3>What I observed</h3><p>With the extraction prompt, the higher setting produced more variation in wording and formatting, but the facts stayed the same. With the brainstorming prompt, it produced a wider variety of ideas.</p><p class="note-label">This was a small trial with a limited set of prompts. It does not establish that a particular temperature setting guarantees accuracy or creativity across other tasks.</p><h3>Original workshop reflection</h3>`,
  s10: `<p>An AI coding assistant needs to decide how to handle each request. A semantic router classifies the request into a category, such as explaining code or editing it, so it can be sent to the appropriate workflow.</p><p>This experiment tested the request <code>Make load_stops raise a clear error when the file is missing.</code> Because it asks for a code change, the expected category was <code>edit</code>.</p><h3>The observed change</h3><p>The original evaluation returned <code>unsure</code> for an edit request. After adding a similar example to the edit route in <code>routes.toml</code>, the same request received the expected <code>edit</code> classification.</p><div class="mini-results"><div><strong>Before: unsure</strong><span>Gap 0.018 · expected edit</span></div><div><strong>After: edit</strong><span>Gap 0.034 · expected edit</span></div></div><p class="note-label">This is one corrected test case, rather than a measure of overall routing accuracy. The gap is a similarity margin, not a probability.</p><h3>Original workshop notes</h3>`,
  s11: `<p>An assistant’s final answer does not show how it arrived there. When an answer is wrong, that makes it difficult to work out what happened or whether a change helped.</p><p>In this workshop, Logfire exposed the course assistant’s tool calls and model responses through traces. A before-and-after evaluation comparison made it possible to inspect how one answer changed between runs. The screenshots also include a monitoring dashboard for latency and token use.</p><h3>A specific result</h3><p>The <code>thomas-analogy</code> case asks how Thomas Decloedt explained a data warehouse. The comparison shows the response changing from saying that the source did not contain an explanation to describing a restaurant analogy with source references. Its “Contains” assertion changed from fail to pass.</p><p class="note-label">The screenshots document the result, but the submission does not include a written account of the implementation change. One passing assertion does not establish overall answer quality.</p>` + gallery('logfire-comparison.png','Logfire before-and-after comparison of the thomas-analogy case','Evaluation evidence: the selected case changes from fail to pass.') + gallery('logfire-trace.png','Logfire trace with a get_schedule tool call and the assistant response','A course assistant run with inspectable tool use and timing.') + gallery('logfire-case.png','Model call trace showing the course assistant system prompt and an unknown-answer question','Inspecting the prompt and retrieval behavior for a question outside the course material.') + gallery('logfire-dashboard.png','Logfire dashboard with token use, latency, retrieval calls, and evaluation results','Dashboard evidence for token use, latency, retrieval, and evaluation assertions.'),
  s05: `<p>Different office roles need access to different information. This workshop explored how to connect natural-language chat to office records while limiting access according to a simulated user’s role.</p><p>This workshop connected a chat assistant to office data with role-based access controls. The submitted screenshot shows an interface with simulated identities and a tool for checking expected visitors.</p><p>The visible exchange answers whether Morgan Chen is expected on a given date and names the host. The interface exposes “Tool evidence” and a raw request/response timeline for inspection.</p><p class="note-label">This artifact shows the workshop interface and one visitor lookup. It does not, on its own, verify that every role boundary was enforced.</p>` + gallery('role-based-chat.png','Workshop chat interface showing a simulated front-desk identity and a visitor lookup response','Submitted workshop screenshot: simulated identity, tools, and conversation state.')
};
let returnFocus = null;
function openNote(id, trigger) {
  returnFocus = trigger;
  if (id === 'onboarding') {
    reader.innerHTML = `<h2 id="reader-title">Onboard HQ.</h2><p class="reader-meta">ICS 603 · Fall 2026 · Full-stack development / Applied AI</p><div class="reader-body"><p>Built for a local community health center, Onboard HQ explores how software and AI can simplify the complex process of bringing new healthcare providers on board.</p><h3>The problem</h3><p>Requirements, provider progress, deadlines, and regulatory guidance need to be brought together so that onboarding is easier to follow.</p><h3>The application</h3><p>The application centralizes onboarding requirements, tracks provider progress, and enables AI-powered search of regulatory guidance.</p><h3>Development through the semester</h3><ul><li><strong>October 24 · Initial prototype.</strong> A provider selector, checklist, and fixed example suggestions established the initial workflow. Updates were not yet analyzed or saved. <a href="https://github.com/lizzypine/onboard-hq/commit/2c0700e" target="_blank" rel="noopener">View the original source</a>.</li><li><strong>November 11 · Persistent manager review.</strong> Saved onboarding updates and manager-reviewed checklists were added with Neon PostgreSQL. <a href="https://github.com/lizzypine/onboard-hq/commit/d4abc8f" target="_blank" rel="noopener">View the implementation milestone</a>.</li><li><strong>November 25 · Retrieval-augmented generation.</strong> Cited licensing answers were introduced with pgvector hybrid retrieval. <a href="https://github.com/lizzypine/onboard-hq/commit/a30980e" target="_blank" rel="noopener">View the AI integration milestone</a>.</li><li><strong>December 12 · A refreshed experience.</strong> A sunrise and plumeria design updated the sign-in screen and dashboard. Separate demo sessions give visitors their own workspace, alongside a private owner account. <a href="https://github.com/lizzypine/onboard-hq/commit/f67b5bf" target="_blank" rel="noopener">View the design refresh</a> · <a href="https://github.com/lizzypine/onboard-hq/commit/8d490a9" target="_blank" rel="noopener">View demo session isolation</a>.</li></ul>` + gallery('onboard-history/prototype-2c0700e.png','Initial Onboard HQ prototype rendered from the unchanged October 24 source','A present-day rendering of the original prototype at commit 2c0700e, not an archival screenshot.') + gallery('onboard-history/current-application-dec13.png','Current Onboard HQ demo interface showing the sunrise and plumeria redesign, onboarding introduction, and simulated manager role controls','Current application interface. Screenshot supplied by Lizzy on December 13, 2026; shown in a demo session.') + `<h3>Technical focus</h3><p>Python / RAG / Vector Search / Cloud Run</p><p><a href="https://onboard-hq-338091546888.us-west1.run.app/" target="_blank" rel="noopener">Open the live application</a> · Demo login required</p></div>`;
  } else {
    const note = notes.find(item => item.id === id);
    if (!note) return;
    const prefix = evidence[id] || '';
    const body = markdown(note.body);
    const screenshots = id === 's10' ? gallery('routing-trace.png','Routing trace distinguishing local and gateway turns and showing the context sent to the gateway','The trace exposes which requests stayed local and what context accompanied a gateway request.') + gallery('routing-code.png','Code editor and local model response explaining network error handling','Local AI workshop evidence: inspecting the explanation route in a coding workflow.') : '';
    const download = note.body ? `<a class="reader-download" href="notes/${note.id}.md" download>Download ${note.category === 'workshop' ? 'workshop notes' : 'reflection'} (Markdown)</a>` : '';
    reader.innerHTML = `<h2 id="reader-title">${escapeHtml(note.title)}</h2><p class="reader-meta">ICS 601 · ${escapeHtml(note.speaker)}</p><div class="reader-body">${prefix}${body}${screenshots}${download}</div>`;
  }
  dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('.close-button').focus({preventScroll: true});
}
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-open]');
  if (trigger) openNote(trigger.dataset.open, trigger);
});
dialog.querySelector('.close-button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('close', () => { if (returnFocus?.isConnected) returnFocus.focus({preventScroll: true}); });
