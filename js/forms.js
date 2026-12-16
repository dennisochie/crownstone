document.querySelectorAll("form[data-fs]").forEach((f) => {
  const q = new URLSearchParams(location.search).get("service"),
    s = f.querySelector("[name=service]");
  if (q && s) [...s.options].some((o) => o.value === q && (s.value = q));
  const msg = f.querySelector(".msg"),
    btn = f.querySelector("button[type=submit]"),
    label = btn.textContent;
  f.onsubmit = async (e) => {
    e.preventDefault();
    msg.className = "msg";
    let ok = true;
    f.querySelectorAll("[required]").forEach((i) => {
      const bad = !i.value.trim() || (i.type === "email" && !/^\S+@\S+\.\S+$/.test(i.value));
      i.classList.toggle("bad", bad);
      i.setAttribute("aria-invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) {
      msg.className = "msg no";
      msg.textContent = "Please fill in the highlighted fields. A valid email address is required.";
      return;
    }
    btn.disabled = true;
    btn.textContent = "Sending…";
    try {
      const r = await fetch(f.action, {
        method: "POST",
        body: new FormData(f),
        headers: { Accept: "application/json" },
      });
      if (!r.ok) throw 0;
      f.reset();
      msg.className = "msg ok";
      msg.textContent =
        "Thank you for contacting Crownstone Gold Solutions. Your enquiry has been received. Our team will get back to you.";
    } catch {
      msg.className = "msg no";
      msg.textContent =
        "Your enquiry could not be sent. Check your connection and try again, or email us directly.";
    }
    btn.disabled = false;
    btn.textContent = label;
  };
});
