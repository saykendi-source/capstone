// ====== KONFIGURASI — sesuaikan setelah deploy Apps Script ======
const API_URL = 'https://script.google.com/macros/s/AKfycbzkD-2LXpcf0aImJ0DP7rwf8QobB7PysbLHXma-Z9i3K7FkY8BIw7rywoVRSg3xwVk/exec';
const LAB_ID = 'LAB-CAPSTONE'; // harus sama dengan CFG.LAB_ID di Code.gs
const STEP_SEC = 30;           // harus sama dengan CFG.STEP_SEC di Code.gs
const LAB_NAME = 'Lab Capstone';

// ====== Helper bersama ======
// POST tanpa header Content-Type → "simple request", jadi tidak kena preflight CORS Apps Script.
async function api(payload) {
  const res = await fetch(API_URL, { method: 'POST', body: JSON.stringify(payload) });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || 'Gagal menghubungi server');
  return data;
}

function fmtHM(ms) {
  if (!ms) return '-';
  return new Date(ms).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' });
}
function fmtDate(ms) {
  return new Date(ms).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Asia/Jakarta' });
}
function fmtDur(min) {
  min = Math.max(0, Math.floor(min));
  const h = Math.floor(min / 60), m = min % 60;
  return h ? `${h} j ${m} m` : `${m} m`;
}
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
