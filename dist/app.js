const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); }
});
matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);

const projects = {
  power: {
    en: 'POWER GENERATION', title: '発電に、草本系バイオマスを。',
    copy: 'ソルガムなどを原料とするペレットを、発電用燃料として活用する可能性を探ります。',
    icon: '<path d="M47 83h38M54 82l8-31h10l7 31M59 51l8-30 9 30M57 42h20M53 55h27M63 32h9M31 33l-10 9m82-9 10 9"/>'
  },
  logistics: {
    en: 'LOGISTICS', title: '物流の燃料にも、新しい選択肢を。',
    copy: 'バイオマス由来のメタノールなどを、船舶や輸送機器の燃料として利用する構想です。',
    icon: '<path d="M20 62h85L92 80H36L20 62Zm15 0V38h39v24m-28-24V27h17v11m14 4h17v20M24 87c8-5 14-5 22 0s14 5 22 0 14-5 22 0 14 5 22 0"/>'
  },
  food: {
    en: 'FOOD', title: 'ソルガムの実を、食と飼料に。',
    copy: '子実を食糧や飼料として活かし、エネルギー利用と両立する資源の使い方を考えます。',
    icon: '<path d="M22 61h83c-3 17-17 27-41 27S27 78 22 61Zm7-3c9-12 21-15 35-11 14-8 27-6 37 11M55 43c-6-10-6-19-2-27 10 5 15 13 12 25m2 3c3-14 12-20 23-22-1 12-9 21-23 22"/>'
  },
  agriculture: {
    en: 'AGRICULTURE', title: '農業に、資源循環の仕組みを。',
    copy: '農業残渣の活用や地域の加工設備との連携を通じて、農地の価値を高める事業を検討します。',
    icon: '<path d="M18 82h92M27 78c12-17 25-26 40-28m-19 30c9-13 19-19 32-24m-8 24c7-8 15-12 27-14M64 47V22m0 17C48 39 41 30 39 19c14 0 23 7 25 20Zm1-5c12 0 20-7 23-18-13 0-21 6-23 18Z"/>'
  },
  manufacturing: {
    en: 'MANUFACTURING', title: 'ものづくりに、植物由来の素材を。',
    copy: '草本系ペレットの半炭化や、植物由来の材料への展開など、製造分野での用途を探ります。',
    icon: '<path d="M19 84h91V46L84 58V40L58 54V36L33 48v36m5-35V20h12v23m-7 19h9m-9 11h9m14-10h9m-9 11h9m15-9h9m-9 11h9"/>'
  },
  buildings: {
    en: 'BUILDINGS', title: '建物に、分散型エネルギーを。',
    copy: 'バイオマス由来の燃料と燃料電池を組み合わせた、自家発電や非常用電源への活用を構想します。',
    icon: '<path d="M22 85h88M31 85V39l28-16 28 16v46m0-34 16 8v26M43 45h8m13 0h8m-29 13h8m13 0h8M54 85V68h13v17"/>'
  }
};
const tabs = [...document.querySelectorAll('[data-project]')];
const panel = document.querySelector('#project-panel');
function selectProject(tab, focus = false) {
  const data = projects[tab.dataset.project];
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', tab.id);
  document.querySelector('#project-en').textContent = data.en;
  document.querySelector('#project-title').textContent = data.title;
  document.querySelector('#project-copy').textContent = data.copy;
  document.querySelector('#project-visual').innerHTML = '<svg viewBox="0 0 128 108" aria-hidden="true">' + data.icon + '</svg>';
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectProject(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (['ArrowDown','ArrowRight'].includes(event.key)) next = (index + 1) % tabs.length;
    if (['ArrowUp','ArrowLeft'].includes(event.key)) next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); selectProject(tabs[next], true); }
  });
});
selectProject(tabs[0]);
