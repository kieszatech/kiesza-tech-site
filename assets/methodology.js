const stages = document.querySelector('.method-stages');
const panels = Array.from(stages.children);
const path = document.createElement('div');
path.className = 'method-path';
path.setAttribute('role', 'tablist');
path.setAttribute('aria-label', 'Methodology stages');
const tabs = panels.map((panel, i) => {
  const tab = document.createElement('button');
  tab.type = 'button';
  tab.id = 'step-' + (i + 1);
  panel.id = 'stage-' + (i + 1);
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  const number = document.createElement('span');
  number.textContent = panel.querySelector('.kicker').textContent;
  tab.append(number, panel.querySelector('h3').textContent);
  path.append(tab);
  tab.addEventListener('click', () => select(i));
  tab.addEventListener('keydown', event => {
    const target = { ArrowRight: (i + 1) % panels.length, ArrowLeft: (i + panels.length - 1) % panels.length, Home: 0, End: panels.length - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target);
    tabs[target].focus();
  });
  return tab;
});
panels.slice(0, -1).forEach((panel, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'button method-next';
  button.textContent = 'Next stage · ' + panels[i + 1].querySelector('h3').textContent;
  button.addEventListener('click', () => {
    select(i + 1);
    panels[i + 1].focus({ preventScroll: true });
  });
  panel.append(button);
});
let active = 0;
function select(index) {
  active = index;
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    panels[i].hidden = i !== index;
  });
}
const desktop = matchMedia('(min-width: 900px)');
function layout() {
  if (desktop.matches) {
    stages.before(path);
    stages.setAttribute('role', 'presentation');
    panels.forEach((panel, i) => {
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tabs[i].id);
      panel.tabIndex = 0;
    });
    select(active);
  } else {
    path.remove();
    stages.removeAttribute('role');
    panels.forEach(panel => {
      panel.hidden = false;
      for (const attr of ['role', 'aria-labelledby', 'tabindex']) panel.removeAttribute(attr);
    });
  }
}
desktop.addEventListener('change', layout);
layout();
