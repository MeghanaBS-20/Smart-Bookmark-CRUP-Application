const form = document.getElementById('bookmark-form');
const idInput = document.getElementById('bookmark-id');
const titleInput = document.getElementById('title');
const urlInput = document.getElementById('url');
const saveBtn = document.getElementById('save-btn');
const cancelBtn = document.getElementById('cancel-btn');
const statusEl = document.getElementById('status');
const listEl = document.getElementById('bookmark-list');

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.style.color = isError ? '#d7263d' : '#5f6b7a';
}

function resetForm() {
  idInput.value = '';
  form.reset();
  saveBtn.textContent = 'Add Bookmark';
  cancelBtn.hidden = true;
}

function renderBookmarks(bookmarks) {
  if (bookmarks.length === 0) {
    listEl.innerHTML = '<li>No bookmarks yet.</li>';
    return;
  }

  listEl.innerHTML = bookmarks
    .map(
      (bookmark) => `
      <li class="bookmark-item">
        <div class="bookmark-meta">
          <strong>${bookmark.title}</strong><br>
          <a href="${bookmark.url}" target="_blank" rel="noopener noreferrer">Visit</a>
          <span class="url-text">${bookmark.url}</span>
        </div>
        <div class="row-actions">
          <button type="button" data-action="edit" data-id="${bookmark.id}">Edit</button>
          <button type="button" class="danger" data-action="delete" data-id="${bookmark.id}">Delete</button>
        </div>
      </li>
    `
    )
    .join('');
}

async function fetchBookmarks() {
  try {
    const response = await fetch('/api/bookmarks');
    const data = await response.json();
    renderBookmarks(data);
    setStatus('Bookmarks loaded.');
  } catch (error) {
    setStatus('Failed to load bookmarks.', true);
  }
}

async function saveBookmark(event) {
  event.preventDefault();

  const id = idInput.value;
  const payload = {
    title: titleInput.value.trim(),
    url: urlInput.value.trim(),
  };

  const isEdit = Boolean(id);
  const endpoint = isEdit ? `/api/bookmarks/${id}` : '/api/bookmarks';
  const method = isEdit ? 'PUT' : 'POST';

  try {
    const response = await fetch(endpoint, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Request failed');
    }

    resetForm();
    await fetchBookmarks();
    setStatus(isEdit ? 'Bookmark updated.' : 'Bookmark added.');
  } catch (error) {
    setStatus(error.message, true);
  }
}

async function handleListClick(event) {
  const button = event.target.closest('button');
  if (!button) return;

  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === 'edit') {
    const item = button.closest('.bookmark-item');
    const title = item.querySelector('strong').textContent;
    const url = item.querySelector('.url-text').textContent;

    idInput.value = id;
    titleInput.value = title;
    urlInput.value = url;
    saveBtn.textContent = 'Update Bookmark';
    cancelBtn.hidden = false;
    setStatus('Editing bookmark.');
  }

  if (action === 'delete') {
    try {
      const response = await fetch(`/api/bookmarks/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Delete failed');
      }

      await fetchBookmarks();
      setStatus('Bookmark deleted.');
    } catch (error) {
      setStatus(error.message, true);
    }
  }
}

form.addEventListener('submit', saveBookmark);
listEl.addEventListener('click', handleListClick);
cancelBtn.addEventListener('click', () => {
  resetForm();
  setStatus('Edit canceled.');
});

fetchBookmarks();
