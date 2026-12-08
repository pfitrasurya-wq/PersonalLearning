// Loader native berbasis fetch() untuk merakit potongan HTML (components & pages) tanpa race condition
async function loadHTMLPartials() {
  const placeholders = Array.from(document.querySelectorAll('[data-include]'));
  try {
    const loaded = await Promise.all(
      placeholders.map(async (el) => {
        const path = el.getAttribute('data-include');
        const res = await fetch(path);
        if (!res.ok) {
          throw new Error(`Gagal memuat ${path} (HTTP ${res.status})`);
        }
        const html = await res.text();
        return { el, html };
      })
    );

    // Ganti langsung placeholder dengan isi HTML agar struktur flexbox (.app & .main) tetap utuh
    loaded.forEach(({ el, html }) => {
      const tpl = document.createElement('template');
      tpl.innerHTML = html;
      el.replaceWith(tpl.content);
    });

    return true;
  } catch (err) {
    console.error('HTML partial loader error:', err);
    document.body.innerHTML = `
      <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
        <div style="max-width:480px;width:100%;background:#ffffff;border:1px solid #e5e7eb;border-radius:14px;padding:28px;box-shadow:0 10px 30px rgba(0,0,0,0.08);text-align:center;">
          <div style="font-size:32px;margin-bottom:10px;">⚠️</div>
          <h2 style="font-size:18px;font-weight:700;color:#111827;margin-bottom:8px;">Gagal Memuat Komponen HTML</h2>
          <p style="font-size:13px;color:#4b5563;line-height:1.6;margin-bottom:14px;">
            Browser memblokir pemuatan file HTML terpisah (<code>html/components/</code> &amp; <code>html/pages/</code>) jika dibuka langsung lewat <code>file://</code>.
          </p>
          <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:12px;font-size:13px;color:#1e40af;">
            Silakan buka aplikasi melalui web server Laragon:<br/>
            <strong>http://localhost/tes/</strong> (atau virtual host Laragon kamu)
          </div>
        </div>
      </div>
    `;
    return false;
  }
}

(async () => {
  const ok = await loadHTMLPartials();
  if (ok && typeof initAuth === 'function') {
    initAuth();
  }
})();
