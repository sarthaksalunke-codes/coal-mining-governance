const modal = document.getElementById('modalBackdrop');
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function openReport() {
  modal.hidden = false;
  modal.style.display = 'grid';
  document.body.style.overflow = 'hidden';
}

function closeReport() {
  modal.hidden = true;
  modal.style.display = 'none';
  document.body.style.overflow = '';
}

document.getElementById('reportButton').addEventListener('click', openReport);
document.getElementById('closeModal').addEventListener('click', closeReport);
modal.addEventListener('click', (event) => { if (event.target === modal) closeReport(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !modal.hidden) closeReport(); });

document.getElementById('saveDraft').addEventListener('click', () => { closeReport(); showToast('Field report saved as a local draft.'); });
document.getElementById('reportForm').addEventListener('submit', (event) => {
  event.preventDefault();
  closeReport();
  showToast('Report submitted â€” geo-tag and timestamp added.');
  event.target.reset();
});

document.getElementById('reviewButton').addEventListener('click', () => {
  document.getElementById('compliance').scrollIntoView({ behavior: 'smooth', block: 'center' });
  showToast('Showing the compliance items requiring attention.');
});
document.getElementById('exportButton').addEventListener('click', () => showToast('Governance pulse report prepared for download.'));
document.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => {
  document.querySelectorAll('nav a').forEach((item) => item.classList.remove('active'));
  link.classList.add('active');
}));

