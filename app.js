'use strict';

const labels = {
  es: { title: 'Práctica de Trados Studio 2024', welcome: 'Elige qué practicar', user: 'Nombre de usuario', levels: 'Nivel de práctica', both: 'Ambos niveles', start: 'Empezar', history: 'Historial', date: 'Fecha', level: 'Nivel', score: 'Aciertos / respondidas', empty: 'Aún no hay sesiones guardadas.', correct: 'Correcto', wrong: 'Incorrecto', answer: 'Respuesta correcta', finish: 'Finalizar', next: 'Siguiente', results: 'Resultados', exhausted: 'Has agotado todas las preguntas disponibles.', review: 'Repasar errores', back: 'Volver al inicio', missing: 'Todavía no hay preguntas para esta selección.', localError: 'El navegador no ha podido guardar el historial.', allCorrect: 'Has acertado todas las preguntas del repaso.' },
  en: { title: 'Trados Studio 2024 Practice', welcome: 'Choose what to practise', user: 'Username', levels: 'Practice level', both: 'Both levels', start: 'Start', history: 'History', date: 'Date', level: 'Level', score: 'Correct / answered', empty: 'No sessions saved yet.', correct: 'Correct', wrong: 'Incorrect', answer: 'Correct answer', finish: 'Finish', next: 'Next', results: 'Results', exhausted: 'You have reached the end of the question bank.', review: 'Retry incorrect answers', back: 'Back to start', missing: 'There are no questions for this selection yet.', localError: 'The browser could not save your history.', allCorrect: 'You answered every review question correctly.' }
};

const root = document.querySelector('#app');
const language = document.querySelector('#lang');
let screen = 'home';
let username = '';
let level = '1';
let session;
let notice = '';

