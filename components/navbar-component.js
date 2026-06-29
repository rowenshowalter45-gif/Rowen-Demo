export default {
  name: 'navbar-component',
  template: /* html */ `
    <nav class="navbar sticky-top navbar-custom px-3">
      <span class="navbar-brand mb-0 h1"><i class="bi bi-controller me-2"></i>Rowen's Game Stash</span>

      <div class="ms-auto d-flex gap-2">
        <router-link class="btn btn-primary btn-sm nav-menu-btn" to="/">
          <i class="bi bi-house me-1"></i>Home
        </router-link>
        <router-link class="btn btn-primary btn-sm d-flex align-items-center nav-menu-btn" to="/items">
          <i class="bi bi-card-list me-1"></i>Collection
        </router-link>
        <router-link class="btn btn-primary btn-sm nav-menu-btn" to="/about">
          <i class="bi bi-info-circle me-1"></i>About
        </router-link>
      </div>
    </nav>
  `,
};
