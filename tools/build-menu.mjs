// Rebuilds the menu inside index.html from assets/menu.js.
// Run from the site folder:  node tools/build-menu.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('..', import.meta.url);
const ctx = { window: {} };
vm.runInNewContext(readFileSync(new URL('assets/menu.js', root), 'utf8'), ctx);
const menu = ctx.window.VAM_MENU;

const dims = JSON.parse(readFileSync(new URL('assets/photos/dims.json', root), 'utf8'));
const wh = n => `width="${dims[n][0]}" height="${dims[n][1]}"`;
const set = n => `src="assets/photos/${n}.webp" srcset="assets/photos/${n}-sm.webp 800w, assets/photos/${n}.webp ${dims[n][0]}w"`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const tabs = menu.map((c, i) =>
  `<a href="#m-${c.id}"${i === 0 ? ' aria-current="true"' : ''}>${esc(c.title)}</a>`).join('\n        ') +
  '\n        <span class="menu__ink" aria-hidden="true"></span>';

const photos = menu.map((c, i) =>
  `<img ${set(c.photo)} sizes="34vw" data-for="m-${c.id}" alt="" ${wh(c.photo)} loading="${i < 2 ? 'eager' : 'lazy'}"${i === 0 ? ' class="is-on"' : ''}>`).join('\n          ');

const row = ([name, price, desc, assumed]) => `
              <li class="mrow"><span class="mrow__name">${esc(name)}</span><span class="mrow__dots" aria-hidden="true"></span><span class="mrow__price"${assumed ? ' data-assumed' : ''}>${price}</span>${desc ? `<span class="mrow__desc">${esc(desc)}</span>` : ''}</li>`;

const body = menu.map(c => `
        <article class="mcat" id="m-${c.id}" aria-labelledby="m-${c.id}-h">
          <img class="mcat__photo" ${set(c.photo)} sizes="100vw" alt="${esc(c.alt)}" loading="lazy" ${wh(c.photo)}>
          <h3 class="mcat__title" id="m-${c.id}-h">${esc(c.title)}</h3>
          ${c.note ? `<p class="mcat__note">${esc(c.note)}</p>` : ''}
          <div class="mcat__groups">${c.groups.map(g => `
            <div class="mgroup">
              <h4 class="label">${esc(g.title)}</h4>
              <ul class="mrows">${g.items.map(row).join('')}
              </ul>
            </div>`).join('')}
          </div>
        </article>`).join('\n');

let html = readFileSync(new URL('index.html', root), 'utf8');
const put = (name, content) => {
  const re = new RegExp(`(<!--${name}-->)[\\s\\S]*?(<!--/${name}-->)|<!--${name}-->`);
  html = html.replace(re, `<!--${name}-->\n        ${content}\n        <!--/${name}-->`);
};
put('MENU-TABS', tabs);
put('MENU-PHOTOS', photos);
put('MENU-BODY', body);
writeFileSync(new URL('index.html', root), html);
console.log(`menu: ${menu.length} sections, ${menu.reduce((n, c) => n + c.groups.reduce((m, g) => m + g.items.length, 0), 0)} items`);
