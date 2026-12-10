/**
 * Toast.js
 * Clean notification toast helper.
 */

let toastTimer = null;

export function showToast(title, message) {
  let toast = document.getElementById('securityToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'securityToast';
    toast.className = 'security-toast';
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
      <img src="public/assets/icons/shield.svg" alt="" class="icon-svg" style="filter:invert(86%) sepia(42%) saturate(900%) hue-rotate(24deg);margin-top:2px;">
      <div>
        <strong id="securityToastTitle" style="display:block;font-size:0.86rem;color:var(--lime);"></strong>
        <p id="securityToastMsg" style="font-size:0.78rem;color:var(--text-secondary);margin-top:2px;"></p>
      </div>
    `;
    document.body.appendChild(toast);
  }
  const titleEl = document.getElementById('securityToastTitle');
  const msgEl = document.getElementById('securityToastMsg');
  if (titleEl) titleEl.textContent = title || 'Notification';
  if (msgEl) msgEl.textContent = message || '';

  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3600);
}

window.showSecurityToast = showToast;
