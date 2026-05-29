(function () {
  "use strict";

  const data = window.brontosaurusBulletinData;
  if (!data) {
    return;
  }

  const state = {
    specimen: "ypm1980",
    anatomy: "skull",
    mass: "excelsus",
    bite: "skulls",
    growth: "adult",
    formation: "como",
    appearance: "name",
    taxonomy: "2015",
    source: "all"
  };

  const $ = (id) => document.getElementById(id);

  function statusLabel(status) {
    const item = data.evidenceKey.find((entry) => entry.id === status);
    return `<span class="status ${status}">${item.label}</span>`;
  }

  function button(label, selected, className, value) {
    return `<button type="button" class="${className}" data-value="${value}" aria-pressed="${selected}">${label}</button>`;
  }

  function wireButtons(container, onSelect) {
    container.querySelectorAll("button[data-value]").forEach((control) => {
      control.addEventListener("click", () => onSelect(control.dataset.value));
    });
  }

  function renderOpening() {
    $("hero-facts").innerHTML = data.heroFacts
      .map(
        (fact) => `
          <div class="hero-fact">
            <strong>${fact.value}</strong>
            <span>${fact.label}</span>
            <small>${fact.note}</small>
          </div>
        `
      )
      .join("");

    $("evidence-key").innerHTML = data.evidenceKey
      .map(
        (entry) => `
          <div class="key-item">
            ${statusLabel(entry.id)}
            <p>${entry.description}</p>
          </div>
        `
      )
      .join("");

    $("updated-date").textContent = data.updated;
  }

  function renderSpecimens() {
    $("specimen-switch").innerHTML = data.specimens
      .map(
        (specimen) => `
          <button
            type="button"
            class="shelf-entry"
            data-value="${specimen.id}"
            aria-pressed="${specimen.id === state.specimen}"
          >
            <span class="shelf-number">${specimen.shelf}</span>
            <span>
              <strong>${specimen.code}</strong>
              <small>${specimen.name}</small>
            </span>
          </button>
        `
      )
      .join("");

    const specimen = data.specimens.find((entry) => entry.id === state.specimen);
    $("specimen-detail").innerHTML = `
      <div class="dossier-heading">
        <div>
          <p class="overline">Specimen record</p>
          <h3>${specimen.code} / ${specimen.name}</h3>
          <p class="institution">${specimen.institution}</p>
        </div>
        ${statusLabel(specimen.status)}
      </div>
      <div class="dossier-body">
        <dl>
          <dt>Discovery</dt>
          <dd>${specimen.discovered}</dd>
          <dt>Geological record</dt>
          <dd>${specimen.locality}</dd>
          <dt>Preserved material</dt>
          <dd>${specimen.material}</dd>
          <dt>Why it matters</dt>
          <dd>${specimen.importance}</dd>
          <dt>Reading lead</dt>
          <dd>${specimen.citation}</dd>
        </dl>
        <figure>
          <img src="./assets/specimen-bones.png" alt="Illustrative Brontosaurus fossil-bone evidence plate without a skull focus." />
          <figcaption>
            Robust bone and quarry-bulletin study illustration; not a
            photograph of ${specimen.code}.
          </figcaption>
        </figure>
      </div>
    `;

    $("specimen-timeline").innerHTML = data.specimenTimeline
      .map(
        (event) => `
          <article>
            <strong>${event.year}</strong>
            <h3>${event.title}</h3>
            <p>${event.body}</p>
          </article>
        `
      )
      .join("");

    wireButtons($("specimen-switch"), (value) => {
      state.specimen = value;
      renderSpecimens();
    });
  }

  function renderAnatomy() {
    $("anatomy-hotspots").innerHTML = data.anatomy
      .map(
        (feature) => `
          <button
            type="button"
            class="hotspot"
            data-value="${feature.id}"
            aria-label="Read ${feature.label}"
            aria-pressed="${feature.id === state.anatomy}"
            style="left: ${feature.x}%; top: ${feature.y}%"
          >${feature.number}</button>
        `
      )
      .join("");

    const feature = data.anatomy.find((entry) => entry.id === state.anatomy);
    $("anatomy-detail").innerHTML = `
      <p class="overline">Selected feature / ${feature.number}</p>
      ${statusLabel(feature.status)}
      <h3>${feature.label}</h3>
      <h4>${feature.title}</h4>
      <p>${feature.body}</p>
      <dl class="reader-notes">
        <dt>Evidence</dt>
        <dd>${feature.evidence}</dd>
        <dt>Limit</dt>
        <dd>${feature.limit}</dd>
      </dl>
      <div class="feature-index">
        ${data.anatomy
          .map(
            (entry) =>
              `<span class="${entry.id === state.anatomy ? "active" : ""}">${entry.number} ${entry.label}</span>`
          )
          .join("")}
      </div>
    `;

    wireButtons($("anatomy-hotspots"), (value) => {
      state.anatomy = value;
      renderAnatomy();
    });
  }

  function renderMass() {
    $("mass-switch").innerHTML = data.massMethods
      .map((method) =>
        button(method.label, method.id === state.mass, "choice-button", method.id)
      )
      .join("");

    const selected = data.massMethods.find((entry) => entry.id === state.mass);
    $("mass-detail").innerHTML = `
      ${statusLabel(selected.status)}
      <h3>${selected.title}</h3>
      <p class="estimate">${selected.estimate.toLocaleString()} <small>${selected.unit} reading</small></p>
      <p>${selected.body}</p>
      <p class="source-note">${selected.source}</p>
    `;

    const ticks = [15, 20, 25, 30];
    const left = 116;
    const width = 544;
    const position = (amount) => left + ((amount - 14) / 17) * width;
    $("mass-chart").innerHTML = `
      <text class="svg-label" x="18" y="25">SELECTED APATOSAURINE LENGTH READINGS / M</text>
      ${ticks
        .map(
          (tick) => `
            <line class="svg-grid" x1="${position(tick)}" y1="44" x2="${position(tick)}" y2="190"></line>
            <text class="svg-tick" x="${position(tick)}" y="211" text-anchor="middle">${tick} m</text>
          `
        )
        .join("")}
      ${data.massMethods
        .map((method, index) => {
          const y = 76 + index * 46;
          const active = method.id === state.mass ? "active" : "";
          return `
            <text class="svg-row-label ${active}" x="18" y="${y + 5}">${method.label}</text>
            <line class="mass-range ${active}" x1="${position(method.range[0])}" y1="${y}" x2="${position(method.range[1])}" y2="${y}"></line>
            <circle class="mass-point ${active}" cx="${position(method.estimate)}" cy="${y}" r="7"></circle>
          `;
        })
        .join("")}
    `;

    $("motion-readings").innerHTML = data.motionReadings
      .map(
        (reading) => `
          <article>
            ${statusLabel(reading.status)}
            <h4>${reading.title}</h4>
            <strong>${reading.value}</strong>
            <p>${reading.body}</p>
          </article>
        `
      )
      .join("");

    wireButtons($("mass-switch"), (value) => {
      state.mass = value;
      renderMass();
    });
  }

  function renderBite() {
    $("bite-switch").innerHTML = data.biteReadings
      .map((entry) =>
        button(entry.label, entry.id === state.bite, "choice-button", entry.id)
      )
      .join("");

    const entry = data.biteReadings.find((item) => item.id === state.bite);
    $("bite-detail").innerHTML = `
      ${statusLabel(entry.status)}
      <h3>${entry.title}</h3>
      <p>${entry.body}</p>
      <dl class="reader-notes">
        <dt>Evidence</dt>
        <dd>${entry.evidence}</dd>
        <dt>Caution</dt>
        <dd>${entry.caution}</dd>
        <dt>Reading lead</dt>
        <dd>${entry.source}</dd>
      </dl>
    `;

    wireButtons($("bite-switch"), (value) => {
      state.bite = value;
      renderBite();
    });
  }

  function renderGrowth() {
    $("growth-switch").innerHTML = data.growthStages
      .map((entry) =>
        button(entry.label, entry.id === state.growth, "choice-button", entry.id)
      )
      .join("");

    const stage = data.growthStages.find((entry) => entry.id === state.growth);
    $("growth-detail").innerHTML = `
      ${statusLabel(stage.status)}
      <h3>${stage.title}</h3>
      <dl class="growth-stats">
        <div><dt>Life stage</dt><dd>${stage.label}</dd></div>
        <div><dt>Age reading</dt><dd>${stage.age}</dd></div>
        <div><dt>Size reading</dt><dd>${stage.length}</dd></div>
      </dl>
      <p>${stage.body}</p>
      <p class="source-note">${stage.source}</p>
    `;

    const left = 66;
    const bottom = 335;
    const width = 650;
    const height = 275;
    const px = (x) => left + (x / 30) * width;
    const py = (y) => bottom - (y / 100) * height;
    const pointIndex = {
      juvenile: 2,
      subadult: 4,
      adult: 6,
      revision: 5
    }[state.growth];
    const path = data.growthPlot
      .map((point, index) => `${index === 0 ? "M" : "L"} ${px(point.x)} ${py(point.y)}`)
      .join(" ");
    $("growth-chart").innerHTML = `
      <text class="svg-label" x="${left}" y="24">RELATIVE BODY SIZE THROUGH LIFE / SYNTHESIS</text>
      ${[0, 25, 50, 75, 100]
        .map(
          (tick) => `
            <line class="svg-grid" x1="${left}" y1="${py(tick)}" x2="${left + width}" y2="${py(tick)}"></line>
            <text class="svg-tick" x="${left - 13}" y="${py(tick) + 4}" text-anchor="end">${tick}%</text>
          `
        )
        .join("")}
      ${[0, 5, 10, 15, 20, 25, 30]
        .map(
          (tick) => `
            <line class="svg-grid vertical" x1="${px(tick)}" y1="${py(100)}" x2="${px(tick)}" y2="${bottom}"></line>
            <text class="svg-tick" x="${px(tick)}" y="${bottom + 28}" text-anchor="middle">${tick}</text>
          `
        )
        .join("")}
      <text class="svg-axis-title" x="${left + width}" y="${bottom + 52}" text-anchor="end">AGE / YEARS</text>
      <path class="growth-band" d="${path}"></path>
      <path class="growth-path" d="${path}"></path>
      ${data.growthPlot
        .map(
          (point, index) =>
            `<circle class="growth-point ${index === pointIndex ? "active" : ""}" cx="${px(point.x)}" cy="${py(point.y)}" r="${index === pointIndex ? 9 : 5}"></circle>`
        )
        .join("")}
      <line class="selected-guide" x1="${px(data.growthPlot[pointIndex].x)}" y1="${py(data.growthPlot[pointIndex].y)}" x2="${px(data.growthPlot[pointIndex].x)}" y2="${bottom}"></line>
    `;

    wireButtons($("growth-switch"), (value) => {
      state.growth = value;
      renderGrowth();
    });
  }

  function renderSetting() {
    $("formation-switch").innerHTML = data.formations
      .map((formation) =>
        button(formation.label, formation.id === state.formation, "formation-button", formation.id)
      )
      .join("");

    const formation = data.formations.find((entry) => entry.id === state.formation);
    $("formation-detail").innerHTML = `
      ${statusLabel(formation.status)}
      <h3>${formation.label}</h3>
      <dl class="reader-notes">
        <dt>Geography</dt>
        <dd>${formation.geography}</dd>
        <dt>Age</dt>
        <dd>${formation.age}</dd>
        <dt>Specimen connection</dt>
        <dd>${formation.fossils}</dd>
        <dt>Depositional reading</dt>
        <dd>${formation.setting}</dd>
      </dl>
    `;

    wireButtons($("formation-switch"), (value) => {
      state.formation = value;
      renderSetting();
    });
  }

  function renderAppearance() {
    $("appearance-switch").innerHTML = data.appearanceQuestions
      .map(
        (question) => `
          <button type="button" class="debate-entry" data-value="${question.id}" aria-pressed="${question.id === state.appearance}">
            ${statusLabel(question.status)}
            <strong>${question.label}</strong>
            <small>${question.title}</small>
          </button>
        `
      )
      .join("");

    const question = data.appearanceQuestions.find((entry) => entry.id === state.appearance);
    $("appearance-detail").innerHTML = `
      <div class="folio-heading">
        <p class="overline">Reconstruction dossier</p>
        ${statusLabel(question.status)}
        <h3>${question.label}</h3>
        <p>${question.title}</p>
      </div>
      <div class="three-readings">
        <article>
          <h4>Documented</h4>
          <p>${question.documented}</p>
        </article>
        <article>
          <h4>Interpreted</h4>
          <p>${question.interpreted}</p>
        </article>
        <article>
          <h4>Still open</h4>
          <p>${question.open}</p>
        </article>
      </div>
      <p class="folio-source">Reading lead: ${question.source}</p>
    `;

    wireButtons($("appearance-switch"), (value) => {
      state.appearance = value;
      renderAppearance();
    });
  }

  function renderTaxonomy() {
    $("taxonomy-switch").innerHTML = data.taxonomyTimeline
      .map(
        (event) => `
          <button type="button" class="trail-entry" data-value="${event.year}" aria-pressed="${event.year === state.taxonomy}">
            <span>${event.year}</span>
            <strong>${event.title}</strong>
          </button>
        `
      )
      .join("");

    const event = data.taxonomyTimeline.find((entry) => entry.year === state.taxonomy);
    $("taxonomy-detail").innerHTML = `
      <p class="overline">Selected paper trail / ${event.year}</p>
      ${statusLabel(event.status)}
      <h3>${event.title}</h3>
      <p>${event.body}</p>
      <p class="source-note">${event.source}</p>
      <div class="current-reading">
        <p class="overline">Current treatment in this library</p>
        <p>
          This bulletin treats <em>Brontosaurus</em> as provisionally valid
          following the 2015 specimen-level diplodocid revision. It still keeps
          Riggs's 1903 synonymy visible, because the story is about how priority,
          comparison and taxonomic judgment changed the name's status.
        </p>
      </div>
    `;

    wireButtons($("taxonomy-switch"), (value) => {
      state.taxonomy = value;
      renderTaxonomy();
    });
  }

  function renderSources() {
    $("source-filter").innerHTML = data.sourceCategories
      .map((category) =>
        button(category.label, category.id === state.source, "source-button", category.id)
      )
      .join("");

    const sources = data.sources.filter(
      (source) => state.source === "all" || source.category === state.source
    );
    $("source-list").innerHTML = sources
      .map(
        (source, index) => `
          <article class="source-entry">
            <span class="source-number">${String(index + 1).padStart(2, "0")}</span>
            <div class="source-citation">
              <p><strong>${source.authors}</strong> (${source.year}).</p>
              <p><a href="${source.href}" target="_blank" rel="noreferrer">${source.title}</a></p>
              <small>${source.publication}</small>
            </div>
            <p class="source-annotation">${source.note}</p>
            <span class="topic-tag">${source.category}</span>
          </article>
        `
      )
      .join("");

    wireButtons($("source-filter"), (value) => {
      state.source = value;
      renderSources();
    });
  }

  renderOpening();
  renderSpecimens();
  renderAnatomy();
  renderMass();
  renderBite();
  renderGrowth();
  renderSetting();
  renderAppearance();
  renderTaxonomy();
  renderSources();
})();
