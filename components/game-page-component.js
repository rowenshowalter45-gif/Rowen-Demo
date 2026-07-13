export default {
  name: 'game-page-component',
  data() {
    return {
      score: 0,
      timeLeft: 20,
      gameActive: false,
      targetX: 0,
      targetY: 0,
      message: 'Tap Start to play!',
      targetSize: 48,
      targetSpeed: 1,
      streak: 0,
      bestScore: 0,
      targetPulse: 0,
      bossActive: false,
      bossName: '',
      bossHealth: 0,
      bossMaxHealth: 0,
      bossGradient: '',
      minions: [],
      freezeTimer: 0,
      bossEffectMessage: '',
    };
  },
  mounted() {
    this.resetTarget();
    this.startTimer();
    setInterval(() => {
      this.moveTarget();
    }, 220);
  },
  methods: {
    startGame() {
      this.score = 0;
      this.timeLeft = 20;
      this.streak = 0;
      this.targetSize = 48;
      this.targetSpeed = 1;
      this.gameActive = true;
      this.bossActive = false;
      this.bossName = '';
      this.bossHealth = 0;
      this.bossMaxHealth = 0;
      this.bossGradient = '';
      this.minions = [];
      this.freezeTimer = 0;
      this.bossEffectMessage = '';
      this.message = 'Catch the glowing orb!';
      if (Math.random() < 0.3) {
        this.startBossFight();
      } else {
        this.resetTarget();
      }
    },
    startBossFight() {
      const bosses = [
        { name: 'Nova Warden', health: 4, gradient: 'radial-gradient(circle, #fde68a, #f97316)' },
        { name: 'Shadow Kraken', health: 5, gradient: 'radial-gradient(circle, #c4b5fd, #7c3aed)' },
        { name: 'Pixel Dragon', health: 3, gradient: 'radial-gradient(circle, #fda4af, #dc2626)' },
      ];
      const boss = bosses[Math.floor(Math.random() * bosses.length)];
      this.bossActive = true;
      this.bossName = boss.name;
      this.bossHealth = boss.health;
      this.bossMaxHealth = boss.health;
      this.bossGradient = boss.gradient;
      this.targetSize = 78;
      this.targetSpeed = 1.6;
      this.minions = [];
      this.freezeTimer = 0;
      this.bossEffectMessage = '';
      this.message = `${boss.name} appeared! Hit it ${boss.health} times to win.`;
      this.spawnMinion();
      this.spawnMinion();
      this.resetTarget();
    },
    spawnMinion() {
      const board = this.$refs.board;
      if (!board || this.minions.length >= 3) return;
      const boardRect = board.getBoundingClientRect();
      const size = 34;
      const enemyTypes = [
        { kind: 'freeze', emoji: '🧊', color: 'linear-gradient(135deg, #38bdf8, #2563eb)', effect: 'freeze', label: 'Frost Drone' },
        { kind: 'clock', emoji: '⚡', color: 'linear-gradient(135deg, #f59e0b, #ef4444)', effect: 'clock', label: 'Flux Shard' },
        { kind: 'glitch', emoji: '👾', color: 'linear-gradient(135deg, #c4b5fd, #7c3aed)', effect: 'glitch', label: 'Glitch Sprite' },
      ];
      const enemy = enemyTypes[Math.floor(Math.random() * enemyTypes.length)];
      let x = 20 + Math.random() * (boardRect.width - 40);
      let y = 20 + Math.random() * (boardRect.height - 40);
      const edge = Math.floor(Math.random() * 4);
      if (edge === 0) {
        x = 10;
        y = 20 + Math.random() * (boardRect.height - 40);
      } else if (edge === 1) {
        x = boardRect.width - size - 10;
        y = 20 + Math.random() * (boardRect.height - 40);
      } else if (edge === 2) {
        x = 20 + Math.random() * (boardRect.width - 40);
        y = 10;
      } else {
        x = 20 + Math.random() * (boardRect.width - 40);
        y = boardRect.height - size - 10;
      }
      this.minions.push({ id: Date.now() + Math.random(), x, y, size, ...enemy });
    },
    applyMinionEffect(minion) {
      if (minion.effect === 'freeze') {
        this.freezeTimer = 3;
        this.bossEffectMessage = 'Frozen!';
      } else if (minion.effect === 'clock') {
        this.timeLeft = Math.max(0, this.timeLeft - 3);
        this.bossEffectMessage = 'Clock sped up!';
      } else {
        this.timeLeft = Math.max(0, this.timeLeft - 2);
        this.bossEffectMessage = 'Glitch overload!';
      }
      this.message = this.bossEffectMessage;
      this.minions = this.minions.filter((item) => item.id !== minion.id);
    },
    resetTarget() {
      const board = this.$refs.board;
      if (!board) return;
      const boardRect = board.getBoundingClientRect();
      const safeSize = Math.max(30, this.targetSize);
      this.targetX = 20 + Math.random() * (boardRect.width - safeSize - 40);
      this.targetY = 20 + Math.random() * (boardRect.height - safeSize - 40);
      this.targetPulse = (this.targetPulse + 1) % 3;
    },
    hitTarget() {
      if (!this.gameActive) return;

      if (this.bossActive) {
        this.bossHealth -= 1;
        this.score += 2;
        this.streak += 1;
        this.bestScore = Math.max(this.bestScore, this.score);
        this.targetSize = Math.max(54, 78 - this.streak * 1.2);
        this.targetSpeed = Math.min(3, 1.6 + this.streak * 0.08);

        if (this.bossHealth <= 0) {
          this.score += 4;
          this.bestScore = Math.max(this.bestScore, this.score);
          this.message = `${this.bossName} defeated!`;
          this.bossActive = false;
          this.bossName = '';
          this.bossHealth = 0;
          this.bossMaxHealth = 0;
          this.bossGradient = '';
          this.minions = [];
          this.freezeTimer = 0;
          this.bossEffectMessage = '';
          this.targetSize = 48;
          this.targetSpeed = 1;
        } else {
          this.message = `${this.bossName} is hurt! ${this.bossHealth} hits left.`;
        }

        this.resetTarget();
        return;
      }

      this.score += 1;
      this.streak += 1;
      this.bestScore = Math.max(this.bestScore, this.score);
      this.targetSize = Math.max(28, 48 - this.streak * 1.2);
      this.targetSpeed = Math.min(2.8, 1 + this.streak * 0.12);
      this.message = this.streak > 2 ? 'Hot streak!' : 'Nice!';
      this.resetTarget();
    },
    startTimer() {
      setInterval(() => {
        if (!this.gameActive) return;
        if (this.freezeTimer > 0) {
          this.freezeTimer -= 1;
          return;
        }
        this.timeLeft -= 1;
        if (this.timeLeft <= 0) {
          this.gameActive = false;
          this.message = `Time's up! Final score: ${this.score}`;
        }
      }, 1000);
    },
    moveTarget() {
      if (!this.gameActive) return;
      const board = this.$refs.board;
      if (!board) return;
      const boardRect = board.getBoundingClientRect();
      const safeSize = Math.max(30, this.targetSize);
      const step = this.targetSpeed * 10;
      this.targetX = Math.min(boardRect.width - safeSize - 20, Math.max(20, this.targetX + (Math.random() > 0.5 ? step : -step)));
      this.targetY = Math.min(boardRect.height - safeSize - 20, Math.max(20, this.targetY + (Math.random() > 0.5 ? step * 0.7 : -step * 0.7)));

      if (Math.random() < 0.06 && this.minions.length < 3) {
        this.spawnMinion();
      }

      if (this.bossActive) {
        this.minions = this.minions.filter((minion) => {
          const dx = (minion.x + minion.size / 2) - (this.targetX + this.targetSize / 2);
          const dy = (minion.y + minion.size / 2) - (this.targetY + this.targetSize / 2);
          const distance = Math.hypot(dx, dy);

          if (distance < this.targetSize / 2 + minion.size / 2 + 6) {
            this.applyMinionEffect(minion);
            return false;
          }

          minion.x = Math.min(boardRect.width - minion.size - 10, Math.max(10, minion.x + (Math.random() > 0.5 ? 5 : -5)));
          minion.y = Math.min(boardRect.height - minion.size - 10, Math.max(10, minion.y + (Math.random() > 0.5 ? 4 : -4)));
          return true;
        });
      }
    },
  },
  template: /* html */ `
    <div class="container py-4">
      <section class="card p-4">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3">
          <div>
            <h1 class="h3 mb-2">Mini Game: Glow Catch</h1>
            <p class="mb-0">Click the glowing orb as fast as you can before time runs out.</p>
          </div>
          <div class="d-flex flex-wrap gap-2">
            <button class="btn btn-sm btn-primary" @click="startGame">Start</button>
            <div class="badge text-bg-light p-2">Score: {{ score }}</div>
            <div class="badge text-bg-light p-2">Time: {{ timeLeft }}s</div>
            <div class="badge text-bg-light p-2">Best: {{ bestScore }}</div>
            <div v-if="bossActive" class="badge text-bg-danger p-2">Boss: {{ bossName }}</div>
            <div v-if="freezeTimer > 0" class="badge text-bg-info p-2">Frozen: {{ freezeTimer }}s</div>
          </div>
        </div>

        <div class="mt-4">
          <div class="border rounded-3 p-3 bg-dark" style="min-height: 340px; position: relative; overflow: hidden;">
            <div ref="board" class="w-100 h-100" style="min-height: 300px; position: relative;">
              <div
                v-if="gameActive"
                class="rounded-circle position-absolute"
                @click="hitTarget"
                :style="{ width: targetSize + 'px', height: targetSize + 'px', left: targetX + 'px', top: targetY + 'px', background: bossActive ? bossGradient : targetPulse === 0 ? 'radial-gradient(circle, #ffe66d, #ff6b6b)' : targetPulse === 1 ? 'radial-gradient(circle, #7bdff2, #8b5cf6)' : 'radial-gradient(circle, #ff9f1c, #ff6b6b)', boxShadow: bossActive ? '0 0 28px rgba(248, 113, 113, 0.95)' : targetPulse === 0 ? '0 0 24px rgba(255, 230, 109, 0.95)' : targetPulse === 1 ? '0 0 28px rgba(123, 223, 242, 0.95)' : '0 0 30px rgba(255, 111, 97, 0.95)', transform: 'scale(1.04)', border: bossActive ? '3px solid rgba(255,255,255,0.7)' : 'none' }"
              ></div>

              <div v-for="minion in minions" :key="minion.id" class="position-absolute d-flex align-items-center justify-content-center rounded-circle border border-white" :style="{ left: minion.x + 'px', top: minion.y + 'px', width: minion.size + 'px', height: minion.size + 'px', background: minion.color, zIndex: 1, color: '#fff', fontSize: '22px', boxShadow: '0 0 22px rgba(255,255,255,0.18)' }">
                {{ minion.emoji }}
              </div>

              <div v-if="bossActive" class="position-absolute" :style="{ left: Math.max(12, targetX - 20) + 'px', top: Math.max(12, targetY - 36) + 'px', zIndex: 2, width: '180px' }">
                <div class="small text-white-50 mb-1">Boss fight</div>
                <div class="progress" style="height: 8px; background: rgba(255,255,255,0.15);">
                  <div class="progress-bar bg-danger" :style="{ width: (bossHealth / bossMaxHealth) * 100 + '%' }"></div>
                </div>
                <div class="small text-white mt-1">{{ bossName }} • {{ bossHealth }}/{{ bossMaxHealth }}</div>
              </div>
              <div v-else class="d-flex justify-content-center align-items-center h-100 text-center" style="color: #fff;">
                <div>
                  <div class="display-6 mb-2">🎮</div>
                  <div>{{ message }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
};