function t(key) { return labels[language.value][key]; }
function levelName(value) { return value === 'both' ? t('both') : t('level') + ' ' + value; }
function make(tag, value = '', className = '') {
  const element = document.createElement(tag);
  element.textContent = value;
  element.className = className;
  return element;
}
function button(key, action, className = '') {
  const element = make('button', t(key), className);
  element.type = 'button';
  element.addEventListener('click', action);
  return element;
}
function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}
function keyFor(name) { return 'trados-certification:history:' + name.trim().normalize('NFC'); }
function historyFor(name) {
  if (!name.trim()) return [];
  try {
    const rows = JSON.parse(localStorage.getItem(keyFor(name)) || '[]');
    return Array.isArray(rows) ? rows : [];
  } catch { return []; }
}
function begin(questions, review = false) {
  if (!questions.length) {
    notice = 'missing';
    render();
    return;
  }
  session = { questions: shuffled(questions), index: 0, right: 0, answered: 0, errors: [], order: [], selected: null, review };
  screen = 'quiz';
  notice = '';
  showQuestion();
}
function showQuestion() {
  const question = session.questions[session.index];
  session.selected = null;
  session.order = shuffled(question.en.options.map((_, index) => index));
  render();
}
function finish(exhausted) {
  screen = 'results';
  notice = exhausted && !session.review ? 'exhausted' : '';
  if (!session.review && session.answered) {
    const entry = { date: new Date().toISOString(), level, right: session.right, answered: session.answered };
    try {
      localStorage.setItem(keyFor(username), JSON.stringify([entry, ...historyFor(username)]));
    } catch { session.saveFailed = true; }
  }
  render();
}
function renderHistory(container) {
  container.replaceChildren(make('h2', t('history')));
  const rows = historyFor(username);
  if (!rows.length) {
    container.append(make('p', t('empty')));
    return;
  }
  const table = make('table');
  const headings = table.createTHead().insertRow();
  for (const key of ['date', 'level', 'score']) headings.append(make('th', t(key)));
  const body = table.createTBody();
  for (const { date, level: rowLevel, right, answered } of rows) {
    const row = body.insertRow();
    const day = new Intl.DateTimeFormat(language.value, { dateStyle: 'medium' }).format(new Date(date));
    for (const value of [day, levelName(rowLevel), right + '/' + answered]) row.append(make('td', value));
  }
  container.append(table);
}
function renderHome() {
  root.append(make('h1', t('welcome')));
  const form = make('form');
  const label = make('label', t('user'));
  label.htmlFor = 'username';
  const input = make('input');
  input.id = 'username';
  input.name = 'username';
  input.autocomplete = 'username';
  input.required = true;
  input.maxLength = 60;
  input.value = username;
  const levels = make('fieldset');
  levels.append(make('legend', t('levels')));
  for (const value of ['1', '2', 'both']) {
    const choice = make('label');
    const radio = make('input');
    radio.type = 'radio';
    radio.name = 'level';
    radio.value = value;
    radio.checked = value === level;
    radio.addEventListener('change', () => { level = value; });
    choice.append(radio, levelName(value));
    levels.append(choice);
  }
  const start = make('button', t('start'), 'primary');
  start.type = 'submit';
  form.append(label, input, levels, start);
  const history = make('section');
  input.addEventListener('input', () => {
    username = input.value;
    input.setCustomValidity('');
    renderHistory(history);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    username = input.value.trim();
    if (!username) {
      input.setCustomValidity(t('user'));
      input.reportValidity();
      return;
    }
    begin(QUESTION_BANK.filter(question => (level === 'both' || question.level === Number(level)) && question[language.value]));
  });
  root.append(form, history);
  renderHistory(history);
}
function renderQuiz() {
  const question = session.questions[session.index];
  const { prompt, options, explanation } = question[language.value] || question.en;
  const top = make('div', '', 'row');
  const counter = make('strong', session.right + '/' + session.answered);
  counter.setAttribute('aria-label', t('score') + ' ' + counter.textContent);
  top.append(counter);
  if (level === 'both') top.append(make('span', levelName(question.level)));
  root.append(top, make('h1', prompt));
  for (const index of session.order) {
    const option = make('button', options[index], 'option');
    option.type = 'button';
    if (session.selected !== null) {
      option.disabled = true;
      if (index === question.correct) option.classList.add('right');
      else if (index === session.selected) option.classList.add('wrong');
    }
    option.addEventListener('click', () => {
      if (session.selected !== null) return;
      session.selected = index;
      session.answered++;
      if (index === question.correct) session.right++;
      else session.errors.push(question);
      render();
      document.querySelector('#feedback').focus();
    });
    root.append(option);
  }
  const actions = make('div', '', 'row actions');
  if (session.selected !== null) {
    const correct = session.selected === question.correct;
    const feedback = make('p', t(correct ? 'correct' : 'wrong') + ' · ' + t('answer') + ': ' + options[question.correct], correct ? 'good' : 'bad');
    feedback.id = 'feedback';
    feedback.tabIndex = -1;
    root.append(feedback);
    if (explanation) root.append(make('p', explanation));
  }
  actions.append(button('finish', () => finish(false)));
  if (session.selected !== null) actions.append(button('next', () => {
    session.index++;
    if (session.index === session.questions.length) finish(true);
    else showQuestion();
    root.querySelector('h1').tabIndex = -1;
    root.querySelector('h1').focus();
  }, 'primary'));
  root.append(actions);
}
function renderResults() {
  root.append(make('h1', t('results')), make('p', session.right + '/' + session.answered + ' · ' + t('score')));
  if (session.saveFailed) root.append(make('p', t('localError'), 'bad'));
  if (session.review && !session.errors.length && session.answered) root.append(make('p', t('allCorrect'), 'good'));
  const actions = make('div', '', 'row actions');
  actions.append(button('back', () => { screen = 'home'; notice = ''; render(); }));
  if (session.errors.length) actions.append(button('review', () => begin(session.errors, true), 'primary'));
  root.append(actions);
  const history = make('section');
  root.append(history);
  renderHistory(history);
}
function render() {
  document.documentElement.lang = language.value;
  document.title = t('title');
  document.querySelector('header strong').textContent = t('title');
  root.replaceChildren();
  if (notice) {
    const alert = make('p', t(notice));
    alert.setAttribute('role', 'status');
    root.append(alert);
  }
  if (screen === 'home') renderHome();
  else if (screen === 'quiz') renderQuiz();
  else renderResults();
}

language.addEventListener('change', render);
render();
