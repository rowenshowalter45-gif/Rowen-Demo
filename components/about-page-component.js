export default {
  name: 'about-page-component',
  template: /* html */ `
    <section class="container py-4">
      <div class="tech-room">
        <div class="tech-room-panel main-panel">
          <div class="tech-room-header">
            <div class="tech-room-title">About the Builder</div>
            <div class="tech-room-badge">SYSTEM STATUS: ONLINE</div>
          </div>

          <div class="row g-4 mt-2">
            <div class="col-lg-7">
              <p class="tech-room-text">
                Hi, I'm Rowen! 🎺 I play trombone and I also march. This summer will be my third year marching, and I'm excited to see what else I can make with this application.
              </p>
              <p class="tech-room-text">
                I'm from Muncie, Indiana — born and raised — and I love building apps that feel creative and fun.
              </p>
              <p class="tech-room-text">
                I also like gaming, especially games like Overwatch, Minecraft, and Marvel Rivals.
              </p>
            </div>

            <div class="col-lg-5">
              <div class="tech-room-card text-center">
                <img src="assets/1383.jpg" alt="Rowen profile" class="about-profile-image mb-3" />
                <div class="about-profile-caption mb-3">Rowen 2026 with his mom at a metal concert</div>
                <div class="tech-room-card-title">Core Profile</div>
                <ul class="tech-room-list">
                  <li>Marching band trombone player</li>
                  <li>3rd year marching this summer</li>
                  <li>Muncie, Indiana native</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div class="tech-room-panel secondary-panel">
          <div class="tech-room-card-title">Mission Console</div>
          <div class="tech-room-grid">
            <div class="tech-room-node">Design</div>
            <div class="tech-room-node">Code</div>
            <div class="tech-room-node">Play</div>
            <div class="tech-room-node">Future</div>
          </div>

          <div class="tech-room-contact">
            <div class="tech-room-card-title">Contact Me</div>
            <a href="https://mail.google.com" target="_blank" rel="noopener noreferrer" class="tech-room-email">rowenshowalter45@gmail.com</a>
          </div>
        </div>
      </div>
    </section>
  `,
};
