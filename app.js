/* ==========================================================================
   Interactive Presentation Engine — Fixed Backdrop + Motion Doctrine + Slide 7 A/B
   ========================================================================== */
(function () {
  "use strict";

  const STAGE_W = 1600;
  const STAGE_H = 900;

  const stage = document.getElementById("stage");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const counterEl = document.getElementById("slideCounter");
  const totalSlides = slides.length;

  let currentSlideIdx = 0; // 0-based (Slide 7 is index 6)

  /* ------------------------------------------------------------------------
     1. Responsive 16:9 Stage Scaling (Zero Scrollbars)
     ------------------------------------------------------------------------ */
  function scaleStage() {
    const scale = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
    stage.style.transform = `scale(${scale})`;
  }

  window.addEventListener("resize", scaleStage);
  scaleStage();

  /* ------------------------------------------------------------------------
     2. Slide 7 — 5 Rounds with Authentic LinkedIn Mini-Card Previews
        (Inspired by linkedin_tip1..6.png + pfp_tip1.png / pfp.jpg)
     ------------------------------------------------------------------------ */
  const AB_ROUNDS = [
    {
      id: 1,
      badge: "Test A/B · 1/5 — En-tête, Photo (60 %), Bannière & URL",
      title: "Quelle configuration d'en-tête inspire confiance et active les filtres Alumni ?",
      correctSide: "B",
      scrollTargetId: "sec-header",
      scrollOffset: 0,
      weakHtml: `
        <div class="ab-mini-li">
          <div class="ab-mini-banner ab-mini-banner--weak"></div>
          <div class="ab-mini-head">
            <img src="assets/people/pfp-far.jpg" alt="" class="ab-mini-av" />
            <div class="ab-mini-name">Yassine El Amrani</div>
            <div class="ab-mini-hl">EMSI (texte libre, non lié) · Bandeau gris</div>
            <span class="ab-mini-url">linkedin.com/in/yassine-84920a1b2</span>
          </div>
        </div>
      `,
      strongHtml: `
        <div class="ab-mini-li">
          <div class="ab-mini-banner ab-mini-banner--strong">Big Data &amp; IA · Backend</div>
          <div class="ab-mini-head">
            <img src="assets/people/pfp-strong.jpg" alt="" class="ab-mini-av" />
            <div class="ab-mini-name">Yassine El Amrani ✓</div>
            <div class="ab-mini-hl">Photo cadrée (~60 %) · EMSI &amp; Entreprise liées</div>
            <span class="ab-mini-url">linkedin.com/in/yassine-el-amrani</span>
          </div>
        </div>
      `,
      tip: "Photo cadrée (~60 % visage), bannière métier, URL propre et rattachement officiel activent les filtres Alumni Recruiter.",
      source: "Sources : LinkedIn Help Center ; LinkedIn Engineering — Building the LinkedIn Knowledge Graph.",
      previewLabel: "Round 1/5 appliqué : URL propre, photo cadrée (60 %), bannière & entités liées.",
      apply: applyRound1
    },
    {
      id: 2,
      badge: "Test A/B · 2/5 — Titre (Headline SEO · « Say what you do »)",
      title: "Quel titre remonte dans les recherches booléennes des recruteurs ?",
      correctSide: "A",
      scrollTargetId: "sec-header",
      scrollOffset: 70,
      weakHtml: `
        <div class="ab-mini-li">
          <div class="ab-mini-pad">
            <div class="ab-mini-name">Yassine El Amrani</div>
            <div class="ab-mini-hl" style="color:#666;margin-top:6px;">
              « Étudiant 4IIR | Motivé &amp; Créatif | En recherche de stage PFE »
            </div>
            <div class="ab-mini-meta">Rabat · 500+ relations — aucun mot-clé technique indexable.</div>
          </div>
        </div>
      `,
      strongHtml: `
        <div class="ab-mini-li">
          <div class="ab-mini-pad">
            <div class="ab-mini-name">Yassine El Amrani ✓</div>
            <div class="ab-mini-hl" style="font-weight:700;margin-top:6px;">
              « Élève Ingénieur Big Data &amp; IA | Java, Python, ML | Conception de solutions Data &amp; Backend »
            </div>
            <div class="ab-mini-meta">Formule [Intitulé standard] | [Stack] | [Valeur apportée].</div>
          </div>
        </div>
      `,
      tip: "Bannir « En recherche active » ; dire exactement ce que vous faites avec les mots-clés exacts des recruteurs.",
      source: "Sources : LinkedIn Career Advice ; LinkedIn Engineering — Building the LinkedIn Knowledge Graph.",
      previewLabel: "Round 2/5 appliqué : Titre SEO orienté poste, stack technique et valeur.",
      apply: applyRound2
    },
    {
      id: 3,
      badge: "Test A/B · 3/5 — Infos (« Lead with a result ») & Sélection",
      title: "Quelle présentation convertit le recruteur en moins de 10 secondes ?",
      correctSide: "B",
      scrollTargetId: "sec-bio",
      scrollOffset: -18,
      weakHtml: `
        <div class="ab-mini-li">
          <div class="ab-mini-pad">
            <h5>Infos</h5>
            <p style="color:#666;">« Je suis un étudiant passionné, sérieux et dynamique qui aime l'informatique... <span style="color:#888;">...voir plus</span> »</p>
            <div class="ab-mini-meta" style="margin-top:10px;padding-top:8px;border-top:1px solid #eee;"><strong>Ma sélection :</strong> vide ou simple certificat de cours en ligne.</div>
          </div>
        </div>
      `,
      strongHtml: `
        <div class="ab-mini-li">
          <div class="ab-mini-pad">
            <h5>Infos</h5>
            <p><strong>« Je conçois des backends Java/Data. Chez FinTech Solutions, mon architecture a réduit la facturation de 35 %... »</strong></p>
            <div class="ab-mini-meta" style="margin-top:10px;padding-top:8px;border-top:1px solid #eee;"><strong>Ma sélection :</strong> 1 étude de cas chiffrée + CV PDF + GitHub.</div>
          </div>
        </div>
      `,
      tip: "Ouvrir les 2 premières lignes par un résultat concret et épingler une étude de cas + CV + GitHub dans Sélection.",
      source: "Sources : LinkedIn Official Blog ; LinkedIn Profile Best Practices.",
      previewLabel: "Round 3/5 appliqué : Bio orientée résultat + 3 preuves de travail épinglées.",
      apply: applyRound3
    },
    {
      id: 4,
      badge: "Test A/B · 4/5 — Expériences (« Write what shipped » · XYZ)",
      title: "Quelle description d'expérience prouve votre impact réel ?",
      correctSide: "A",
      scrollTargetId: "sec-experience",
      scrollOffset: -40,
      weakHtml: `
        <div class="ab-mini-li">
          <div class="ab-mini-pad">
            <h5>Stagiaire Développeur Java · FinTech Solutions</h5>
            <ul style="color:#666;">
              <li>Développement d'une application de gestion en Java</li>
              <li>Travail avec l'équipe technique</li>
              <li>Participation aux réunions de suivi</li>
            </ul>
          </div>
        </div>
      `,
      strongHtml: `
        <div class="ab-mini-li">
          <div class="ab-mini-pad">
            <h5>Stagiaire Développeur Java · FinTech Solutions</h5>
            <ul>
              <li><strong>Livré</strong> une app Java/MariaDB : temps de facturation <strong>-35 %</strong></li>
              <li><strong>Conçu</strong> l'architecture MVC 3-tiers &amp; indexation SQL</li>
              <li><strong>Déployé</strong> en production avec tests automatisés</li>
            </ul>
          </div>
        </div>
      `,
      tip: "Remplacer la liste de tâches par la formule XYZ : « Accompli [X], mesuré par [Y], en faisant [Z] ».",
      source: "Sources : Laszlo Bock / Google Career Advice ; LinkedIn Talent Blog.",
      previewLabel: "Round 4/5 appliqué : Expérience réécrite selon la formule XYZ chiffrée.",
      apply: applyRound4
    },
    {
      id: 5,
      badge: "Test A/B · 5/5 — Activité, Bénévolat, Compétences & Recommandations",
      title: "Quel profil maximise la crédibilité sociale et le score de matching ?",
      correctSide: "B",
      scrollTargetId: "sec-credibility",
      scrollOffset: -24,
      weakHtml: `
        <div class="ab-mini-li">
          <div class="ab-mini-pad">
            <h5>Activité &amp; Preuve sociale</h5>
            <ul style="color:#666;">
              <li>Seulement des reposts / likes passifs (aucun travail partagé)</li>
              <li>2 compétences vagues (<em>Informatique</em>, <em>Travail en équipe</em>)</li>
              <li>Aucun bénévolat · 0 recommandation reçue</li>
            </ul>
          </div>
        </div>
      `,
      strongHtml: `
        <div class="ab-mini-li">
          <div class="ab-mini-pad">
            <h5>Activité &amp; Preuve sociale</h5>
            <ul>
              <li><strong>Posts originaux</strong> (avant/après projet, retours techniques)</li>
              <li><strong>5+ compétences ciblées</strong> validées (Java, Python, SQL, ML)</li>
              <li><strong>Bénévolat</strong> (Club EMSI) + recommandations de pairs/tuteurs</li>
            </ul>
          </div>
        </div>
      `,
      tip: "Partager son propre travail + 5+ compétences + bénévolat (+40 % des recruteurs le valorisent comme expérience pro).",
      source: "Sources : LinkedIn Talent Solutions ; LinkedIn Economic Graph.",
      previewLabel: "Profil 100 % optimisé (5/5) ! Appuyez sur → ou Espace pour le Chapitre 3.",
      apply: applyRound5
    }
  ];

  /* ------------------------------------------------------------------------
     3. Slide 7 DOM References & State
     ------------------------------------------------------------------------ */
  const abProfileStage = document.getElementById("abProfileStage");
  const liProfileScroller = document.getElementById("liProfileScroller");
  const abModalOverlay = document.getElementById("abModalOverlay");
  const abRoundBadge = document.getElementById("abRoundBadge");
  const abProgressDots = Array.from(document.querySelectorAll("#abProgressDots .ab-dot"));
  const abModalTitle = document.getElementById("abModalTitle");
  const abOptA = document.getElementById("abOptA");
  const abOptB = document.getElementById("abOptB");
  const abOptABody = document.getElementById("abOptABody");
  const abOptBBody = document.getElementById("abOptBBody");
  const abFeedbackBar = document.getElementById("abFeedbackBar");
  const abTipText = document.getElementById("abTipText");
  const abTipSource = document.getElementById("abTipSource");
  const abApplyBtn = document.getElementById("abApplyBtn");
  const abPreviewToast = document.getElementById("abPreviewToast");
  const abPreviewText = document.getElementById("abPreviewText");
  const abNextBtn = document.getElementById("abNextBtn");
  const profProgressPill = document.getElementById("prof-progress-pill");

  const profUrlWrap = document.getElementById("prof-url-wrap");
  const profUrlText = document.getElementById("prof-url-text");
  const secHeader = document.getElementById("sec-header");
  const profBanner = document.getElementById("prof-banner");
  const profBannerText = document.getElementById("prof-banner-text");
  const profAvatar = document.getElementById("prof-avatar");
  const liVerifiedIcon = document.getElementById("li-verified-icon");
  const profAffiliations = document.getElementById("prof-affiliations");
  const secHeadline = document.getElementById("sec-headline");
  const profHeadlineText = document.getElementById("prof-headline-text");
  const secBio = document.getElementById("sec-bio");
  const secFeatured = document.getElementById("sec-featured");
  const profBioContent = document.getElementById("prof-bio-content");
  const profFeaturedContent = document.getElementById("prof-featured-content");
  const secExperience = document.getElementById("sec-experience");
  const profExpDesc = document.getElementById("prof-exp-desc");
  const secCredibility = document.getElementById("sec-credibility");
  const profCredContent = document.getElementById("prof-cred-content");

  const abState = {
    roundIndex: 0,      // 0..4
    phase: "question",  // "question" | "feedback" | "preview"
    appliedCount: 0
  };

  /* ------------------------------------------------------------------------
     4. Smooth Scroll-Down / Reverse-Scroll Helper
     ------------------------------------------------------------------------ */
  function scrollToRoundSection(roundIdx, smooth = true) {
    const round = AB_ROUNDS[roundIdx];
    if (!round || !liProfileScroller) return;
    if (roundIdx === 0) {
      liProfileScroller.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
      return;
    }
    const targetEl = document.getElementById(round.scrollTargetId);
    if (!targetEl) return;
    const topPos = Math.max(0, targetEl.offsetTop + (round.scrollOffset || 0));
    liProfileScroller.scrollTo({ top: topPos, behavior: smooth ? "smooth" : "auto" });
  }

  /* ------------------------------------------------------------------------
     5. Profile Live-Injection Helpers (Rounds 1..5 + Reset)
     ------------------------------------------------------------------------ */
  function clearActiveUpgradeHighlights() {
    [profUrlWrap, secHeader, secHeadline, secBio, secFeatured, secExperience, secCredibility].forEach((el) => {
      if (el) el.classList.remove("is-upgraded");
    });
  }

  function applyRound1() {
    clearActiveUpgradeHighlights();
    profUrlText.textContent = "www.linkedin.com/in/yassine-el-amrani";
    profUrlWrap.classList.add("is-upgraded");

    profBanner.className = "li-banner li-banner--strong";
    profBannerText.innerHTML = `BIG DATA &amp; IA · ARCHITECTURE BACKEND<span>Java · Python · Machine Learning · yassine-elamrani.dev</span>`;

    profAvatar.className = "li-avatar li-avatar--strong";
    liVerifiedIcon.classList.add("is-visible");

    profAffiliations.innerHTML = `
      <div class="affil-item"><span class="affil-dot affil-dot--emsi">EM</span><span>EMSI — École Marocaine des Sciences de l'Ingénieur</span></div>
      <div class="affil-item"><span class="affil-dot affil-dot--corp">FS</span><span>FinTech Solutions Maroc</span></div>
    `;

    secHeader.classList.add("is-upgraded");
    document.getElementById("badge-round-1").classList.add("is-visible");
  }

  function applyRound2() {
    clearActiveUpgradeHighlights();
    profHeadlineText.textContent = "Élève Ingénieur Big Data & IA | Java, Python, ML | Conception de solutions Data & Backend";
    profHeadlineText.className = "li-headline li-headline--strong";

    secHeadline.classList.add("is-upgraded");
    document.getElementById("badge-round-2").classList.add("is-visible");
  }

  function applyRound3() {
    clearActiveUpgradeHighlights();
    profBioContent.className = "li-bio-text";
    profBioContent.innerHTML = `
      <div class="bio-strong-lead">Je conçois des solutions Data &amp; Backend en Java/Python. Chez FinTech Solutions, mon architecture MVC a réduit le temps de facturation de 35 % en 6 semaines.</div>
      <div class="bio-strong-bullets">✓ Pipelines Big Data &amp; ML · ✓ Optimisation SQL / MariaDB · ✓ Architectures propres testées</div>
      <div class="bio-seo-pills">
        <span>Java</span><span>Spring Boot</span><span>Python</span><span>MariaDB / SQL</span><span>Machine Learning</span><span>Docker</span>
      </div>
    `;

    profFeaturedContent.className = "featured-grid";
    profFeaturedContent.innerHTML = `
      <div class="feat-item">
        <div class="feat-thumb feat-thumb--ml">ÉTUDE DE CAS · -35 %</div>
        <div class="feat-body">
          <strong>Refonte Facturation Java / SQL</strong>
          <span>Lien · Benchmark complet</span>
        </div>
      </div>
      <div class="feat-item">
        <div class="feat-thumb">CV PDF · 1 PAGE</div>
        <div class="feat-body">
          <strong>CV Ingénieur Big Data &amp; IA</strong>
          <span>Télécharger · 2026</span>
        </div>
      </div>
      <div class="feat-item">
        <div class="feat-thumb feat-thumb--gh">GITHUB PORTFOLIO</div>
        <div class="feat-body">
          <strong>12 dépôts Java, Python &amp; IA</strong>
          <span>github.com/yassine-elamrani</span>
        </div>
      </div>
    `;

    secBio.classList.add("is-upgraded");
    secFeatured.classList.add("is-upgraded");
    document.getElementById("badge-round-3").classList.add("is-visible");
  }

  function applyRound4() {
    clearActiveUpgradeHighlights();
    profExpDesc.className = "li-exp-desc li-exp-desc--strong";
    profExpDesc.innerHTML = `
      • <strong>Livré</strong> une application <strong>Java / MariaDB</strong> réduisant le temps de facturation de <strong>35 %</strong>.<br />
      • <strong>Conçu</strong> une architecture <strong>MVC 3-tiers</strong> et optimisé les requêtes SQL critiques.<br />
      • <strong>Déployé</strong> des tests automatisés couvrant 85 % des flux métier.
      <br /><span class="xyz-tag">Formule XYZ : Action [X] · Mesure [Y] · Méthode [Z]</span>
    `;

    secExperience.classList.add("is-upgraded");
    document.getElementById("badge-round-4").classList.add("is-visible");
  }

  function applyRound5() {
    clearActiveUpgradeHighlights();
    profCredContent.innerHTML = `
      <div class="cred-block">
        <span class="cred-label">Activité récente (Travaux originaux)</span>
        <div class="cred-strong-item"><strong>Yassine a publié · 2 j :</strong> « Avant / Après : comment nous avons réduit le temps de facturation de 35 % » · <strong>128 réactions · 24 commentaires</strong></div>
      </div>
      <div class="cred-block">
        <span class="cred-label">Compétences clés (6 validées)</span>
        <div class="skill-chips">
          <span class="skill-chip">Java ✓ 9</span>
          <span class="skill-chip">Python ✓ 8</span>
          <span class="skill-chip">SQL / MariaDB ✓ 7</span>
          <span class="skill-chip">Spring Boot ✓ 6</span>
          <span class="skill-chip">Machine Learning ✓ 5</span>
          <span class="skill-chip">Architecture MVC ✓ 5</span>
        </div>
      </div>
      <div class="cred-block">
        <span class="cred-label">Bénévolat &amp; Recommandations (2 reçues)</span>
        <div class="cred-reco"><strong>Mentor Club Tech EMSI</strong> · « Yassine allie rigueur d'architecture et vraie autonomie sur Java/Data. » — <strong>Encadrant FinTech Solutions</strong></div>
      </div>
    `;

    secCredibility.classList.add("is-upgraded");
    document.getElementById("badge-round-5").classList.add("is-visible");
  }

  function resetProfileToWeak() {
    clearActiveUpgradeHighlights();
    for (let i = 1; i <= 5; i++) {
      document.getElementById(`badge-round-${i}`).classList.remove("is-visible");
    }

    profUrlText.textContent = "www.linkedin.com/in/yassine-84920a1b2";
    profBanner.className = "li-banner li-banner--weak";
    profBannerText.innerHTML = "";
    profAvatar.className = "li-avatar li-avatar--weak";
    liVerifiedIcon.classList.remove("is-visible");
    profAffiliations.innerHTML = `
      <div class="affil-item affil-item--weak">
        <span class="affil-dot"></span>
        <span>EMSI (texte non lié)</span>
      </div>
    `;

    profHeadlineText.textContent = "Étudiant 4IIR | Motivé | En recherche de stage PFE";
    profHeadlineText.className = "li-headline li-headline--weak";

    profBioContent.className = "li-bio-text li-bio--weak";
    profBioContent.innerHTML =
      "Bonjour, je suis un étudiant passionné, sérieux et dynamique qui aime l'informatique et cherche actuellement un stage pour développer mes compétences... <span class='li-see-more'>...voir plus</span>";

    profFeaturedContent.className = "prof-featured-empty";
    profFeaturedContent.innerHTML = "<span>Section vide — aucun cas d'étude, CV ou GitHub épinglé</span>";

    profExpDesc.className = "li-exp-desc li-exp-desc--weak";
    profExpDesc.innerHTML = "• Développement d'une application de gestion en Java.<br />• Participation aux réunions d'équipe.";

    profCredContent.innerHTML = `
      <div class="cred-block cred-block--empty">
        <span class="cred-label">Activité</span>
        <p>Uniquement des likes/reposts passifs (aucun projet partagé).</p>
      </div>
      <div class="cred-block">
        <span class="cred-label">Compétences</span>
        <div class="skill-chips">
          <span class="skill-chip skill-chip--weak">Informatique</span>
          <span class="skill-chip skill-chip--weak">Travail en équipe</span>
        </div>
      </div>
      <div class="cred-block cred-block--empty">
        <span class="cred-label">Bénévolat &amp; Recommandations</span>
        <p>Aucune activité parascolaire · 0 recommandation reçue.</p>
      </div>
    `;

    profProgressPill.textContent = "Optimisation : 0 / 5";
  }

  function rebuildProfileUpTo(count) {
    resetProfileToWeak();
    for (let i = 0; i < count; i++) {
      AB_ROUNDS[i].apply();
    }
    abState.appliedCount = count;
    profProgressPill.textContent = `Optimisation : ${count} / 5`;
  }

  /* ------------------------------------------------------------------------
     6. Slide 7 Modal State Machine (Forward + Exact Reverse Order)
     ------------------------------------------------------------------------ */
  function renderAbRound(roundIdx, startInFeedback = false) {
    const round = AB_ROUNDS[roundIdx];
    abState.roundIndex = roundIdx;
    abState.phase = "question";

    abProfileStage.classList.add("is-blurred");
    abModalOverlay.classList.remove("is-hidden");
    abPreviewToast.classList.remove("is-visible");

    abRoundBadge.textContent = round.badge;
    abModalTitle.textContent = round.title;

    abProgressDots.forEach((dot, i) => {
      dot.classList.remove("is-done", "is-current");
      if (i < roundIdx) dot.classList.add("is-done");
      if (i === roundIdx) dot.classList.add("is-current");
    });

    if (round.correctSide === "A") {
      abOptABody.innerHTML = round.strongHtml;
      abOptBBody.innerHTML = round.weakHtml;
    } else {
      abOptABody.innerHTML = round.weakHtml;
      abOptBBody.innerHTML = round.strongHtml;
    }

    [abOptA, abOptB].forEach((btn) => {
      btn.disabled = false;
      btn.classList.remove("is-correct", "is-wrong");
      btn.querySelector(".ab-result-tag").textContent = "";
    });

    abFeedbackBar.hidden = true;

    if (startInFeedback) {
      handleAbChoice(round.correctSide);
    }
  }

  function handleAbChoice(choice) {
    if (abState.phase !== "question") return;
    const round = AB_ROUNDS[abState.roundIndex];
    abState.phase = "feedback";

    const chosenBtn = choice === "A" ? abOptA : abOptB;
    const correctBtn = round.correctSide === "A" ? abOptA : abOptB;

    abOptA.disabled = true;
    abOptB.disabled = true;

    if (choice === round.correctSide) {
      chosenBtn.classList.add("is-correct");
      chosenBtn.querySelector(".ab-result-tag").textContent = "✓ Bonne réponse";
    } else {
      chosenBtn.classList.add("is-wrong");
      chosenBtn.querySelector(".ab-result-tag").textContent = "✕ À éviter";
      correctBtn.classList.add("is-correct");
      correctBtn.querySelector(".ab-result-tag").textContent = "✓ Option optimale";
    }

    abTipText.textContent = round.tip;
    abTipSource.textContent = round.source;
    abFeedbackBar.hidden = false;
  }

  function showPreviewForRound(roundIdx) {
    const round = AB_ROUNDS[roundIdx];
    abState.roundIndex = roundIdx;
    abState.phase = "preview";

    abModalOverlay.classList.add("is-hidden");
    abProfileStage.classList.remove("is-blurred");

    rebuildProfileUpTo(roundIdx + 1);
    scrollToRoundSection(roundIdx, true);

    abPreviewText.textContent = round.previewLabel;
    abNextBtn.textContent = roundIdx < AB_ROUNDS.length - 1 ? "Test suivant →" : "Chapitre 3 →";
    abPreviewToast.classList.add("is-visible");
  }

  function advanceAbForward() {
    const round = AB_ROUNDS[abState.roundIndex];
    if (abState.phase === "question") {
      handleAbChoice(round.correctSide);
      return;
    }
    if (abState.phase === "feedback") {
      showPreviewForRound(abState.roundIndex);
      return;
    }
    if (abState.phase === "preview") {
      if (abState.roundIndex < AB_ROUNDS.length - 1) {
        renderAbRound(abState.roundIndex + 1, false);
      } else {
        goToSlide(currentSlideIdx + 1, "forward");
      }
    }
  }

  function stepAbBackward() {
    if (abState.phase === "preview") {
      rebuildProfileUpTo(abState.roundIndex);
      renderAbRound(abState.roundIndex, false);
      return;
    }
    if (abState.phase === "feedback") {
      renderAbRound(abState.roundIndex, false);
      return;
    }
    if (abState.phase === "question") {
      if (abState.roundIndex > 0) {
        showPreviewForRound(abState.roundIndex - 1);
      } else {
        goToSlide(currentSlideIdx - 1, "backward");
      }
    }
  }

  function resetSlide7() {
    rebuildProfileUpTo(0);
    scrollToRoundSection(0, false);
    renderAbRound(0, false);
  }

  abOptA.addEventListener("click", () => { handleAbChoice("A"); abOptA.blur(); });
  abOptB.addEventListener("click", () => { handleAbChoice("B"); abOptB.blur(); });
  abApplyBtn.addEventListener("click", () => { showPreviewForRound(abState.roundIndex); abApplyBtn.blur(); });
  abNextBtn.addEventListener("click", () => { advanceAbForward(); abNextBtn.blur(); });

  resetSlide7();

  /* ------------------------------------------------------------------------
     7. Deck Slide Navigation (Fixed Backdrop + Curtain-Parting Exit + Push-Up Entry)
     ------------------------------------------------------------------------ */
  let exitTimer = null;

  function goToSlide(targetIdx, direction = "forward") {
    if (targetIdx < 0 || targetIdx >= totalSlides) return;
    if (targetIdx === currentSlideIdx && slides[targetIdx].classList.contains("is-active")) return;

    const prevSlide = slides[currentSlideIdx];
    const nextSlide = slides[targetIdx];

    if (exitTimer) {
      clearTimeout(exitTimer);
      slides.forEach((s) => s.classList.remove("is-exiting"));
    }

    stage.classList.toggle("dir-back", direction === "backward");
    void nextSlide.offsetWidth;

    prevSlide.classList.remove("is-active");
    prevSlide.classList.add("is-exiting");

    currentSlideIdx = targetIdx;
    nextSlide.classList.remove("is-exiting");
    nextSlide.classList.add("is-active");

    exitTimer = setTimeout(() => {
      prevSlide.classList.remove("is-exiting");
      exitTimer = null;
    }, 340);

    if (targetIdx === 6 && direction === "backward") {
      showPreviewForRound(AB_ROUNDS.length - 1);
    }

    const numStr = String(currentSlideIdx + 1).padStart(2, "0");
    counterEl.textContent = `${numStr} / ${totalSlides}`;
    counterEl.classList.toggle("is-dark", nextSlide.dataset.theme === "dark");

    history.replaceState(null, "", `#slide-${currentSlideIdx + 1}`);
  }

  const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
  if (hashMatch) {
    const requested = parseInt(hashMatch[1], 10) - 1;
    if (requested >= 0 && requested < totalSlides) {
      slides[0].classList.remove("is-active");
      currentSlideIdx = requested;
      slides[currentSlideIdx].classList.add("is-active");
    }
  }
  const initNum = String(currentSlideIdx + 1).padStart(2, "0");
  counterEl.textContent = `${initNum} / ${totalSlides}`;
  counterEl.classList.toggle("is-dark", slides[currentSlideIdx].dataset.theme === "dark");

  document.addEventListener("keydown", (e) => {
    const isSlide7 = currentSlideIdx === 6;

    if (e.key === " " || e.code === "Space" || e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
    }

    if (e.key === "ArrowRight" || e.key === " " || e.code === "Space") {
      if (isSlide7) {
        advanceAbForward();
        return;
      }
      goToSlide(currentSlideIdx + 1, "forward");
      return;
    }

    if (e.key === "ArrowLeft") {
      if (isSlide7) {
        stepAbBackward();
        return;
      }
      goToSlide(currentSlideIdx - 1, "backward");
      return;
    }

    if (isSlide7) {
      if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        resetSlide7();
        return;
      }
      if (abState.phase === "question") {
        if (e.key === "a" || e.key === "A" || e.key === "1") {
          e.preventDefault();
          handleAbChoice("A");
        } else if (e.key === "b" || e.key === "B" || e.key === "2") {
          e.preventDefault();
          handleAbChoice("B");
        }
      }
    }
  });

  /* ------------------------------------------------------------------------
     8. Touch-Only Navigation for Real Phones/Tablets (Zero Desktop Impact)
        - Uses Pointer Events filtered strictly to pointerType === "touch"
        - Tap right side (>= 35% width) or Swipe Left  -> Next slide / A/B step
        - Tap left side  (<  35% width) or Swipe Right -> Previous slide / A/B step
     ------------------------------------------------------------------------ */
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;
  let activeTouchId = null;

  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    if (activeTouchId !== null) return;
    activeTouchId = e.pointerId;
    touchStartX = e.clientX;
    touchStartY = e.clientY;
    touchStartTime = Date.now();
  });

  document.addEventListener("pointerup", (e) => {
    if (e.pointerType !== "touch") return;
    if (e.pointerId !== activeTouchId) return;
    activeTouchId = null;

    if (e.target && e.target.closest("button, .ab-option, .ab-apply-btn, .ab-next-btn")) {
      return;
    }

    const dx = e.clientX - touchStartX;
    const dy = e.clientY - touchStartY;
    const elapsed = Date.now() - touchStartTime;
    const isSlide7 = currentSlideIdx === 6;
    const vw = document.documentElement.clientWidth || window.innerWidth;

    // 1) Horizontal swipe (> 40px)
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2 && elapsed < 800) {
      if (dx < 0) {
        if (isSlide7) advanceAbForward();
        else goToSlide(currentSlideIdx + 1, "forward");
      } else {
        if (isSlide7) stepAbBackward();
        else goToSlide(currentSlideIdx - 1, "backward");
      }
      return;
    }

    // 2) Clean tap (< 24px movement): left 35% = Previous, right 65% = Next
    if (Math.abs(dx) < 24 && Math.abs(dy) < 24 && elapsed < 600) {
      if (e.clientX < vw * 0.35) {
        if (isSlide7) stepAbBackward();
        else goToSlide(currentSlideIdx - 1, "backward");
      } else {
        if (isSlide7) advanceAbForward();
        else goToSlide(currentSlideIdx + 1, "forward");
      }
    }
  });

  document.addEventListener("pointercancel", (e) => {
    if (e.pointerId === activeTouchId) activeTouchId = null;
  });
})();
