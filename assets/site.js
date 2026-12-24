(function () {
  // Small-screen menu
  var menu = document.getElementById("menu"), menuBtn = document.querySelector(".menu-btn");
  function setMenu(open) { menu.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); }
  menuBtn.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  document.getElementById("yr").textContent = new Date().getFullYear();

  // GitHub Pages has no server side. With a Web3Forms access key (web3forms.com, safe to publish) in FORM_KEY,
  // enquiries are emailed to the address that key belongs to. Without one, or if sending fails, the visitor
  // sends the message to FORM_TO from their own email app.
  var FORM_KEY = "96113a42-6f49-4e18-87f4-7617fdc0de1b";
  var FORM_TO = "partners@ptpscorp.com";
  var form = document.getElementById("contactForm");
  if (!form) return; // topic pages have no form
  var sendBtn = form.querySelector("button");
  var msgs = document.querySelectorAll("#formMsg > [data-msg]");
  function showMsg(name) { msgs.forEach(function (m) { m.hidden = m.getAttribute("data-msg") !== name; }); }

  // hCaptcha, using the shared site key Web3Forms provides. It loads only when the form is near the screen.
  var HCAPTCHA_KEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";
  var captchaBox = document.getElementById("captcha"), captchaId = null, captchaFailed = false;
  function drawCaptcha() {
    if (!window.hcaptcha || !captchaBox) return;
    if (captchaId !== null) { window.hcaptcha.remove(captchaId); captchaId = null; }
    captchaBox.innerHTML = "";
    captchaId = window.hcaptcha.render(captchaBox.appendChild(document.createElement("div")), {
      sitekey: HCAPTCHA_KEY, theme: "dark", hl: document.documentElement.lang,
      size: captchaBox.clientWidth < 303 ? "compact" : "normal",
      callback: function () { showMsg(""); }
    });
  }
  function loadCaptcha() {
    if (captchaBox.dataset.loading) return;
    captchaBox.dataset.loading = "1";
    window.onCaptchaReady = drawCaptcha;
    var s = document.createElement("script");
    s.src = "https://js.hcaptcha.com/1/api.js?render=explicit&onload=onCaptchaReady";
    s.onerror = function () { captchaFailed = true; };
    document.head.appendChild(s);
  }
  form.addEventListener("focusin", loadCaptcha);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries, o) {
      if (entries[0].isIntersecting) { o.disconnect(); loadCaptcha(); }
    }, { rootMargin: "600px" }).observe(form);
  } else loadCaptcha();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.website.value) return;
    var v = { Name: form.name.value, Company: form.company.value, Email: form.email.value, Phone: form.phone.value, Message: form.message.value };
    var subject = "PTPS Saudi Arabia enquiry";
    var mail = form.querySelector("#formMsg a").href = "mailto:" + FORM_TO + "?subject=" + encodeURIComponent(subject) + "&body=" +
      encodeURIComponent("Name: " + v.Name + "\nCompany: " + v.Company + "\nEmail: " + v.Email + "\nPhone: " + v.Phone + "\n\n" + v.Message);
    if (!FORM_KEY) { location.href = mail; return; }
    if (captchaFailed) { showMsg("fail"); return; }
    var token = captchaId === null ? "" : window.hcaptcha.getResponse(captchaId);
    if (!token) { loadCaptcha(); showMsg("captcha"); return; }
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 20000);
    sendBtn.disabled = true;
    showMsg("sending");
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: FORM_KEY, subject: subject, email: v.Email, replyto: v.Email,
        Name: v.Name, Company: v.Company, Phone: v.Phone, Message: v.Message, "h-captcha-response": token,
        Language: document.documentElement.lang === "ar" ? "Arabic" : "English"
      }),
      signal: stop.signal
    }).then(function (r) { return r.json().then(function (d) {
      if (!r.ok || !d.success) throw new Error(r.status);
    }); }).then(function () { form.reset(); showMsg("ok"); }, function () { showMsg("fail"); })
      .then(function () { clearTimeout(timer); sendBtn.disabled = false; window.hcaptcha.reset(captchaId); });
  });
})();
