export default {
  name: 'navbar-component',
  data() {
    return {
      isCollapsed: true,
      triggerFocused: false,
      navFocused: false,
      hideTimeout: null,
    };
  },
  mounted() {
    window.addEventListener('mousemove', this.handleMouseMove);
  },
  unmounted() {
    window.removeEventListener('mousemove', this.handleMouseMove);
    clearTimeout(this.hideTimeout);
  },
  methods: {
    handleMouseMove(event) {
      if (this.triggerFocused || this.navFocused) {
        return;
      }
      this.isCollapsed = event.clientY > 60;
    },
    revealNav() {
      clearTimeout(this.hideTimeout);
      this.isCollapsed = false;
    },
    hideNavLater() {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = setTimeout(() => {
        if (!this.triggerFocused && !this.navFocused) {
          this.isCollapsed = true;
        }
      }, 120);
    },
    handleTriggerFocus() {
      this.triggerFocused = true;
      this.revealNav();
    },
    handleTriggerBlur() {
      this.triggerFocused = false;
      this.hideNavLater();
    },
    handleNavFocusIn() {
      this.navFocused = true;
      this.revealNav();
    },
    handleNavFocusOut() {
      this.navFocused = false;
      this.hideNavLater();
    },
  },
  template: /* html */ `
    <button
      type="button"
      class="nav-trigger"
      @focus="handleTriggerFocus"
      @blur="handleTriggerBlur"
      @mouseenter="revealNav"
      @mouseleave="hideNavLater"
      aria-label="Open navigation menu"
      aria-expanded="false"
    ></button>

    <nav
      :class="['navbar', 'sticky-top', 'navbar-custom', 'px-3', { 'navbar-collapsed': isCollapsed }]"
      aria-label="Main navigation"
      @focusin="handleNavFocusIn"
      @focusout="handleNavFocusOut"
    >
      <span class="navbar-brand mb-0 h1"><i class="bi bi-controller me-2"></i>Rowen's Game Stash</span>

      <div class="ms-auto d-flex gap-2">
        <router-link class="btn btn-primary btn-sm nav-menu-btn" to="/">
          <i class="bi bi-house me-1"></i>Home
        </router-link>
        <router-link class="btn btn-primary btn-sm d-flex align-items-center nav-menu-btn" to="/items">
          <i class="bi bi-card-list me-1"></i>Collection
        </router-link>
        <router-link class="btn btn-primary btn-sm nav-menu-btn" to="/game">
          <i class="bi bi-controller me-1"></i>Play
        </router-link>
        <router-link class="btn btn-primary btn-sm nav-menu-btn" to="/city">
          <i class="bi bi-shop me-1"></i>City
        </router-link>
        <router-link class="btn btn-primary btn-sm nav-menu-btn" to="/about">
          <i class="bi bi-info-circle me-1"></i>About
        </router-link>
      </div>
    </nav>
  `,
};
