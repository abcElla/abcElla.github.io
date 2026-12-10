'use strict';
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
if (menuToggle && navigation && menuToggle.dataset.enhanced !== 'true') {
  function closeMenu() {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '展开导航');
    navigation.classList.remove('is-open');
  }
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '收起导航' : '展开导航');
    navigation.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.addEventListener('click', event => { if (!event.target.closest('.header-inner')) closeMenu(); });
  navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);
}
const sidebarBox = document.querySelector('.records-sidebar-box');
if (sidebarBox) {
  const desktopQuery = window.matchMedia('(min-width: 1121px)');
  const syncSidebar = () => { sidebarBox.open = desktopQuery.matches; };
  syncSidebar();
  desktopQuery.addEventListener('change', syncSidebar);
}
const railLinks = [...document.querySelectorAll('[data-rail-target]')];
if (railLinks.length) {
  const sections = railLinks.map(link => document.getElementById(link.dataset.railTarget)).filter(Boolean);
  const activate = id => railLinks.forEach(link => link.classList.toggle('is-active', link.dataset.railTarget === id));
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible[0]) activate(visible[0].target.id);
  }, { rootMargin: '-80px 0px -65% 0px', threshold: 0 });
  sections.forEach(sec => observer.observe(sec));
  railLinks.forEach(link => link.addEventListener('click', () => activate(link.dataset.railTarget)));
}
function bindPanelGroup(triggerAttr, panelAttr, drawerSelector) {
  const triggers = [...document.querySelectorAll(`[${triggerAttr}]`)];
  const panels = [...document.querySelectorAll(`[${panelAttr}]`)];
  if (!triggers.length || !panels.length) return;
  const drawer = document.querySelector(drawerSelector);
  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const target = trigger.getAttribute(triggerAttr);
      triggers.forEach(btn => {
        const active = btn === trigger;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-expanded', String(active));
      });
      panels.forEach(panel => {
        panel.hidden = panel.getAttribute(panelAttr) !== target;
      });
      if (drawer) {
        const rect = drawer.getBoundingClientRect();
        if (rect.top > window.innerHeight - 60) drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}
const badgeModal = document.querySelector('[data-badge-modal]');
if (badgeModal) {
  const badgeTriggers = [...document.querySelectorAll('[data-badge-trigger]')];
  const badgePanels = [...badgeModal.querySelectorAll('[data-badge-panel]')];
  badgeTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const target = trigger.getAttribute('data-badge-trigger');
      badgePanels.forEach(panel => { panel.hidden = panel.getAttribute('data-badge-panel') !== target; });
      if (typeof badgeModal.showModal === 'function') badgeModal.showModal();
      else badgeModal.setAttribute('open', '');
    });
  });
  badgeModal.querySelectorAll('[data-badge-close]').forEach(btn => btn.addEventListener('click', () => badgeModal.close()));
  badgeModal.addEventListener('click', event => { if (event.target === badgeModal) badgeModal.close(); });
}
bindPanelGroup('data-equip-trigger', 'data-equip-panel', '[data-equip-drawer]');
