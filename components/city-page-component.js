export default {
  name: 'city-page-component',
  data() {
    return {
      message: 'Chat with shopkeepers and try to bargain for a better deal.',
      stores: [
        {
          id: 'arcade-gems',
          name: 'Arcade Gems',
          theme: 'Skins',
          keeper: { name: 'Mia', emoji: '👩‍💻', greeting: 'Welcome to the neon wardrobe!' },
          description: 'A neon shop with skins, sound packs, and badge effects.',
          items: [
            { name: 'Photon Jacket', price: '12B coins' },
            { name: 'Circuit Visor', price: '8B coins' },
            { name: 'Holo Tag', price: '4B coins' },
          ],
          bought: false,
          negotiated: false,
          response: '',
        },
        {
          id: 'boost-bazaar',
          name: 'Boost Bazaar',
          theme: 'Power-ups',
          keeper: { name: 'Rex', emoji: '🧑‍🔧', greeting: 'Need a burst of speed? I got you.' },
          description: 'Glitchy boosts and charge packs for your digital run.',
          items: [
            { name: 'Speed Surge', price: '7B coins' },
            { name: 'Time Warp', price: '10B coins' },
            { name: 'Energy Shield', price: '6B coins' },
          ],
          bought: false,
          negotiated: false,
          response: '',
        },
        {
          id: 'pixel-palace',
          name: 'Pixel Palace',
          theme: 'Decor',
          keeper: { name: 'Nova', emoji: '🧑‍🎨', greeting: 'Make your space shine with a digital touch.' },
          description: 'Decor items and emoji packs to style your space.',
          items: [
            { name: 'Neon Plant', price: '3B coins' },
            { name: 'Holo Lamp', price: '5B coins' },
            { name: 'Emoji Banner', price: '2B coins' },
          ],
          bought: false,
          negotiated: false,
          response: '',
        },
      ],
    };
  },
  mounted() {
    this.startOfficerPatrol();
  },
  unmounted() {
    clearInterval(this.officerTimer);
  },
  methods: {
    startOfficerPatrol() {
      this.officerTimer = setInterval(() => {
        if (!this.officerActive && Math.random() < 0.35) {
          this.triggerOfficer();
        }
      }, 10000);
    },
    triggerOfficer() {
      const questions = [
        {
          text: 'Hey citizen, why are you visiting these shops today?',
          options: ['Just browsing', 'Looking for a bargain', 'Checking out the scene'],
        },
        {
          text: 'Do you have special credits to spend in this district?',
          options: ['I have some', 'I am saving up', 'Just exploring'],
        },
        {
          text: 'What are you planning to buy in the market?',
          options: ['A new gadget', 'A fun decoration', 'Something useful'],
        },
      ];
      const question = questions[Math.floor(Math.random() * questions.length)];
      this.officerQuestion = question.text;
      this.officerOptions = question.options;
      this.officerActive = true;
      this.officerResponse = '';
      this.message = 'Officer Bot stopped you for a quick question.';
    },
    answerOfficer(option) {
      this.officerActive = false;
      if (option === 'Looking for a bargain' || option === 'A new gadget') {
        this.officerResponse = `Officer Bot: "Keep it tidy. I am watching the deals closely."`;
        this.message = 'The officer bot let you continue, but stays aware.';
      } else if (option === 'I have some' || option === 'Just exploring') {
        this.officerResponse = `Officer Bot: "All right. Carry on, but stay sharp."`;
        this.message = 'You answered carefully and the officer bot steps back.';
      } else {
        this.officerResponse = `Officer Bot: "Good. This district prefers calm shoppers."`;
        this.message = 'You gave a calm answer and the officer bot lets you pass.';
      }
      setTimeout(() => {
        this.officerResponse = '';
      }, 7000);
    },
    bargain(store) {
      if (store.bought) {
        store.response = `${store.keeper.name}: "You already have a great deal. Ready when you are."`;
        return;
      }

      if (!store.negotiated) {
        const offers = [
          `Let's make it 10B coins if you take it now.`,
          `I'll throw in a free badge for that price.`,
          `Hmm... I can shave 1B coins off that offer.`,
          `I can give you a second item for less if you choose one now.`,
        ];
        const offer = offers[Math.floor(Math.random() * offers.length)];
        store.response = `${store.keeper.name}: "${offer}"`;
        store.negotiated = true;
        this.message = `You negotiated with ${store.keeper.name}. See their latest offer.`;
      } else {
        store.response = `${store.keeper.name}: "I've already given you the best deal. Ready to buy?"`;
      }
    },
    buy(store) {
      store.bought = true;
      store.response = `${store.keeper.name}: "Pleasure doing business. Enjoy it!"`;
      this.message = `Nice choice! ${store.name} is ready for you.`;
    },
  },
  template: /* html */ `
    <section class="container py-4">
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3 mb-4">
        <div>
          <h1 class="h3 mb-2">Neon City Market</h1>
          <p class="text-muted mb-0">Walk the glowing streets, talk to shopkeepers, and find the best deal for your digital items.</p>
        </div>
        <span class="badge text-bg-light p-2">City shopping</span>
      </div>

      <div class="row g-3">
        <div class="col-12 col-md-6 col-lg-4" v-for="store in stores" :key="store.id">
          <article class="city-shop-card h-100 shadow-sm border-0">
            <div class="shop-sign">{{ store.name }}</div>
            <div class="shop-window">
              <div class="shopkeeper-panel">
                <div class="shopkeeper-avatar">{{ store.keeper.emoji }}</div>
                <div>
                  <div class="shopkeeper-name">{{ store.keeper.name }}</div>
                  <small class="shopkeeper-title">{{ store.keeper.greeting }}</small>
                </div>
              </div>
            </div>
            <div class="card-body d-flex flex-column p-3">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <h2 class="h5 card-title mb-1">{{ store.name }}</h2>
                  <small class="text-muted">{{ store.description }}</small>
                </div>
                <span class="badge text-bg-primary ms-2">{{ store.theme }}</span>
              </div>

              <ul class="list-unstyled mb-2 text-muted flex-grow-1 shop-item-list">
                <li v-for="item in store.items" :key="item.name"><strong>{{ item.name }}</strong> — {{ item.price }}</li>
              </ul>

              <div class="shopkeeper-response text-white-50 mb-3" v-if="store.response">{{ store.response }}</div>

              <div class="d-grid gap-2">
                <button type="button" class="btn btn-outline-light btn-sm" @click="bargain(store)" :disabled="store.bought">
                  {{ store.negotiated ? 'Ask again' : 'Negotiate' }}
                </button>
                <button type="button" class="btn btn-primary btn-sm" @click="buy(store)" :disabled="store.bought">
                  {{ store.bought ? 'Bought' : 'Buy something' }}
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div class="alert alert-success mt-4" role="status">
        {{ message }}
      </div>
    </section>
  `,
};
