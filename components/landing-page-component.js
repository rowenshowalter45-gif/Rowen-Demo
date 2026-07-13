export default {
  name: 'landing-page-component',
  template: /* html */ `
    <div class="container py-4">
      <section class="hero">
        <div class="d-flex flex-column align-items-start gap-3">
          <h1 class="flash-drop hero-title neon-text glitch-text" data-text="Rowen's Game Vault">Rowen's Game Vault</h1>
          <p class="hero-prompt neon-text">Pull up the menu below to explore the collection, tips, and more.</p>
        </div>
      </section>

      <div class="hero-drawer-container">
        <details class="pull-up-menu">
          <summary class="pull-up-handle">
            <span class="pull-up-label">Pull up for details</span>
            <span class="pull-up-arrow">▲</span>
          </summary>
          <div class="pull-up-content">
            <p class="lead">Discover polished, free-to-play experiences for evenings, short breaks, and relaxed game sessions. Browse curated cards, open details, and follow direct links to play.</p>
            <div class="mt-3 hero-actions">
              <router-link to="/items" class="btn btn-primary btn-lg me-2 home-glow-btn glitch-button"><i class="bi bi-controller me-1"></i>Browse Games</router-link>
              <router-link to="/about" class="btn btn-link btn-lg home-glow-btn glitch-button">Learn more</router-link>
            </div>
            <div class="drawer-panels d-flex flex-column flex-md-row align-items-start gap-3 mt-4">
              <div class="card p-3 mb-3 mb-md-0 flex-fill">
                <strong>Top scenarios</strong>
                <ul class="mb-0 mt-2" style="list-style:none;padding-left:0;">
                  <li>• Unwind with a polished browser game after work.</li>
                  <li>• Find fast, free titles for a coffee break or commute.</li>
                  <li>• Preview clean, low-friction games before you play.</li>
                </ul>
              </div>
              <div class="card p-3 flex-fill">
                <strong>Quick tips</strong>
                <p class="mb-0">Click "Browse Games" to explore the collection. Use detail pages to compare descriptions, categories, and access links.</p>
              </div>
            </div>
            <section class="mt-4">
              <h2 class="h4">What you'll find</h2>
              <p>Simple, beginner-friendly games organized by category. The collection is driven by a CSV file so you can swap in real data later.</p>
            </section>
          </div>
        </details>
      </div>
    </div>
  `,
};
