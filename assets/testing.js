const form = document.querySelector('#tester-form');
const email = form.querySelector('#google-email');
const appChoices = [...form.querySelectorAll('input[name="app"]')];
const appError = form.querySelector('#app-error');
const composeStatus = form.querySelector('#compose-status');
const requestedApp = new URLSearchParams(location.search).get('app');
const contact = document.querySelector('.test-contact a');

for (const choice of appChoices) {
  choice.checked = choice.dataset.app === requestedApp;
  choice.addEventListener('change', () => {
    if (appChoices.some(option => option.checked)) appError.textContent = '';
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  composeStatus.textContent = '';
  const apps = appChoices.filter(choice => choice.checked).map(choice => choice.value);
  if (!apps.length) {
    appError.textContent = form.dataset.appError;
    appChoices[0].focus();
    return;
  }

  const subject = encodeURIComponent(form.dataset.subject);
  const body = encodeURIComponent([
    form.dataset.accountLabel + ': ' + email.value,
    form.dataset.appsLabel + ': ' + apps.join(', '),
  ].join('\r\n'));

  composeStatus.textContent = form.dataset.composeStatus;
  location.href = contact.href + '?subject=' + subject + '&body=' + body;
});

form.hidden = false;
