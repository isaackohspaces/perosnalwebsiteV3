const archiveList = document.querySelector('[data-post-archive]');
const siteRoot = new URL('../', document.currentScript.src);
const archive = archiveList.dataset.postArchive;

for (const post of portfolioPosts) {
  if (archive !== 'blog' && archive !== post.category) continue;

  const entry = document.createElement('li');
  const meta = document.createElement('p');
  meta.className = 'meta';
  if (post.date) {
    const date = document.createElement('time');
    date.dateTime = post.date;
    date.textContent = post.dateLabel;
    meta.append(date, ' / ');
  }
  meta.append(post.label);

  const heading = document.createElement('h3');
  const link = document.createElement('a');
  link.href = new URL(post.path, siteRoot).href;
  link.textContent = post.title;
  heading.append(link);

  const summary = document.createElement('p');
  summary.textContent = post.summary;
  entry.append(meta, heading, summary);
  archiveList.append(entry);
}
