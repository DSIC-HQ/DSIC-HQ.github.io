(() => {
  const getBase = () => {
    const cfg = (window.DSIC_CONFIG && window.DSIC_CONFIG.API_BASE_URL) || window.DSIC_API_BASE || "";
    return String(cfg).trim().replace(/\/+$/, "");
  };

  // 1. Live intake forms (report, domain protection, security_review)
  document.querySelectorAll("form[data-live-form]").forEach((form) => {
    const kind = form.getAttribute("data-kind") || "report";
    const isFa = document.documentElement.lang === "fa";
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener(
      "submit",
      async (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();

        const result = form.querySelector("[data-form-result]");
        const base = getBase();
        if (!base) {
          if (result) {
            result.style.color = "#efb6b6";
            result.textContent = isFa
              ? "آدرس سرویس API در فایل public/config.js تنظیم نشده است."
              : "API endpoint is not configured in public/config.js.";
          }
          return;
        }

        const fd = new FormData(form);
        const payload = { kind, lang: isFa ? "fa" : "en" };
        fd.forEach((v, k) => {
          payload[k] = v;
        });

        if (submitBtn) submitBtn.disabled = true;
        if (result) {
          result.style.color = "";
          result.textContent = isFa ? "در حال ارسال درخواست..." : "Submitting request...";
        }

        try {
          const res = await fetch(base + "/api/submissions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.ok) {
            throw new Error(data.error || "HTTP " + res.status);
          }
          form.reset();
          if (result) {
            result.style.color = "#78b99c";
            result.textContent = isFa
              ? `درخواست شما با موفقیت در پایگاه داده ثبت شد. کد پیگیری: ${data.id}`
              : `Your request has been recorded. Reference ID: ${data.id}`;
          }
        } catch (err) {
          if (result) {
            result.style.color = "#efb6b6";
            result.textContent = isFa
              ? "خطا در ارسال درخواست: " + err.message
              : "Submission failed: " + err.message;
          }
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      },
      true
    );
  });

  // 2. Passive Public Website Check (/security-review)
  const checkInput = document.getElementById("checkTarget");
  const checkBtn = document.getElementById("runCheck");
  const checkStatus = document.getElementById("checkStatus");
  const checkResults = document.getElementById("checkResults");

  if (checkInput && checkBtn && checkStatus && checkResults) {
    const isFa = document.documentElement.lang === "fa";
    const base = getBase();

    // Check backend status first to see if ENABLE_PUBLIC_CHECK is active
    if (base) {
      fetch(base + "/")
        .then((r) => r.json())
        .then((info) => {
          if (info && info.publicCheckEnabled) {
            checkInput.disabled = false;
            checkBtn.disabled = false;
            checkStatus.textContent = isFa
              ? "آماده بررسی — یک دامنه عمومی معتبر وارد کنید."
              : "Ready — enter a valid public domain name.";
          } else {
            checkInput.disabled = true;
            checkBtn.disabled = true;
            checkStatus.textContent = isFa
              ? "ابزار بررسی آنلاین در حال حاضر غیرفعال است؛ می‌توانید از فرم درخواست بررسی امنیتی در پایین صفحه استفاده کنید."
              : "Live passive check is currently disabled on the server; you can submit a formal Security Assessment request below.";
          }
        })
        .catch(() => {});
    }

    const run = async () => {
      const target = checkInput.value.trim();
      if (!target) return;
      if (!base) return;

      checkBtn.disabled = true;
      checkResults.hidden = true;
      checkStatus.textContent = isFa ? "در حال بررسی غیرتهاجمی..." : "Running passive checks...";

      try {
        const res = await fetch(base + "/api/check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ target }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) throw new Error(data.error || "HTTP " + res.status);

        checkStatus.textContent = isFa
          ? `بررسی برای ${data.target} انجام شد.`
          : `Passive check completed for ${data.target}.`;

        const headersHtml = Object.entries(data.securityHeaders || {})
          .map(
            ([k, v]) =>
              `<div class="check-line"><span>${k}</span><span class="check-value"><span class="check-pill ${
                v ? "good" : "warn"
              }">${v ? "Present" : "Missing"}</span></span></div>`
          )
          .join("");

        checkResults.innerHTML = `
          <div class="check-panel">
            <h3>DNS & HTTP</h3>
            <div class="check-line"><span>Target</span><span class="check-value">${data.target}</span></div>
            <div class="check-line"><span>Resolved IPs</span><span class="check-value">${(data.dns?.addresses || []).join(", ") || "—"}</span></div>
            <div class="check-line"><span>HTTP Status</span><span class="check-value">${data.http?.status ?? "Unreachable"}</span></div>
            <div class="check-line"><span>Response Time</span><span class="check-value">${data.http?.responseTimeMs ?? "—"} ms</span></div>
            <div class="check-line"><span>Page Title</span><span class="check-value">${(data.http?.title || "—").replace(/</g, "&lt;")}</span></div>
          </div>
          <div class="check-panel">
            <h3>TLS & Security Headers</h3>
            <div class="check-line"><span>HTTPS / TLS</span><span class="check-value">${data.tls?.available ? (data.tls.authorized ? "Valid" : "Invalid / Unverified") : "Not available"}</span></div>
            <div class="check-line"><span>Issuer</span><span class="check-value">${data.tls?.issuer || "—"}</span></div>
            <div class="check-line"><span>Valid Until</span><span class="check-value">${data.tls?.validTo || "—"}</span></div>
            ${headersHtml}
          </div>
        `;
        checkResults.hidden = false;
      } catch (err) {
        checkStatus.textContent = (isFa ? "خطا: " : "Error: ") + err.message;
      } finally {
        checkBtn.disabled = false;
      }
    };

    checkBtn.addEventListener("click", run);
    checkInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") run();
    });
  }

  // 3. Dynamic Publications & Updates from PostgreSQL
  document.querySelectorAll("[data-live-content]").forEach(async (box) => {
    const kind = box.getAttribute("data-live-content");
    const isFa = document.documentElement.lang === "fa";
    const base = getBase();
    if (!base) return;
    try {
      const res = await fetch(`${base}/api/content?kind=${encodeURIComponent(kind)}&lang=${isFa ? "fa" : "en"}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok || !Array.isArray(data.items) || !data.items.length) return;
      box.innerHTML = data.items
        .map(
          (item) => `
          <article class="card" style="padding:20px;border:1px solid var(--border);border-radius:14px;background:var(--surface);margin-bottom:14px">
            <div style="display:flex;justify-content:space-between;gap:10px;font-size:12px;color:var(--muted);margin-bottom:8px">
              <span>${(item.tag || "DSIC").replace(/</g, "&lt;")}</span>
              <time>${new Date(item.createdAt).toLocaleDateString(isFa ? "fa-IR" : "en-US")}</time>
            </div>
            <h3 style="margin:0 0 8px">${item.title.replace(/</g, "&lt;")}</h3>
            <p style="margin:0;color:var(--muted);line-height:1.8">${item.summary.replace(/</g, "&lt;")}</p>
          </article>`
        )
        .join("");
    } catch {}
  });
})();
