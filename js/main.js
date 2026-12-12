const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const hd = $("header"),
  on = () => hd.classList.toggle("solid", scrollY > 40);
on();
addEventListener("scroll", on, { passive: true });
$(".burger").onclick = (e) => {
  const o = $(".menu").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", o);
};
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
$$(".rv").forEach((el) => io.observe(el));
$$("[data-car]").forEach(
  (b) =>
    (b.onclick = () => {
      const c = $(".car");
      c.scrollBy({ left: +b.dataset.car * 320, behavior: "smooth" });
    }),
);
$$(".steps button").forEach(
  (b) =>
    (b.onclick = () => {
      $$(".steps button").forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
      $(".pv").textContent = b.dataset.t;
    }),
);
/*
const dlg = $("dialog");
$$(".vid").forEach(
  (v) =>
    (v.onclick = () => {
      const id = v.dataset.yt,
        box = $(".box", dlg);
      box.innerHTML =
        id && !id.includes("YOUR")
          ? `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" allow="autoplay;fullscreen" allowfullscreen title="${v.dataset.title}"></iframe>`
          : `<p>Video coming soon.<br>Add a YouTube or Vimeo ID to this thumbnail in the page source.</p>`;
      dlg.showModal();
    }),
);
if (dlg) {
  const stop = () => {
    $(".box", dlg).innerHTML = "";
    dlg.close();
  };
  $(".x", dlg).onclick = stop;
  dlg.onclick = (e) => e.target === dlg && stop();
  dlg.onclose = () => ($(".box", dlg).innerHTML = "");
}
*/
$$(".chips button").forEach(
  (b) =>
    (b.onclick = () => {
      $$(".chips button").forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
      $$("[data-cat]").forEach(
        (p) => (p.hidden = b.dataset.f !== "all" && p.dataset.cat !== b.dataset.f),
      );
    }),
);
