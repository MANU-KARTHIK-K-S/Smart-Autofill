document.addEventListener('DOMContentLoaded', () => {
  const fieldsContainer = document.getElementById('fieldsContainer');
  const addFieldBtn = document.getElementById('addFieldBtn');
  const saveBtn = document.getElementById('saveBtn');
  const status = document.getElementById('status');

  // Load existing data
  chrome.storage.sync.get(['profileData'], (data) => {
    const profile = data.profileData || [
      { key: 'Job Title', value: '' },
      { key: 'Company', value: '' }
    ];
    profile.forEach(field => addFieldRow(field.key, field.value));
  });

  function addFieldRow(key = '', value = '') {
    const row = document.createElement('div');
    row.className = 'field-row';
    
    row.innerHTML = `
      <input type="text" class="key-input" placeholder="Field" value="${key}">
      <input type="text" class="val-input" placeholder="Value" value="${value}">
      <button class="remove-btn">X</button>
    `;

    row.querySelector('.remove-btn').addEventListener('click', () => row.remove());
    fieldsContainer.appendChild(row);
  }

  addFieldBtn.addEventListener('click', () => addFieldRow());

  saveBtn.addEventListener('click', () => {
    const rows = document.querySelectorAll('.field-row');
    const profileData = [];

    rows.forEach(row => {
      const key = row.querySelector('.key-input').value.trim();
      const value = row.querySelector('.val-input').value.trim();
      if (key) {
        profileData.push({ key, value });
      }
    });

    chrome.storage.sync.set({ profileData }, () => {
      status.textContent = 'Settings saved!';
      setTimeout(() => { status.textContent = ''; }, 2000);
    });
  });
});