export function renderInfiltrateLiquidateCaseStudy(project, esc) {
  const asset = '../../assets/infiltrate-liquidate/';
  const figure = (file, alt, caption) => `<figure class="case-figure"><a href="${asset}${file}.jpg" aria-label="Open full-size image: ${esc(alt)}"><img src="${asset}${file}.jpg" alt="${esc(alt)}" loading="lazy"></a><figcaption>${esc(caption)}</figcaption></figure>`;

  return `
<div class="case-intro">
  <span class="micro">TABLETOP GAME / 2026</span>
  <h1>${esc(project.title)}</h1>
  <p class="case-deck">Art direction for an asymmetric bluffing game with a cassette-futurist visual identity.</p>
</div>
<dl class="case-facts">
  <div><dt>MY ROLE</dt><dd>Art Director</dd></div>
  <div><dt>TEAM</dt><dd>Five-person team</dd></div>
  <div><dt>CONTEXT</dt><dd>The Foundation of Game Design</dd></div>
  <div><dt>TOOLS</dt><dd>Figma / DaVinci Resolve / After Effects</dd></div>
</dl>
<figure class="case-cover infiltrate-cover"><img src="${asset}box-cover.jpg" width="1002" height="687" alt="The Infiltrate &amp; Liquidate box and card decks">
  <figcaption class="cover-caption"><span>FIG. 01</span><span>Final deck box and card decks</span><span>2026</span></figcaption>
</figure>
<nav class="case-nav" aria-label="Case study sections"><a href="#prototype">Prototype</a><a href="#art-direction">Art direction</a><a href="#print">Print design</a><a href="#outcome">Outcome</a></nav>
<section class="case-section" id="prototype">
  <span class="micro">01 / EARLY PROTOTYPE</span>
  <div><h2>Make the roles easy to read</h2>
    <p>I handled narrative, worldbuilding and artwork as Art Director on our five-person team. Before we had a setting, I used placeholder action art and text-only abilities so we could playtest the game. Chess pieces stood in for the roles, and yellow, red and grey helped distinguish the factions.</p>
    ${figure('chess-prototypes', 'Early Knight, King, Enemy and Spy cards with chess silhouettes', 'FIG. 02 / Chess pieces and faction colours on the first role cards.')}
  </div>
</section>
<section class="case-section" id="art-direction">
  <span class="micro">02 / ART DIRECTION</span>
  <div><h2>From chess pieces to cassette futurism</h2>
    <p>The chess prototypes suggested a medieval fantasy setting, but that would have called for detailed painterly illustrations. I explored a commercial conflict instead. Bauhaus and constructivist design gave me a way to work with geometric silhouettes and overlapping shapes. I refined that direction into a Cold War-inspired world, using rainbow stripes on the CEO card and turning the Spy into a cassette machine for the N.U.L.L. faction.</p>
    ${figure('role-evolution', 'Diagram showing the King evolving into the CEO and the Spy evolving into N.U.L.L.', 'FIG. 03 / Role-card iterations from chess silhouettes to the CEO and N.U.L.L.')}
  </div>
</section>
<section class="case-section" id="print">
  <span class="micro">03 / PRINT DESIGN</span>
  <div><h2>Recompose for the printed card</h2>
    <p>My first prototypes used the wrong proportions for a standard playing card. I used PnP Card Maker to establish a 600 × 842 px layout, then reworked the artwork and text to fit. I used Limelight for the CEO, typewriter lettering for the Agent and a monospaced face for N.U.L.L. so the typography reinforced each faction’s identity.</p>
    <div class="infiltrate-figures">
      ${figure('prototype-sizing', 'Early role cards with layout guides', 'FIG. 04 / Prototype card proportions.')}
      ${figure('final-sizing', 'Final Guard, CEO and Agent cards with revised layout guides', 'FIG. 05 / Layout revised for print.')}
    </div>
  </div>
</section>
<section class="case-section" id="outcome">
  <span class="micro">04 / OUTCOME</span>
  <div><h2>Carry the visual identity across the game</h2>
    <p>Once the role cards established the visual style, I applied it to the action and special cards and designed a branded deck box. I also storyboarded and produced the promotional video in Figma, DaVinci Resolve and After Effects. The class voted it best and most innovative. The role cards were a useful starting point because they let me test colour, type and illustration together before applying those decisions to the rest of the game.</p>
    <div class="infiltrate-figures">
      ${figure('printed-cards', 'Printed game cards spread across a table', 'FIG. 06 / The printed cards.')}
      ${figure('deck-box', 'Stack of printed cards inside the custom deck box', 'FIG. 07 / Cards inside the custom deck box.')}
    </div>
    ${figure('video-storyboard', 'Storyboard frames for the board game promotional video', 'FIG. 08 / Storyboard for the promotional video.')}
    <a class="case-source" href="https://www.youtube.com/watch?v=2uIN0GU85Gk">Watch the promotional video ↗</a>
  </div>
</section>`;
}
