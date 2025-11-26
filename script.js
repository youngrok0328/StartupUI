const navToggle = document.getElementById('nav-toggle');
const drawer = document.getElementById('mobile-drawer');
const chips = document.querySelectorAll('.chip');
const deviceCards = document.querySelectorAll('.device-card');
const detailEyebrow = document.getElementById('detail-eyebrow');
const detailTitle = document.getElementById('detail-title');
const detailDesc = document.getElementById('detail-desc');
const detailTags = document.getElementById('detail-tags');
const detailMetrics = document.getElementById('detail-metrics');
const detailNotes = document.getElementById('detail-notes');
const chartTitle = document.getElementById('chart-title');
const chartSubtitle = document.getElementById('chart-subtitle');
const detailChart = document.getElementById('detail-chart');

const deviceData = {
  toilet: {
    eyebrow: '화장실 · 오늘',
    title: '사용 패턴이 규칙적이에요',
    desc: '평균 머무른 시간은 2.8분, 오늘 총 4회 사용했어요.',
    tags: ['실시간 동기화', '건강 체크'],
    metrics: [
      { label: '사용 횟수', value: '4회' },
      { label: '평균 머무른 시간', value: '2.8분' },
      { label: '첫 사용/마지막', value: '07:10 / 22:05' },
    ],
    chart: {
      title: '머무른 시간(분)',
      subtitle: '최근 7회',
      color: '#5b8def',
      data: [2.4, 2.7, 3.1, 2.2, 3.0, 2.9, 2.6],
    },
    notes: ['07:10 · 2.7분 · 정상', '12:45 · 3.1분 · 음수량 충분', '22:05 · 2.3분 · 패턴 안정'],
  },
  feeder: {
    eyebrow: '급식기 · 오늘',
    title: '스케줄 급여가 완료됐어요',
    desc: '두 번 급여 후 섭취 시간은 평균 12분, 남은 사료는 35%입니다.',
    tags: ['자동 스케줄', '섭취 속도 모니터링'],
    metrics: [
      { label: '급여 횟수', value: '2회' },
      { label: '총 섭취량', value: '145 g' },
      { label: '섭취 평균 시간', value: '12분' },
    ],
    chart: {
      title: '섭취량(g)',
      subtitle: '최근 5회',
      color: '#68c7a8',
      data: [70, 68, 75, 72, 65],
    },
    notes: ['07:30 · 70g · 빠른 섭취', '18:30 · 75g · 안정적', '예정 · 22:30 스낵 20g'],
  },
  water: {
    eyebrow: '급수기 · 오늘',
    title: '충분히 수분을 섭취했어요',
    desc: '총 음수량은 420 ml, 필터 교체까지 5일 남았습니다.',
    tags: ['필터 모니터링', '수위 안정'],
    metrics: [
      { label: '총 음수량', value: '420 ml' },
      { label: '오늘 목표 달성률', value: '96%' },
      { label: '필터 교체', value: '5일 남음' },
    ],
    chart: {
      title: '음수량(ml)',
      subtitle: '시간대별',
      color: '#8bc7ff',
      data: [80, 60, 120, 70, 90],
    },
    notes: ['08:00 · 80ml', '13:00 · 120ml · 선호 증가', '19:00 · 90ml · 정상'],
  },
  door: {
    eyebrow: '펫도어 · 오늘',
    title: '활동성이 높아요',
    desc: '출입 7회 중 실내 체류 68%, 외부 체류는 평균 14분이에요.',
    tags: ['위치 기록', '안전 알림'],
    metrics: [
      { label: '출입 횟수', value: '7회' },
      { label: '실외 평균 체류', value: '14분' },
      { label: '야간 출입', value: '1회' },
    ],
    chart: {
      title: '체류 시간(분)',
      subtitle: '최근 7회',
      color: '#ffa94d',
      data: [10, 14, 12, 15, 9, 16, 11],
    },
    notes: ['06:40 · 10분 · 산책 후 복귀', '15:10 · 16분 · 외부 활동', '22:10 · 9분 · 야간 출입'],
  },
};

const ensureStyles = () => {
  const hasStylesheet = Array.from(document.styleSheets || []).some((sheet) => {
    const href = sheet.href || '';
    return href.includes('styles.css');
  });

  if (!hasStylesheet) {
    fetch('./styles.css')
      .then((res) => (res.ok ? res.text() : ''))
      .then((css) => {
        if (!css) return;
        const fallback = document.createElement('style');
        fallback.setAttribute('data-inline-fallback', 'true');
        fallback.textContent = css;
        document.head.appendChild(fallback);
      })
      .catch(() => {
        // ignore fetch errors; the page will stay readable without styles
      });
  }
};

if (navToggle && drawer) {
  navToggle.addEventListener('click', () => {
    drawer.classList.toggle('open');
  });
}

window.addEventListener('load', ensureStyles);

const renderChart = (chartEl, chart) => {
  if (!chartEl || !chart) return;
  while (chartEl.firstChild) chartEl.removeChild(chartEl.firstChild);

  const width = 320;
  const height = 180;
  const padding = 20;
  const data = chart.data || [];
  const max = Math.max(...data, 1);
  const barWidth = (width - padding * 2) / (data.length || 1);

  data.forEach((value, index) => {
    const barHeight = ((height - padding * 2) * value) / max;
    const x = padding + index * barWidth + barWidth * 0.1;
    const y = height - padding - barHeight;

    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', x);
    rect.setAttribute('y', y);
    rect.setAttribute('width', barWidth * 0.8);
    rect.setAttribute('height', barHeight);
    rect.setAttribute('rx', 6);
    rect.setAttribute('fill', chart.color || '#5b8def');
    chartEl.appendChild(rect);

    const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label.setAttribute('x', x + barWidth * 0.4);
    label.setAttribute('y', height - padding + 12);
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('fill', '#5f6b85');
    label.setAttribute('font-size', '12');
    label.textContent = index + 1;
    chartEl.appendChild(label);
  });
};

const renderDetail = (deviceKey) => {
  const data = deviceData[deviceKey];
  if (!data) return;

  detailEyebrow.textContent = data.eyebrow;
  detailTitle.textContent = data.title;
  detailDesc.textContent = data.desc;

  detailTags.innerHTML = '';
  data.tags.forEach((tag, idx) => {
    const span = document.createElement('span');
    span.className = `badge${idx === 1 ? ' badge-soft' : ''}`;
    span.textContent = tag;
    detailTags.appendChild(span);
  });

  detailMetrics.innerHTML = '';
  data.metrics.forEach((metric) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${metric.label}</span><strong>${metric.value}</strong>`;
    detailMetrics.appendChild(li);
  });

  detailNotes.innerHTML = '';
  data.notes.forEach((note) => {
    const li = document.createElement('li');
    li.textContent = note;
    detailNotes.appendChild(li);
  });

  chartTitle.textContent = data.chart.title;
  chartSubtitle.textContent = data.chart.subtitle;
  renderChart(detailChart, data.chart);

  chips.forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.device === deviceKey);
  });

  deviceCards.forEach((card) => {
    card.classList.toggle('active', card.dataset.device === deviceKey);
  });
};

chips.forEach((chip) => {
  chip.addEventListener('click', () => renderDetail(chip.dataset.device));
});

deviceCards.forEach((card) => {
  card.addEventListener('click', () => renderDetail(card.dataset.device));
});

renderDetail('toilet');