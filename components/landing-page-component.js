export default {
  name: 'landing-page-component',
  template: /* html */ `
    <div class="container py-4">
      <section class="hero">
        <div class="d-flex flex-column flex-md-row align-items-start gap-3">
          <div class="flex-grow-1">
            <h1 class="flash-drop">Rowen's Game Vault</h1>
            <p class="lead">Step into a cozy little game nook with warm neon glow, calm picks, and quick escapes for late-night play.</p>

            <div class="mt-3">
              <router-link to="/items" class="btn btn-primary btn-lg me-2"><i class="bi bi-controller me-1"></i>Browse Games</router-link>
              <router-link to="/about" class="btn btn-link btn-lg">Learn more</router-link>
            </div>
          </div>

          <div class="d-none d-md-block" style="min-width:240px;">
            <div class="card p-3 mb-3">
              <strong>Top scenarios</strong>
              <ul class="mb-0 mt-2" style="list-style:none;padding-left:0;">
                <li>• Unwind with a polished browser game after work.</li>
                <li>• Find fast, free titles for a coffee break or commute.</li>
                <li>• Preview clean, low-friction games before you play.</li>
              </ul>
            </div>
            <div class="card p-3">
              <strong>Quick tips</strong>
              <p class="mb-0">Click "Browse Games" to explore the collection. Use detail pages to compare descriptions, categories, and access links.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 class="h4">What you'll find</h2>
        <p>Simple, beginner-friendly games organized by category. The collection is driven by a CSV file so you can swap in real data later.</p>
      </section>
    </div>
  `,
};
