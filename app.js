/* Cloverpatch Early Years — Theme Persistence, Daily Rhythm Explorer, Tuition Calculator & Tour Form */
(function () {
  "use strict";

  var THEME_KEY = "cp_theme_v1";
  var VALID_THEMES = ["sunlit-butter", "sky-chalk", "story-dusk"];

  function applyTheme(theme) {
    if (VALID_THEMES.indexOf(theme) === -1) theme = "sunlit-butter";
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    document.querySelectorAll("[data-theme-option]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-theme-option") === theme ? "true" : "false");
    });
  }

  function initThemes() {
    var saved = "sunlit-butter";
    try { saved = localStorage.getItem(THEME_KEY) || "sunlit-butter"; } catch (e) {}
    applyTheme(saved);
    document.querySelectorAll("[data-theme-option]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTheme(btn.getAttribute("data-theme-option"));
      });
    });
  }

  function initMobileMenu() {
    var toggle = document.getElementById("mobile-menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;
    toggle.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Section 1: Daily Rhythm Explorer by Age Room */
  function initDailyRhythm() {
    var rooms = {
      sprouts: {
        name: "Sprouts Room (18–30 Months)",
        ratio: "Ratio 1:4 · Max 8 Children",
        blocks: [
          { t: "08:30", title: "Gentle Arrival & Song Circle", note: "Warm tea for parents, sensory wooden baskets, and familiar greeting songs." },
          { t: "09:30", title: "Clover Garden & Mud Kitchen", note: "Stump stepping stones, watering herb beds, and scooping warm sand." },
          { t: "10:45", title: "Sensory Atelier & Clay", note: "Beeswax crayons, soft terracotta clay, and large-motor finger painting." },
          { t: "11:45", title: "Family-Style Warm Lunch", note: "Scratch-cooked seasonal soup, soft roasted squash, and practicing open cups." },
          { t: "12:45", title: "Cozy Cot Rest & Lullabies", note: "Dimmed linen curtains, individual cotton blankets, and gentle acoustic guitar." },
          { t: "15:00", title: "Afternoon Fruit & Story Rug", note: "Sliced pears, board books, and unhurried outdoor play until pickup." }
        ]
      },
      meadow: {
        name: "Meadow Room (3–4 Years)",
        ratio: "Ratio 1:6 · Max 12 Children",
        blocks: [
          { t: "08:30", title: "Morning Meeting & Weather Watch", note: "Checking the garden rain gauge and planning the morning studio provocations." },
          { t: "09:15", title: "Block Architecture & Practical Life", note: "Unit-block bridges, pouring water pitchers, and baking oat muffins together." },
          { t: "10:30", title: "Reggio Art Atelier", note: "Watercolors, natural loose parts, botanical rubbings, and collaborative murals." },
          { t: "12:00", title: "Oak Table Lunch & Helpers", note: "Children set ceramic bowls, pour water, and share stories over warm lunch." },
          { t: "13:15", title: "Quiet Rest & Audio Tales", note: "Rest time for nappers and calm puzzle/sketching trays for quiet resters." },
          { t: "15:00", title: "Garden Harvest & Music", note: "Picking mint and cherry tomatoes followed by rhythm sticks and movement." }
        ]
      },
      canopy: {
        name: "Canopy Pre-K (4–5 Years)",
        ratio: "Ratio 1:8 · Max 16 Children",
        blocks: [
          { t: "08:30", title: "Journal Sketching & Morning Circle", note: "Story dictation, calendar numeracy, and sharing discoveries from home." },
          { t: "09:30", title: "Inquiry Project & Early Literacy", note: "Hands-on phonics games, seed-to-table science notebooks, and counting beads." },
          { t: "10:45", title: "Woodworking & Studio Atelier", note: "Guided hand-sanding, clay sculpture, and weaving on tabletop wooden looms." },
          { t: "12:00", title: "Community Lunch & Stewardship", note: "Family-style dining, composting scraps for the garden, and table tidying." },
          { t: "13:15", title: "Mindful Quiet Hour", note: "Chapter-book read-alouds, yoga stretches, and independent quiet reading." },
          { t: "14:45", title: "Forest Trail & Peer Games", note: "Cooperative obstacle courses, magnifying-glass bug studies, and reflection." }
        ]
      }
    };

    var nameEl = document.getElementById("rhythm-room-name");
    var ratioEl = document.getElementById("rhythm-ratio");
    var gridEl = document.getElementById("timeline-grid");

    function renderRoom(key) {
      var data = rooms[key] || rooms.sprouts;
      if (nameEl) nameEl.textContent = data.name;
      if (ratioEl) ratioEl.textContent = data.ratio;
      if (gridEl) {
        gridEl.innerHTML = "";
        data.blocks.forEach(function (b) {
          var card = document.createElement("article");
          card.className = "time-card";
          card.innerHTML =
            '<span class="time-slot">' + b.t + '</span>' +
            '<h3 class="time-title">' + b.title + '</h3>' +
            '<p class="time-note">' + b.note + '</p>';
          gridEl.appendChild(card);
        });
      }
    }

    document.querySelectorAll("[data-room-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-room-tab");
        document.querySelectorAll("[data-room-tab]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderRoom(key);
      });
    });

    renderRoom("meadow");
  }

  /* Section 2: Preschool Program & Monthly Tuition Calculator */
  function initTuitionCalculator() {
    var state = {
      age: "meadow",
      days: 5,
      hours: "school"
    };

    var baseRates = {
      sprouts: { half: 920, school: 1240, full: 1520, label: "Sprouts (18–30 mo)", ratio: "1:4 Ratio", milestones: ["Self-feeding with open cups & linen napkins", "Sensory language growth & joyful social play", "Daily outdoor balance & nature discovery"] },
      meadow: { half: 820, school: 1120, full: 1380, label: "Meadow (3–4 yrs)", ratio: "1:6 Ratio", milestones: ["Collaborative block building & conflict resolution", "Watercolor, clay & storytelling expression", "Independent dressing, pouring & garden stewardship"] },
      canopy: { half: 780, school: 1060, full: 1310, label: "Canopy Pre-K (4–5 yrs)", ratio: "1:8 Ratio", milestones: ["Play-based phonemic awareness & story dictation", "Hands-on numeracy, pattern blocks & science journals", "Confident kindergarten readiness without worksheets"] }
    };

    var roomOut = document.getElementById("tuition-room-out");
    var monthlyOut = document.getElementById("tuition-monthly");
    var dailyOut = document.getElementById("tuition-daily");
    var summaryOut = document.getElementById("tuition-summary");
    var milestonesOut = document.getElementById("tuition-milestones");
    var handoffBtn = document.getElementById("tuition-handoff-btn");
    var currentPlanText = "";

    function compute() {
      var cfg = baseRates[state.age];
      var fiveDayRate = cfg[state.hours];
      var baseMonthly = state.days === 3 ? Math.round(fiveDayRate * 0.68) : fiveDayRate;

      var siblingBox = document.getElementById("opt-sibling");
      var lunchBox = document.getElementById("opt-lunch");
      var forestBox = document.getElementById("opt-forest");

      var discount = (siblingBox && siblingBox.checked) ? Math.round(baseMonthly * 0.10) : 0;
      var addons = 0;
      if (lunchBox && lunchBox.checked) addons += 95;
      if (forestBox && forestBox.checked) addons += 60;

      var finalMonthly = baseMonthly - discount + addons;
      var sessionsPerMonth = state.days * 4;
      var dailyRate = finalMonthly / sessionsPerMonth;

      var hoursLabel = state.hours === "half" ? "Half Day (08:30–12:30)" : (state.hours === "school" ? "School Day (08:30–15:30)" : "Full Day (07:30–17:30)");

      if (roomOut) roomOut.textContent = cfg.label + " · " + cfg.ratio;
      if (monthlyOut) monthlyOut.textContent = "$" + finalMonthly.toLocaleString("en-US") + "/mo";
      if (dailyOut) dailyOut.textContent = "$" + dailyRate.toFixed(2) + "/day";
      if (summaryOut) {
        var note = state.days + " days/week · " + hoursLabel;
        if (discount > 0) note += " · Includes $" + discount + "/mo sibling discount (10%).";
        if (addons > 0) note += " · Includes $" + addons + "/mo optional enrichment/meals.";
        summaryOut.textContent = note;
      }
      if (milestonesOut) {
        milestonesOut.innerHTML = "";
        cfg.milestones.forEach(function (m) {
          var li = document.createElement("li");
          li.textContent = m;
          milestonesOut.appendChild(li);
        });
      }

      currentPlanText = cfg.label + " · " + state.days + " Days/wk · " + hoursLabel + " — Est. $" + finalMonthly + "/mo";
    }

    document.querySelectorAll("[data-age-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.age = btn.getAttribute("data-age-opt");
        document.querySelectorAll("[data-age-opt]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        compute();
      });
    });

    document.querySelectorAll("[data-days-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.days = Number(btn.getAttribute("data-days-opt")) || 5;
        document.querySelectorAll("[data-days-opt]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        compute();
      });
    });

    document.querySelectorAll("[data-hours-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.hours = btn.getAttribute("data-hours-opt");
        document.querySelectorAll("[data-hours-opt]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        compute();
      });
    });

    ["opt-sibling", "opt-lunch", "opt-forest"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("change", compute);
    });

    if (handoffBtn) {
      handoffBtn.addEventListener("click", function () {
        var banner = document.getElementById("tour-handoff");
        var bannerText = document.getElementById("tour-handoff-text");
        var planInput = document.getElementById("tour-plan");
        if (planInput) planInput.value = currentPlanText;
        if (banner && bannerText) {
          bannerText.textContent = "Program Plan Attached: " + currentPlanText;
          banner.classList.add("is-visible");
        }
        var target = document.getElementById("tour");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    }

    compute();
  }

  /* Section 4: Campus Tour Form */
  function initTourForm() {
    var form = document.getElementById("tour-form");
    if (!form) return;

    var errorBox = document.getElementById("tour-error");
    var confirmBox = document.getElementById("tour-confirm");
    var codeEl = document.getElementById("tour-code");
    var detailEl = document.getElementById("tour-detail");
    var resetBtn = document.getElementById("tour-reset-btn");
    var clearBtn = document.getElementById("clear-handoff-btn");

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        var banner = document.getElementById("tour-handoff");
        var planInput = document.getElementById("tour-plan");
        if (banner) banner.classList.remove("is-visible");
        if (planInput) planInput.value = "General Preschool Tour";
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var parent = (document.getElementById("tour-parent").value || "").trim();
      var email = (document.getElementById("tour-email").value || "").trim();
      var child = (document.getElementById("tour-child").value || "").trim();
      var windowSlot = document.getElementById("tour-window").value;
      var plan = (document.getElementById("tour-plan").value || "").trim();

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (parent.length < 2 || !emailOk || child.length < 1) {
        if (errorBox) {
          errorBox.textContent = "Please enter a parent/guardian name, a valid email address, and your child's name.";
          errorBox.classList.add("is-visible");
        }
        return;
      }

      if (errorBox) errorBox.classList.remove("is-visible");
      var code = "CP-" + (1000 + Math.floor(Math.random() * 9000));
      if (codeEl) codeEl.textContent = "Tour Confirmation: " + code;
      if (detailEl) {
        detailEl.textContent =
          "We look forward to welcoming " + parent + " and " + child + " (" + email + ") during " +
          windowSlot + " at 412 Linden Ave. Attached program note: " + plan + ".";
      }
      form.style.display = "none";
      if (confirmBox) confirmBox.classList.add("is-visible");
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        form.style.display = "block";
        if (confirmBox) confirmBox.classList.remove("is-visible");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemes();
    initMobileMenu();
    initDailyRhythm();
    initTuitionCalculator();
    initTourForm();
  });
})();
