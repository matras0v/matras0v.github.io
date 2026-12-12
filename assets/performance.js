(function () {
  'use strict';
  const locale = () => document.documentElement.lang === 'ru' ? 'ru-RU' : 'en-GB';
  const number = (value, digits = 1) => new Intl.NumberFormat(locale(), { maximumFractionDigits: digits }).format(value);
  const money = value => new Intl.NumberFormat(locale(), { style: 'currency', currency: 'RUB', minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(value);
  const ratio = (a, b) => b > 0 ? a / b : null;
  const percent = value => value === null ? '—' : number(value * 100, 2) + '%';
  const cash = value => value === null ? '—' : money(value);
  const ROAS = value => value === null ? '—' : number(value, 2) + '×';
  const redraw = [];

  document.querySelectorAll('[data-economy]').forEach(form => {
    const keys = ['spend', 'cpc', 'leadRate', 'saleRate', 'order', 'margin'];
    function render() {
      const fields = keys.map(key => form.elements[key]);
      const outputs = form.querySelectorAll('output[data-value]');
      if (fields.some(field => field.value === '' || !field.validity.valid)) {
        outputs.forEach(output => { output.value = '—'; });
        return;
      }
      const [spend, cpc, leadRate, saleRate, order, margin] = fields.map(field => field.valueAsNumber);
      const clicks = spend / cpc;
      const leads = clicks * leadRate / 100;
      const sales = leads * saleRate / 100;
      const revenue = sales * order;
      const values = {
        clicks: number(clicks, 2), leads: number(leads, 2), sales: number(sales, 2),
        cpl: cash(ratio(spend, leads)), cpa: cash(ratio(spend, sales)),
        roas: ROAS(ratio(revenue, spend)), drr: percent(ratio(spend, revenue)),
        revenue: money(revenue), contribution: money(revenue * margin / 100 - spend)
      };
      outputs.forEach(output => { output.value = values[output.dataset.value]; });
    }
    form.addEventListener('submit', event => event.preventDefault());
    form.addEventListener('input', render);
    form.addEventListener('reset', () => requestAnimationFrame(render));
    redraw.push(render);
  });

  // Synthetic weeks. Each row is impressions, clicks, spend, enquiries, sales, revenue.
  const campaigns = [
    { key: 'brand', name: ['Brand search', 'Брендовый поиск'], weeks: [[6400,500,16500,28,8,96000],[6800,520,17200,30,9,108000],[7000,540,18400,31,9,108000],[7200,566,19100,33,10,120000]] },
    { key: 'category', name: ['Category search', 'Поиск по категориям'], weeks: [[17800,625,31100,24,6,72000],[18000,650,32500,27,6,72000],[19000,665,33400,28,7,84000],[19200,688,34800,30,8,96000]] },
    { key: 'return', name: ['YAN retargeting', 'Ретаргетинг в РСЯ'], weeks: [[25800,290,8300,10,2,24000],[26500,308,8900,12,3,36000],[27100,324,9100,13,3,36000],[29000,342,9750,14,4,48000]] }
  ];
  const sum = rows => rows.reduce((a, b) => a.map((value, i) => value + b[i]), [0,0,0,0,0,0]);
  function metrics([impressions, clicks, spend, leads, sales, revenue]) {
    return [
      money(spend), number(impressions, 0), number(clicks, 0), percent(ratio(clicks, impressions)),
      cash(ratio(spend, clicks)), number(leads, 0), number(sales, 0), cash(ratio(spend, leads)),
      cash(ratio(spend, sales)), ROAS(ratio(revenue, spend)), percent(ratio(spend, revenue))
    ];
  }
  document.querySelectorAll('[data-dashboard]').forEach(dashboard => {
    const campaign = dashboard.querySelector('[name="campaign"]');
    const metric = dashboard.querySelector('[name="metric"]');
    const chart = dashboard.querySelector('[data-chart]');
    const cells = dashboard.querySelectorAll('[data-metric]');
    const body = dashboard.querySelector('tbody');
    const funnel = dashboard.querySelectorAll('[data-funnel]');
    const ru = () => locale() === 'ru-RU';

    function render() {
      const selected = campaigns.filter(item => campaign.value === 'all' || campaign.value === item.key);
      const weeks = [0,1,2,3].map(week => sum(selected.map(item => item.weeks[week])));
      const total = sum(weeks);
      metrics(total).forEach((value, i) => { cells[i].textContent = value; });
      const funnelValues = [total[0], total[1], total[3], total[4]];
      funnel.forEach((stage, i) => {
        stage.querySelector('b').textContent = number(funnelValues[i], 0);
        const rate = i ? funnelValues[i] / funnelValues[i-1] : 1;
        stage.querySelector('meter').value = rate;
        stage.querySelector('small').textContent = i ? percent(rate) : '100%';
      });
      const values = weeks.map(week => week[Number(metric.value)]);
      const max = Math.max(...values, 1);
      const figures = chart.querySelectorAll('.pm-bar');
      figures.forEach((bar, i) => {
        bar.style.setProperty('--level', (values[i] / max * 100) + '%');
        bar.querySelector('strong').textContent = metric.value === '2' ? money(values[i]) : number(values[i], 0);
      });
      body.replaceChildren(...selected.map(item => {
        const row = document.createElement('tr');
        const title = document.createElement('th');
        title.scope = 'row';
        title.textContent = item.name[ru() ? 1 : 0];
        row.append(title);
        metrics(sum(item.weeks)).forEach(value => {
          const cell = document.createElement('td');
          cell.textContent = value;
          row.append(cell);
        });
        return row;
      }));
    }
    campaign.addEventListener('change', render);
    metric.addEventListener('change', render);
    redraw.push(render);
  });

  if (window.MLang) MLang.onChange(() => redraw.forEach(render => render()));
  redraw.forEach(render => render());
})();
