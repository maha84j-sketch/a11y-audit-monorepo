const form = document.querySelector('#issue-form');
const list = document.querySelector('#issues');
const status = document.querySelector('#status');

function render(issue) {
  const item = document.createElement('li');
  item.textContent = `${issue.title} (${issue.priority} priority)`;
  list.append(item);
}

async function request(options) {
  const res = await fetch('/api/issues', options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const issue = await request({
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    render(issue);
    form.reset();
    status.textContent = `Added: ${issue.title}`;
  } catch (err) {
    status.textContent = `Could not add issue: ${err.message}`;
  }
});

request()
  .then((issues) => issues.forEach(render))
  .catch((err) => { status.textContent = `Could not load issues: ${err.message}`; });
