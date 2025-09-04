import { Chart, registerables } from 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.esm.js';
Chart.register(...registerables);

function routeTo(hash) {
  const key = (hash || location.hash || '#/dashboard').replace('#/', '');
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const view = document.getElementById('view-' + key);
  if (view) view.classList.add('active');
  document.querySelectorAll('.nav a').forEach(a =>
    a.classList.toggle('active', a.getAttribute('href') === '#/' + key)
  );
  if (key === 'dashboard') renderDashboard();
}
window.addEventListener('hashchange', () => routeTo());

function renderDashboard() {
  const ctx1 = document.getElementById('waterChart');
  if (ctx1) {
    new Chart(ctx1, {
      type: 'bar',
      data: { labels: ['آب امروز'], datasets: [{ data: [1500], label: 'ml' }] }
    });
  }
  const ctx2 = document.getElementById('habitChart');
  if (ctx2) {
    new Chart(ctx2, {
      type: 'line',
      data: { labels: ['شنبه','یکشنبه','دوشنبه'], datasets: [{ data: [50,70,90] }] }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  routeTo();
});
