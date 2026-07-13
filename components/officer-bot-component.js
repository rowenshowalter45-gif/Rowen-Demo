export default {
  name: 'officer-bot-component',
  data() {
    return {
      offDuty: false,
      officerActive: false,
      officerQuestion: '',
      officerOptions: [],
      officerResponse: '',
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
          text: 'Officer Bot: "What brings you to this district tonight?"',
          options: ['Just sightseeing.', 'Shopping for a deal.', 'Checking the shops.'],
        },
        {
          text: 'Officer Bot: "Are you using credits or just browsing?"',
          options: ['I have credits.', 'I am browsing only.', 'I am comparing items.'],
        },
        {
          text: 'Officer Bot: "Do you plan to buy something soon?"',
          options: ['Maybe later.', 'Yes, if the price is right.', 'Just looking around.'],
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
      const responses = {
        'Just sightseeing.': 'Officer Bot: "Fine. Stay sharp and enjoy the city."',
        'Shopping for a deal.': 'Officer Bot: "Keep your receipts ready. I am watching the offers."',
        'Checking the shops.': 'Officer Bot: "All good. Keep the area calm."',
        'I have credits.': 'Officer Bot: "Keep it honest. I will be nearby."',
        'I am browsing only.': 'Officer Bot: "Good. Stay on the path and don’t cause trouble."',
        'I am comparing items.': 'Officer Bot: "Smart move. Be careful with the flashy signs."',
        'Maybe later.': 'Officer Bot: "Then move along, citizen."',
        'Yes, if the price is right.': 'Officer Bot: "Watch the discounts, but stay clear of the scanners."',
        'Just looking around.': 'Officer Bot: "That is the safest answer here."',
      };
      this.officerResponse = responses[option] || 'Officer Bot: "Keep it steady."';
      setTimeout(() => {
        this.officerResponse = '';
      }, 6000);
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
                :key="option"
                type="button"
                class="btn btn-outline-light btn-sm"
                @click="answerOfficer(option)">
                {{ option }}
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
