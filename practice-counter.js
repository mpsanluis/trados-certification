'use strict';

const practiceCounter = document.querySelector('#practice-counter');
const practiceCount = document.querySelector('#practice-count');
let latestPracticeTotal = null;

async function updatePracticeCount(requestId) {
  if (!PRACTICE_COUNTER_URL) return;
  const url = new URL(PRACTICE_COUNTER_URL);
  if (requestId) url.searchParams.set('id', requestId);

  for (let attempt = 0; attempt < (requestId ? 2 : 1); attempt++) {
    try {
      const response = await fetch(url, {
        method: requestId ? 'POST' : 'GET',
        cache: 'no-store',
        keepalive: Boolean(requestId),
        signal: AbortSignal.timeout(5000)
      });
      if (!response.ok) {
        if (response.status < 500) return;
        continue;
      }
      const { total } = await response.json();
      if (Number.isSafeInteger(total) && total >= 0) {
        latestPracticeTotal = Math.max(latestPracticeTotal ?? 0, total);
        renderPracticeCount();
      }
      return;
    } catch {
      // Retry a failed registration with the same ID.
    }
  }
}

function renderPracticeCount() {
  const title = t('globalCount');
  practiceCounter.title = title;
  practiceCounter.setAttribute('aria-label', title + ': ' + (latestPracticeTotal === null
    ? t('globalUnavailable')
    : new Intl.NumberFormat(language.value).format(latestPracticeTotal)));
  practiceCount.textContent = latestPracticeTotal === null
    ? '—'
    : new Intl.NumberFormat(language.value).format(latestPracticeTotal);
}
