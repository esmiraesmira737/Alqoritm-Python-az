/* ==========================================================================
   PyDİM — Əsas Tətbiq İdarəedicisi (SPA Router, İrəliləyiş, Tema, Meydança)
   ========================================================================== */

(function (global) {
  var STORAGE_KEY = "pydim_progress_v1";
  var THEME_KEY = "pydim_theme";

  var state = {
    currentView: "home",
    completedIds: {},     // lesson/algorithm/situation IDs marked complete
    quizAnswers: {},      // { qId: { correct: bool, userAnswer: any } }
    quizFilter: "Hamısı",
    cheatSearch: "",
    cheatCategory: "Hamısı"
  };

  // DOM Elements
  var sidebar = document.getElementById("sidebar");
  var sidebarNav = document.getElementById("sidebarNav");
  var sidebarBackdrop = document.getElementById("sidebarBackdrop");
  var mainContent = document.getElementById("mainContent");
  var breadcrumb = document.getElementById("breadcrumb");
  var progressFill = document.getElementById("progressFill");
  var progressStats = document.getElementById("progressStats");
  var progressTrack = document.getElementById("progressTrack");

  var playgroundDrawer = document.getElementById("playgroundDrawer");
  var codeEditor = document.getElementById("codeEditor");
  var stdinInput = document.getElementById("stdinInput");
  var consoleOutput = document.getElementById("consoleOutput");
  var runnerStatus = document.getElementById("runnerStatus");

  // ========================================================================
  // Persistence & Theme
  // ========================================================================

  function loadState() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        var parsed = JSON.parse(saved);
        state.completedIds = parsed.completedIds || {};
        state.quizAnswers = parsed.quizAnswers || {};
      }
    } catch (e) {
      // Ignore storage errors
    }

    var savedTheme = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(savedTheme);
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completedIds: state.completedIds,
          quizAnswers: state.quizAnswers
        })
      );
    } catch (e) {
      // Ignore storage errors
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  }

  // ========================================================================
  // Progress Calculation
  // ========================================================================

  function getTrackableItems() {
    var items = [];
    (global.CURRICULUM_LESSONS || []).forEach(function (l) {
      items.push(l.id);
    });
    (global.CLASSIC_ALGORITHMS || []).forEach(function (a) {
      items.push(a.id);
    });
    (global.QUIZ_QUESTIONS || []).forEach(function (q) {
      items.push("quiz-" + q.id);
    });
    return items;
  }

  function updateProgressUI() {
    var all = getTrackableItems();
    var doneCount = 0;
    (global.CURRICULUM_LESSONS || []).forEach(function (l) {
      if (state.completedIds[l.id]) doneCount++;
    });
    (global.CLASSIC_ALGORITHMS || []).forEach(function (a) {
      if (state.completedIds[a.id]) doneCount++;
    });
    (global.QUIZ_QUESTIONS || []).forEach(function (q) {
      if (state.quizAnswers[q.id] && state.quizAnswers[q.id].correct) doneCount++;
    });

    var total = all.length || 1;
    var pct = Math.round((doneCount / total) * 100);
    progressFill.style.width = pct + "%";
    progressStats.textContent = pct + "% (" + doneCount + "/" + total + ")";
    progressTrack.setAttribute("aria-valuenow", pct);
  }

  function toggleComplete(id) {
    if (state.completedIds[id]) {
      delete state.completedIds[id];
    } else {
      state.completedIds[id] = true;
    }
    saveState();
    updateProgressUI();
    renderSidebar();
    renderCurrentView();
  }

  // ========================================================================
  // Helpers
  // ========================================================================

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function openMobileSidebar(open) {
    if (open) {
      sidebar.classList.add("open");
      sidebarBackdrop.classList.add("open");
    } else {
      sidebar.classList.remove("open");
      sidebarBackdrop.classList.remove("open");
    }
  }

  function navigate(viewId) {
    state.currentView = viewId;
    openMobileSidebar(false);
    renderSidebar();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ========================================================================
  // Playground Controls
  // ========================================================================

  function openPlayground(open) {
    if (open) {
      playgroundDrawer.classList.add("open");
      playgroundDrawer.setAttribute("aria-hidden", "false");
    } else {
      playgroundDrawer.classList.remove("open");
      playgroundDrawer.setAttribute("aria-hidden", "true");
    }
  }

  async function runPlaygroundCode() {
    var code = codeEditor.value;
    var stdin = stdinInput.value;
    runnerStatus.textContent = "İcra edilir...";
    consoleOutput.innerHTML = '<span class="console-placeholder">Hesablanır...</span>';

    var res = await global.PythonRunner.run(code, stdin);
    runnerStatus.textContent = res.ok ? "Uğurlu" : "Xəta";

    if (res.ok) {
      consoleOutput.textContent = res.output;
      consoleOutput.classList.remove("console-error");
    } else {
      consoleOutput.innerHTML =
        (res.output ? escapeHtml(res.output) + "\n" : "") +
        '<span class="console-error">' +
        escapeHtml(res.error) +
        "</span>";
    }
  }

  function launchExampleInPlayground(code, stdin) {
    codeEditor.value = code || "";
    stdinInput.value = stdin || "";
    openPlayground(true);
    runPlaygroundCode();
  }

  // ========================================================================
  // Sidebar Rendering
  // ========================================================================

  function renderSidebar() {
    var lessons = global.CURRICULUM_LESSONS || [];
    var modules = [
      { id: "modul-1", title: "Modul 1: Python Əsasları" },
      { id: "modul-2", title: "Modul 2: Funksiyalar və Metodlar" },
      { id: "modul-3", title: "Modul 3: Alqoritm Növləri" }
    ];

    var html = `
      <div class="nav-group">
        <div class="nav-group-title">Başlanğıc</div>
        <button class="nav-item ${state.currentView === "home" ? "active" : ""}" data-view="home">
          <span class="nav-item-left">🏠 <span class="nav-item-text">Ana Səhifə</span></span>
        </button>
      </div>
    `;

    modules.forEach(function (mod) {
      var modLessons = lessons.filter(function (l) {
        return l.moduleId === mod.id;
      });
      html += `<div class="nav-group"><div class="nav-group-title">${escapeHtml(mod.title)}</div>`;
      modLessons.forEach(function (l) {
        var done = !!state.completedIds[l.id];
        html += `
          <button class="nav-item ${state.currentView === l.id ? "active" : ""}" data-view="${l.id}">
            <span class="nav-item-left"><span class="nav-item-text">${escapeHtml(l.title)}</span></span>
            <span class="nav-status">${done ? "✓" : ""}</span>
          </button>
        `;
      });
      html += `</div>`;
    });

    var algos = global.CLASSIC_ALGORITHMS || [];
    var algDone = algos.filter(function (a) {
      return state.completedIds[a.id];
    }).length;

    var quizCorrect = Object.keys(state.quizAnswers).filter(function (k) {
      return state.quizAnswers[k].correct;
    }).length;

    html += `
      <div class="nav-group">
        <div class="nav-group-title">Modul 4 &amp; İmtahan Hazırlığı</div>
        <button class="nav-item ${state.currentView === "modul-4" ? "active" : ""}" data-view="modul-4">
          <span class="nav-item-left">⚙️ <span class="nav-item-text">Klassik DİM Alqoritmləri</span></span>
          <span class="nav-status">${algDone}/${algos.length}</span>
        </button>
        <button class="nav-item ${state.currentView === "quiz" ? "active" : ""}" data-view="quiz">
          <span class="nav-item-left">📝 <span class="nav-item-text">DİM Test Tapşırıqları</span></span>
          <span class="nav-status">${quizCorrect}/${(global.QUIZ_QUESTIONS || []).length}</span>
        </button>
        <button class="nav-item ${state.currentView === "situations" ? "active" : ""}" data-view="situations">
          <span class="nav-item-left">🧩 <span class="nav-item-text">Situasiya Məsələləri</span></span>
          <span class="nav-status">5</span>
        </button>
        <button class="nav-item ${state.currentView === "cheatsheet" ? "active" : ""}" data-view="cheatsheet">
          <span class="nav-item-left">📚 <span class="nav-item-text">Yaddaş Vərəqi</span></span>
        </button>
      </div>
    `;

    sidebarNav.innerHTML = html;

    sidebarNav.querySelectorAll(".nav-item").forEach(function (btn) {
      btn.addEventListener("click", function () {
        navigate(this.getAttribute("data-view"));
      });
    });
  }

  // ========================================================================
  // View Renderers
  // ========================================================================

  function renderHomeView() {
    breadcrumb.textContent = "Ana Səhifə";
    mainContent.innerHTML = `
      <section class="hero-card">
        <span class="hero-badge">Azərbaycan Məktəb Dərsliyi &amp; DİM Standartları</span>
        <h1>11-ci Sinif və Abituriyentlər üçün Python Öyrənmə Platforması</h1>
        <p>
          Dövlət İmtahan Mərkəzinin (DİM) İnformatika proqramına tam uyğun nəzəriyyə,
          izlənmə cədvəlləri, brauzer daxili Python 3 meydançası, 28 imtahan testi və 5 situasiya məsələsi.
        </p>
        <div class="hero-actions">
          <button class="btn btn-white" data-nav="m1-l1">Dərslərə Başla →</button>
          <button class="btn btn-outline" style="color:#fff;border-color:rgba(255,255,255,0.45);" id="heroPlaygroundBtn">
            &gt;_ Python Meydançasını Aç
          </button>
        </div>
      </section>

      <div class="grid-cards">
        <div class="card card-clickable" data-nav="m1-l1">
          <span class="card-tag">Modul 1</span>
          <h3>Python Əsasları</h3>
          <p>Dəyişənlər, int/float/str/bool/list, //, %, **, məntiqi operatorlar, input() və print(sep, end).</p>
        </div>
        <div class="card card-clickable" data-nav="m2-l1">
          <span class="card-tag">Modul 2</span>
          <h3>Funksiyalar və Metodlar</h3>
          <p>Ədədi funksiyalar, sətir metodları, ümumi funksiyalar və istifadəçi funksiyaları (def, return).</p>
        </div>
        <div class="card card-clickable" data-nav="m3-l1">
          <span class="card-tag">Modul 3</span>
          <h3>Alqoritm Növləri</h3>
          <p>Xətti, budaqlanan (if/elif/else) və dövri (for, while, break, continue) alqoritmlər.</p>
        </div>
        <div class="card card-clickable" data-nav="modul-4">
          <span class="card-tag">Modul 4</span>
          <h3>Klassik DİM Alqoritmləri</h3>
          <p>Diskriminant, faktorial, rəqəmlərə ayırma, Fibonaççi, Armstronq, sadə ədəd, ƏBOB və ƏKOB.</p>
        </div>
        <div class="card card-clickable" data-nav="quiz">
          <span class="card-tag">Praktika</span>
          <h3>28 DİM Test Tapşırığı</h3>
          <p>Kod izləmə, nəticə tapma, xəta aşkarlama və addım-addım izahlı cavablar.</p>
        </div>
        <div class="card card-clickable" data-nav="situations">
          <span class="card-tag">İmtahan</span>
          <h3>5 Situasiya Məsələsi</h3>
          <p>3 alt suallı real DİM situasiya tapşırıqları, daxili kod redaktoru və izahlı həllər.</p>
        </div>
      </div>
    `;

    mainContent.querySelectorAll("[data-nav]").forEach(function (el) {
      el.addEventListener("click", function () {
        navigate(this.getAttribute("data-nav"));
      });
    });

    var heroPg = document.getElementById("heroPlaygroundBtn");
    if (heroPg) {
      heroPg.addEventListener("click", function () {
        openPlayground(true);
      });
    }
  }

  function renderLessonView(lessonId) {
    var lessons = global.CURRICULUM_LESSONS || [];
    var idx = lessons.findIndex(function (l) {
      return l.id === lessonId;
    });
    if (idx === -1) return renderHomeView();

    var lesson = lessons[idx];
    var isDone = !!state.completedIds[lesson.id];
    breadcrumb.textContent = lesson.moduleTitle + " / " + lesson.title;

    var sectionsHtml = lesson.sections
      .map(function (sec, sIdx) {
        var exHtml = "";
        if (sec.example) {
          exHtml = `
            <div class="code-example">
              <div class="code-example-header">
                <span>${escapeHtml(sec.example.title)}</span>
                <button class="run-example-btn" data-sec-idx="${sIdx}">▶ Meydançada İcra Et</button>
              </div>
              <pre><code>${escapeHtml(sec.example.code)}</code></pre>
            </div>
          `;
        }
        return `
          <section class="lesson-section">
            <h2>${escapeHtml(sec.heading)}</h2>
            ${sec.html}
            ${exHtml}
          </section>
        `;
      })
      .join("");

    var prevLesson = idx > 0 ? lessons[idx - 1] : null;
    var nextLesson = idx < lessons.length - 1 ? lessons[idx + 1] : null;

    mainContent.innerHTML = `
      <div class="lesson-header">
        <div>
          <span class="lesson-module-tag">${escapeHtml(lesson.moduleTitle)}</span>
          <h1>${escapeHtml(lesson.title)}</h1>
          <p class="lesson-lead">${escapeHtml(lesson.lead)}</p>
        </div>
        <button class="btn ${isDone ? "btn-success" : "btn-outline"}" id="markCompleteBtn">
          ${isDone ? "✓ Tamamlandı" : "Dərsi Tamamla"}
        </button>
      </div>

      ${sectionsHtml}

      <div class="lesson-footer-nav">
        ${
          prevLesson
            ? `<button class="btn btn-outline" data-nav="${prevLesson.id}">← ${escapeHtml(prevLesson.title)}</button>`
            : `<span></span>`
        }
        ${
          nextLesson
            ? `<button class="btn btn-primary" data-nav="${nextLesson.id}">${escapeHtml(nextLesson.title)} →</button>`
            : `<button class="btn btn-primary" data-nav="modul-4">Modul 4: Klassik Alqoritmlər →</button>`
        }
      </div>
    `;

    document.getElementById("markCompleteBtn").addEventListener("click", function () {
      toggleComplete(lesson.id);
    });

    mainContent.querySelectorAll(".run-example-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sIdx = Number(this.getAttribute("data-sec-idx"));
        var ex = lesson.sections[sIdx].example;
        launchExampleInPlayground(ex.code, ex.stdin || "");
      });
    });

    mainContent.querySelectorAll("[data-nav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        navigate(this.getAttribute("data-nav"));
      });
    });
  }

  function renderModul4View() {
    breadcrumb.textContent = "Modul 4: Klassik DİM Alqoritmləri";
    var algos = global.CLASSIC_ALGORITHMS || [];

    var cardsHtml = algos
      .map(function (alg, idx) {
        var isDone = !!state.completedIds[alg.id];
        var ths = alg.traceHeaders
          .map(function (h) {
            return "<th>" + escapeHtml(h) + "</th>";
          })
          .join("");
        var trs = alg.traceRows
          .map(function (row) {
            return (
              "<tr>" +
              row
                .map(function (cell) {
                  return "<td>" + escapeHtml(cell) + "</td>";
                })
                .join("") +
              "</tr>"
            );
          })
          .join("");

        return `
          <article class="lesson-section">
            <div class="lesson-header" style="margin-bottom:14px;padding-bottom:12px;">
              <div>
                <h2 style="margin:0 0 4px;">${escapeHtml(alg.title)}</h2>
                <p style="margin:0;font-size:0.9rem;">${escapeHtml(alg.subtitle)}</p>
              </div>
              <button class="btn btn-sm ${isDone ? "btn-success" : "btn-outline"}" data-complete-alg="${alg.id}">
                ${isDone ? "✓ Öyrənildi" : "Öyrəndim"}
              </button>
            </div>

            ${alg.explanation}

            <h3>Dəyişənlərin İzlənmə Cədvəli (Trace Table)</h3>
            <div class="table-wrap">
              <table class="data-table trace-table">
                <thead><tr>${ths}</tr></thead>
                <tbody>${trs}</tbody>
              </table>
            </div>

            <div class="code-example">
              <div class="code-example-header">
                <span>Python Kodu (Nümunə Giriş: ${escapeHtml((alg.stdin || "").replace(/\n/g, ", "))})</span>
                <button class="run-example-btn" data-alg-idx="${idx}">▶ Meydançada İcra Et</button>
              </div>
              <pre><code>${escapeHtml(alg.code)}</code></pre>
            </div>
          </article>
        `;
      })
      .join("");

    mainContent.innerHTML = `
      <div class="lesson-header">
        <div>
          <span class="lesson-module-tag">Modul 4</span>
          <h1>Klassik DİM Alqoritmik Məsələləri</h1>
          <p class="lesson-lead">İzlənmə cədvəlləri (trace tables) və interaktiv Python kodları ilə 6 əsas imtahan alqoritmi.</p>
        </div>
      </div>
      ${cardsHtml}
    `;

    mainContent.querySelectorAll("[data-complete-alg]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleComplete(this.getAttribute("data-complete-alg"));
      });
    });

    mainContent.querySelectorAll(".run-example-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-alg-idx"));
        var alg = algos[idx];
        launchExampleInPlayground(alg.code, alg.stdin || "");
      });
    });
  }

  function renderQuizView() {
    breadcrumb.textContent = "DİM Test Tapşırıqları";
    var questions = global.QUIZ_QUESTIONS || [];
    var categories = ["Hamısı", "Əsaslar", "Sətirlər", "Funksiyalar", "Alqoritmlər", "Xəta Tapma"];

    var filtered = questions.filter(function (q) {
      return state.quizFilter === "Hamısı" || q.category === state.quizFilter;
    });

    var correctTotal = Object.keys(state.quizAnswers).filter(function (k) {
      return state.quizAnswers[k].correct;
    }).length;

    var pillsHtml = categories
      .map(function (cat) {
        return `<button class="pill-btn ${state.quizFilter === cat ? "active" : ""}" data-cat="${cat}">${cat}</button>`;
      })
      .join("");

    var cardsHtml = filtered
      .map(function (q, i) {
        var ansState = state.quizAnswers[q.id];
        var bodyHtml = "";

        if (q.type === "mcq") {
          bodyHtml = `<div class="quiz-options">`;
          q.options.forEach(function (opt, optIdx) {
            var cls = "quiz-option";
            if (ansState) {
              if (optIdx === q.answer) cls += " correct";
              else if (ansState.userAnswer === optIdx && !ansState.correct) cls += " wrong";
            }
            bodyHtml += `
              <button class="${cls}" data-qid="${q.id}" data-opt="${optIdx}" ${ansState ? "disabled" : ""}>
                <strong>${String.fromCharCode(65 + optIdx)})</strong> <span>${escapeHtml(opt)}</span>
              </button>
            `;
          });
          bodyHtml += `</div>`;
        } else {
          var val = ansState ? ansState.userAnswer : "";
          bodyHtml = `
            <div class="open-answer-row">
              <input type="text" class="text-input" id="open-input-${q.id}" value="${escapeHtml(val)}" placeholder="Çıxışı yazın..." ${ansState ? "disabled" : ""} />
              <button class="btn btn-primary btn-sm" data-submit-open="${q.id}" ${ansState ? "disabled" : ""}>Yoxla</button>
            </div>
          `;
        }

        var feedbackHtml = "";
        if (ansState) {
          feedbackHtml = `
            <div class="quiz-feedback ${ansState.correct ? "correct" : "wrong"}">
              <strong>${ansState.correct ? "✓ Doğrudur!" : "✕ Yanlışdır."}</strong>
              ${!ansState.correct && q.type === "open" ? " Düzgün cavab: <code>" + escapeHtml(q.acceptedAnswers[0]) + "</code>." : ""}
              <br/>
              <span><strong>İzah:</strong> ${escapeHtml(q.explanation)}</span>
            </div>
          `;
        }

        return `
          <div class="quiz-card">
            <div class="quiz-card-top">
              <span class="quiz-num">Sual ${i + 1} • ${escapeHtml(q.category)} (${q.type === "mcq" ? "Qapalı" : "Açıq"})</span>
              <button class="btn btn-ghost btn-sm" data-run-quiz="${q.id}">▶ Kodu Meydançada Yoxla</button>
            </div>
            <p style="margin:0 0 10px;font-weight:600;">${escapeHtml(q.question)}</p>
            ${
              q.code
                ? `<div class="code-example"><pre><code>${escapeHtml(q.code)}</code></pre></div>`
                : ""
            }
            ${bodyHtml}
            ${feedbackHtml}
          </div>
        `;
      })
      .join("");

    mainContent.innerHTML = `
      <div class="lesson-header">
        <div>
          <span class="lesson-module-tag">Praktika &amp; Qiymətləndirmə</span>
          <h1>DİM Tipli İnteraktiv Test Tapşırıqları</h1>
          <p class="lesson-lead">Proqramın icra nəticəsini tapın, məntiqi xətaları aşkarlayın və addım-addım izahları oxuyun.</p>
        </div>
        <div class="card" style="padding:10px 16px;">
          <strong>Nəticə:</strong> ${correctTotal} / ${questions.length} doğru
        </div>
      </div>

      <div class="quiz-controls">
        <div class="filter-pills">${pillsHtml}</div>
        <button class="btn btn-outline btn-sm" id="resetQuizBtn">Testləri sıfırla</button>
      </div>

      ${cardsHtml}
    `;

    mainContent.querySelectorAll("[data-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.quizFilter = this.getAttribute("data-cat");
        renderQuizView();
      });
    });

    document.getElementById("resetQuizBtn").addEventListener("click", function () {
      state.quizAnswers = {};
      saveState();
      updateProgressUI();
      renderSidebar();
      renderQuizView();
    });

    mainContent.querySelectorAll("[data-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qid = this.getAttribute("data-qid");
        var optIdx = Number(this.getAttribute("data-opt"));
        var q = questions.find(function (item) {
          return item.id === qid;
        });
        state.quizAnswers[qid] = {
          userAnswer: optIdx,
          correct: optIdx === q.answer
        };
        saveState();
        updateProgressUI();
        renderSidebar();
        renderQuizView();
      });
    });

    mainContent.querySelectorAll("[data-submit-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qid = this.getAttribute("data-submit-open");
        var inputEl = document.getElementById("open-input-" + qid);
        var val = (inputEl.value || "").trim();
        if (!val) return;
        var q = questions.find(function (item) {
          return item.id === qid;
        });
        var isOk = q.acceptedAnswers.some(function (acc) {
          return acc.toLowerCase() === val.toLowerCase();
        });
        state.quizAnswers[qid] = {
          userAnswer: val,
          correct: isOk
        };
        saveState();
        updateProgressUI();
        renderSidebar();
        renderQuizView();
      });
    });

    mainContent.querySelectorAll("[data-run-quiz]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qid = this.getAttribute("data-run-quiz");
        var q = questions.find(function (item) {
          return item.id === qid;
        });
        if (q && q.code) launchExampleInPlayground(q.code, "");
      });
    });
  }

  function renderSituationsView() {
    breadcrumb.textContent = "Situasiya Məsələləri";
    var tasks = global.SITUATION_TASKS || [];

    var html = tasks
      .map(function (t, idx) {
        var subHtml = t.subQuestions
          .map(function (sq) {
            return `<div class="situation-subq">${escapeHtml(sq)}</div>`;
          })
          .join("");

        return `
          <section class="situation-card">
            <h2 style="margin-top:0;">${escapeHtml(t.title)}</h2>
            <p>${t.context}</p>
            ${subHtml}

            <div class="situation-editor-box">
              <div class="code-example-header">
                <span>İnteraktiv Həll Redaktoru</span>
                <div style="display:flex;gap:8px;">
                  <button class="btn btn-sm btn-ghost" style="color:#cbd5e1;" data-toggle-sol="${t.id}">İzahlı Həllə Bax</button>
                  <button class="run-example-btn" data-run-sit="${idx}">▶ Kodu İcra Et</button>
                </div>
              </div>
              <textarea class="situation-textarea" id="sit-code-${idx}" spellcheck="false">${escapeHtml(t.starterCode)}</textarea>
              <pre class="situation-console" id="sit-out-${idx}">Nəticə burada görünəcək...</pre>
            </div>

            <div class="solution-panel" id="sol-panel-${t.id}" style="display:none;">
              ${t.solutionExplanation}
              <div class="code-example">
                <div class="code-example-header">
                  <span>Nümunə Tam Həll</span>
                  <button class="run-example-btn" data-load-sol="${idx}">Redaktora Yüklə</button>
                </div>
                <pre><code>${escapeHtml(t.solutionCode)}</code></pre>
              </div>
            </div>
          </section>
        `;
      })
      .join("");

    mainContent.innerHTML = `
      <div class="lesson-header">
        <div>
          <span class="lesson-module-tag">DİM İmtahan Formatı</span>
          <h1>Situasiya Məsələləri (5 Tapşırıq)</h1>
          <p class="lesson-lead">Real həyat ssenarisi əsasında 3 əlaqəli sual: alqoritm analizi, kod tamamlama və funksiya yazılması.</p>
        </div>
      </div>
      ${html}
    `;

    mainContent.querySelectorAll(".situation-textarea").forEach(function (ta) {
      global.PythonRunner.enableTabIndent(ta);
    });

    mainContent.querySelectorAll("[data-run-sit]").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        var idx = Number(this.getAttribute("data-run-sit"));
        var code = document.getElementById("sit-code-" + idx).value;
        var outEl = document.getElementById("sit-out-" + idx);
        outEl.textContent = "Hesablanır...";
        var res = await global.PythonRunner.run(code, "");
        outEl.textContent = res.ok ? res.output : res.error;
        outEl.style.color = res.ok ? "#a7f3d0" : "#fca5a5";
      });
    });

    mainContent.querySelectorAll("[data-toggle-sol]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = this.getAttribute("data-toggle-sol");
        var panel = document.getElementById("sol-panel-" + id);
        var visible = panel.style.display !== "none";
        panel.style.display = visible ? "none" : "block";
        this.textContent = visible ? "İzahlı Həllə Bax" : "Həlli Gizlət";
      });
    });

    mainContent.querySelectorAll("[data-load-sol]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-load-sol"));
        var ta = document.getElementById("sit-code-" + idx);
        ta.value = tasks[idx].solutionCode + "\n";
      });
    });
  }

  function renderCheatSheetView() {
    breadcrumb.textContent = "Yaddaş Vərəqi";
    var items = global.CHEATSHEET_ITEMS || [];
    var cats = ["Hamısı", "Sətir metodları", "Siyahı metodları", "Daxili funksiyalar", "Operatorlar & Escape"];

    var q = state.cheatSearch.toLowerCase();
    var filtered = items.filter(function (it) {
      var matchCat = state.cheatCategory === "Hamısı" || it.cat === state.cheatCategory;
      var matchQ =
        !q ||
        it.syntax.toLowerCase().indexOf(q) !== -1 ||
        it.desc.toLowerCase().indexOf(q) !== -1 ||
        it.example.toLowerCase().indexOf(q) !== -1;
      return matchCat && matchQ;
    });

    var pillsHtml = cats
      .map(function (c) {
        return `<button class="pill-btn ${state.cheatCategory === c ? "active" : ""}" data-cheat-cat="${c}">${c}</button>`;
      })
      .join("");

    var rowsHtml = filtered
      .map(function (it) {
        return `
          <tr>
            <td><span class="card-tag" style="margin:0;">${escapeHtml(it.cat)}</span></td>
            <td><code>${escapeHtml(it.syntax)}</code></td>
            <td>${escapeHtml(it.desc)}</td>
            <td><code>${escapeHtml(it.example)}</code></td>
          </tr>
        `;
      })
      .join("");

    mainContent.innerHTML = `
      <div class="lesson-header">
        <div>
          <span class="lesson-module-tag">İmtahan Öncəsi Təkrar</span>
          <h1>İnteraktiv Yaddaş Vərəqi</h1>
          <p class="lesson-lead">Bütün sətir/siyahı metodları, daxili funksiyalar, operatorlar və escape ardıcıllıqları.</p>
        </div>
      </div>

      <input type="search" id="cheatSearchInput" class="search-bar" value="${escapeHtml(state.cheatSearch)}" placeholder="Funksiya və ya metod axtar (məs: split, sqrt, \\n, sorted)..." />

      <div class="filter-pills" style="margin-bottom:16px;">${pillsHtml}</div>

      <div class="card" style="padding:0;overflow:hidden;">
        <div class="table-wrap" style="margin:0;border:none;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Kateqoriya</th>
                <th>Sintaksis</th>
                <th>İzahı</th>
                <th>Nümunə</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml || '<tr><td colspan="4" style="text-align:center;">Uyğun nəticə tapılmadı.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;

    var searchInput = document.getElementById("cheatSearchInput");
    searchInput.addEventListener("input", function () {
      state.cheatSearch = this.value;
      var cursor = this.selectionStart;
      renderCheatSheetView();
      var newInput = document.getElementById("cheatSearchInput");
      newInput.focus();
      newInput.setSelectionRange(cursor, cursor);
    });

    mainContent.querySelectorAll("[data-cheat-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.cheatCategory = this.getAttribute("data-cheat-cat");
        renderCheatSheetView();
      });
    });
  }

  function renderCurrentView() {
    var v = state.currentView;
    if (v === "home") renderHomeView();
    else if (v === "modul-4") renderModul4View();
    else if (v === "quiz") renderQuizView();
    else if (v === "situations") renderSituationsView();
    else if (v === "cheatsheet") renderCheatSheetView();
    else renderLessonView(v);
  }

  // ========================================================================
  // Init & Global Event Listeners
  // ========================================================================

  function init() {
    loadState();
    renderSidebar();
    updateProgressUI();
    renderCurrentView();

    document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
    document.getElementById("openSidebarBtn").addEventListener("click", function () {
      openMobileSidebar(true);
    });
    document.getElementById("closeSidebarBtn").addEventListener("click", function () {
      openMobileSidebar(false);
    });
    sidebarBackdrop.addEventListener("click", function () {
      openMobileSidebar(false);
    });

    document.getElementById("openPlaygroundBtn").addEventListener("click", function () {
      openPlayground(!playgroundDrawer.classList.contains("open"));
    });
    document.getElementById("closePlaygroundBtn").addEventListener("click", function () {
      openPlayground(false);
    });
    document.getElementById("runCodeBtn").addEventListener("click", runPlaygroundCode);
    document.getElementById("clearCodeBtn").addEventListener("click", function () {
      codeEditor.value = "";
      codeEditor.focus();
    });
    document.getElementById("clearConsoleBtn").addEventListener("click", function () {
      consoleOutput.innerHTML = '<span class="console-placeholder">Konsol təmizləndi.</span>';
    });

    document.getElementById("resetProgressBtn").addEventListener("click", function () {
      if (confirm("Bütün dərs və test irəliləyişiniz sıfırlansın?")) {
        state.completedIds = {};
        state.quizAnswers = {};
        saveState();
        updateProgressUI();
        renderSidebar();
        renderCurrentView();
      }
    });

    global.PythonRunner.enableTabIndent(codeEditor);
    codeEditor.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        runPlaygroundCode();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})(window);
