const renderComparison = (image, esc) => `
  <div class="review-comparison" data-review-comparison hidden>
    <div class="review-comparison-media" aria-hidden="true">
      <img class="review-after" src="../../${esc(image)}" alt="" loading="lazy">
      <div class="review-before"><img src="../../${esc(image)}" alt="" loading="lazy"></div>
      <div class="review-divider"></div>
    </div>
    <label class="review-slider">
      <span>Correctives off</span>
      <input type="range" min="0" max="100" value="50" aria-label="Before and after sleeve corrections" aria-valuetext="Split view">
      <span>Correctives on</span>
    </label>
  </div>`;

export const renderPersonalReview = (project, esc) => {
  const { figures, credits, disclaimer } = project.review;
  const sequence = figures.map((figure, index) => {
    const image = project.images[index];
    const number = String(index + 1).padStart(2, '0');

    return `<section class="review-section" id="${esc(figure.id)}">
      <figure class="personal-detail-figure review-figure">
        <a href="../../${esc(image)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size image: ${esc(figure.title)}">
          <img src="../../${esc(image)}" alt="${esc(figure.alt)}" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async">
        </a>
        <figcaption>
          <div><span class="micro">FIG. ${number} /</span><h2>${esc(figure.title)}</h2></div>
          <p>${esc(figure.caption)}</p>
        </figcaption>
      </figure>
      ${figure.video ? `<figure class="personal-detail-video review-video">
        <video controls muted playsinline preload="none" poster="../../${esc(image)}" aria-label="${esc(figure.videoLabel)}">
          <source src="../../${esc(figure.video)}" type="video/mp4">
          <a href="../../${esc(figure.video)}">Open the video</a>
        </video>
        <figcaption>${esc(figure.videoLabel)}</figcaption>
      </figure>` : ''}
      ${figure.compare ? renderComparison(image, esc) : ''}
    </section>`;
  }).join('');

  return `<nav class="review-nav" aria-label="Sanada project sections">
    <a href="#sleeve-pull-pose">Pose &amp; turntable</a>
    <a href="#sleeve-correctives">Sleeve comparison</a>
    <a href="#mesh-breakdown">Mesh breakdown</a>
    <a href="#review-credits">Credits</a>
  </nav>
  <div class="review-sequence">${sequence}</div>
  <section class="review-credits" id="review-credits">
    <h2>Credits</h2>
    <dl>
      ${credits.map(({ name, role, url }) => `<div>
        <dt>${esc(role)}</dt>
        <dd><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a></dd>
      </div>`).join('')}
    </dl>
    <p>${esc(disclaimer)}</p>
  </section>`;
};
