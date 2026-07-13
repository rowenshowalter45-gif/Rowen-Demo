export default {
  name: 'officer-bot-component',
  data() {
    return {
      offDuty: false,
      officerActive: false,
      officerQuestion: '',
      officerOptions: [],
      officerResponse: '',
      officerName: 'Vivian',
      timerId: null,
    };
  },
  mounted() {
    this.startPatrol();
  },
  unmounted() {
    clearTimeout(this.timerId);
  },
  methods: {
    startPatrol() {
      const schedule = () => {
        const delay = 12000 + Math.random() * 10000;
        this.timerId = setTimeout(() => {
          if (!this.officerActive && Math.random() < 0.55) {
            this.triggerOfficer();
          }
          schedule();
        }, delay);
      };
      schedule();
    },
    triggerOfficer() {
      const questions = [
        {
          text: `${this.officerName}: "What brings you through the market tonight?"`,
          options: [
            { label: 'Just looking around', tag: 'browse' },
            { label: 'Hunting a deal', tag: 'deal' },
            { label: 'Checking out the shops', tag: 'shops' },
          ],
        },
        {
          text: `${this.officerName}: "Are you buying today or just gathering ideas?"`,
          options: [
            { label: 'Maybe I will buy', tag: 'maybe' },
            { label: 'Just gathering ideas', tag: 'browse' },
            { label: 'Comparing prices', tag: 'compare' },
          ],
        },
        {
          text: `${this.officerName}: "What kind of item are you hoping to find?"`,
          options: [
            { label: 'Something useful', tag: 'useful' },
            { label: 'Something cool', tag: 'cool' },
            { label: 'Something simple', tag: 'simple' },
          ],
        },
      ];
      const question = questions[Math.floor(Math.random() * questions.length)];
      this.officerQuestion = question.text;
      this.officerOptions = question.options;
      this.officerActive = true;
      this.officerResponse = '';
    },
    answerOfficer(option) {
      this.officerActive = false;
      const responseMap = {
        browse: [
          `${this.officerName}: "Nice. Keep your eyes open, and if you see a great deal, move fast.", I don’t know a lot about the vendors here, just what I can see from patrol."`,
          `${this.officerName}: "Cool, take your time. The market is friendlier than it looks.", I can’t promise I know every corner of this district."`,
        ],
        deal: [
          `${this.officerName}: "A deal hunter, huh? Good. Don’t get distracted by the flashiest signs.", I don’t know a lot about the best bargains, but I know trouble when I see it."`,
          `${this.officerName}: "I respect that. A smart buyer watches the whole block.", I’m not the expert, just the one trying to keep things quiet."`,
        ],
        shops: [
          `${this.officerName}: "There’s a lot to see. Watch for odd offers in the side alleys.", I don’t know a lot about what’s good, though."`,
          `${this.officerName}: "I’ll keep an eye out too. This place can move fast.", I’m just here on patrol, not a merchant."`,
        ],
        maybe: [
          `${this.officerName}: "Sounds fair. If something clicks, the stall owner will be ready.", I don’t know a lot about their stock, but I know when something feels off."`,
          `${this.officerName}: "If you decide to buy, don’t let the glow sway you too much.", I’m not the best source for deals, just a friendly warning."`,
        ],
        compare: [
          `${this.officerName}: "That’s a good approach. Compare carefully before you commit.", I don’t know a lot about prices, but I know haggling can get messy."`,
          `${this.officerName}: "Smart. There are a few good prices hidden in the crowd.", I’m no market guide, I just watch the scene."`,
        ],
        useful: [
          `${this.officerName}: "Keep the practical stuff in mind. The flashy items are easy to overpay for.", I don’t know a lot about tech, but I know value when I see it."`,
          `${this.officerName}: "Useful gear is often the best find here. Stay sharp.", I’m not the one selling, just watching the area."`,
        ],
        cool: [
          `${this.officerName}: "Cool stuff catches attention, but don’t forget value.", I don’t know a lot about style, just the good sense to stay safe."`,
          `${this.officerName}: "If it looks amazing, make sure it also works for you.", I’m no expert, I just keep the peace."`,
        ],
        simple: [
          `${this.officerName}: "Simple picks can be the best. The noise here is mostly decoration.", I don’t know a lot, but I know when a choice seems grounded."`,
          `${this.officerName}: "Good choice. The simple deals are often the most honest ones.", I’m not the market voice, just a patrol bot with a half-remembered patrol route."`,
        ],
      };
      const responses = responseMap[option.tag] || [`${this.officerName}: "I’m just checking in. Keep moving on.", I don’t know a lot beyond that."`];
      const response = responses[Math.floor(Math.random() * responses.length)];
      this.officerResponse = response;
      setTimeout(() => {
        this.officerResponse = '';
      }, 7000);
    },
  },
  template: /* html */ `
    <div class="officer-bot-overlay" v-if="officerActive || officerResponse">
      <div class="officer-bot-panel">
        <div class="officer-bot-icon">🤖</div>
        <div class="officer-bot-content">
          <div v-if="officerActive" class="officer-bot-question">
            <p class="mb-3">{{ officerQuestion }}</p>
            <div class="d-flex flex-wrap gap-2">
              <button
                v-for="option in officerOptions"
                :key="option.tag"
                type="button"
                class="btn btn-outline-light btn-sm"
                @click="answerOfficer(option)">
                {{ option.label }}
              </button>
            </div>
          </div>
          <div v-else class="officer-bot-answer">
            <p class="mb-0">{{ officerResponse }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
};
