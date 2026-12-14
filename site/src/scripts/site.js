    function setLanguage(language) {
      document.documentElement.lang = language;
      document.body.dir = language === "ar" ? "rtl" : "ltr";

      document.querySelectorAll("[data-en][data-ar]").forEach(element => {
        element.textContent =
          language === "ar"
            ? element.dataset.ar
            : element.dataset.en;
      });

      document.querySelectorAll("[data-aria-en][data-aria-ar]").forEach(element => {
        element.setAttribute(
          "aria-label",
          language === "ar" ? element.dataset.ariaAr : element.dataset.ariaEn
        );
      });

      // Links with a version per language (e.g. TESTERS.md / TESTERS.ar.md).
      document.querySelectorAll("[data-href-en][data-href-ar]").forEach(link => {
        link.href =
          language === "ar"
            ? link.dataset.hrefAr
            : link.dataset.hrefEn;
      });

      document.title =
        language === "ar"
          ? "لونا | مساعد ذكاء اصطناعي لسطح المكتب يعمل محليًا على Windows"
          : "Luna AI Desktop Assistant – Local-First AI for Windows";

    }

    // ---- Side menu, section rail, progress bar ---------------------------
    // One list feeds both the drawer and the dot rail: [id, English, Arabic].
    const SECTIONS = [
      ["top",       "Home",          "الرئيسية"],
      ["meet",      "Meet Luna",     "تعرّف على لونا"],
      ["features",  "Why Luna",      "لماذا لونا"],
      ["showcase",  "Showcase",      "استعراض البرنامج"],
      ["privacy",   "Privacy",       "الخصوصية"],
      ["modes",     "Local & Hybrid","محلي وهجين"],
      ["compare",   "Compare",       "مقارنة"],
      ["providers", "Providers",     "المزوّدون"],
      ["tech",      "Technical",     "نظرة تقنية"],
      ["requirements", "Requirements", "المتطلبات"],
      ["faq",       "FAQ",           "الأسئلة الشائعة"],
      ["get",       "Download",      "تحميل"]
    ];

    (function buildNavigation() {
      const rail = document.getElementById("rail");
      const list = document.getElementById("drawerList");
      const drawer = document.getElementById("drawer");
      const menuButton = document.getElementById("menuButton");
      const closeButton = document.getElementById("drawerClose");
      const backdrop = document.getElementById("drawerBackdrop");

      function label(text, en, ar) {
        const span = document.createElement("span");
        span.dataset.en = en;
        span.dataset.ar = ar;
        span.textContent = text;
        return span;
      }

      SECTIONS.forEach(([id, en, ar], index) => {
        const dot = document.createElement("a");
        dot.href = "#" + id;
        dot.dataset.target = id;
        dot.appendChild(label(en, en, ar));
        rail.appendChild(dot);

        const item = document.createElement("li");
        const link = document.createElement("a");
        link.className = "drawer-link";
        link.href = "#" + id;
        link.dataset.target = id;
        const number = document.createElement("span");
        number.className = "num";
        number.textContent = String(index + 1).padStart(2, "0");
        link.append(number, label(en, en, ar));
        item.appendChild(link);
        list.appendChild(item);
      });

      // Highlight the section that crosses the middle of the screen.
      const targets = document.querySelectorAll("[data-target]");

      function setActive(id) {
        targets.forEach(link => {
          const on = link.dataset.target === id;
          link.classList.toggle("active", on);
          if (on) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      }

      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        }, { rootMargin: "-45% 0px -50% 0px" });

        SECTIONS.forEach(([id]) => {
          const section = document.getElementById(id);
          if (section) observer.observe(section);
        });
      }
      setActive("top");

      // Drawer open / close.
      drawer.inert = true;

      function setMenu(open) {
        document.body.classList.toggle("menu-open", open);
        menuButton.setAttribute("aria-expanded", String(open));
        drawer.inert = !open;
        (open ? closeButton : menuButton).focus({ preventScroll: true });
      }

      menuButton.addEventListener("click", () => setMenu(true));
      closeButton.addEventListener("click", () => setMenu(false));
      backdrop.addEventListener("click", () => setMenu(false));
      list.addEventListener("click", event => {
        if (event.target.closest("a")) setMenu(false);
      });
      document.addEventListener("keydown", event => {
        if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
          setMenu(false);
        }
      });

      // Reading progress bar.
      const bar = document.querySelector(".progress span");
      let ticking = false;

      function updateProgress() {
        const root = document.documentElement;
        const max = root.scrollHeight - root.clientHeight;
        const ratio = max > 0 ? Math.min(1, root.scrollTop / max) : 0;
        bar.style.transform = "scaleX(" + ratio + ")";
        ticking = false;
      }

      window.addEventListener("scroll", () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      }, { passive: true });
      updateProgress();
    })();

    // Each language has its own static page; the page declares which one it is.
    const initialLanguage = document.documentElement.lang === "ar" ? "ar" : "en";

    setLanguage(initialLanguage);
