import LandingPageComponent from './components/landing-page-component.js';
import AboutPageComponent from './components/about-page-component.js';
import NavbarComponent from './components/navbar-component.js';
import CollectionPageComponent from './components/collection-page-component.js';
import ItemDetailPageComponent from './components/item-detail-page-component.js';
import GamePageComponent from './components/game-page-component.js';
import CityPageComponent from './components/city-page-component.js';
import OfficerBotComponent from './components/officer-bot-component.js';
import MonsterHelper from './components/monster-helper.js';
import AudioController from './components/audio-controller.js';

const routes = [
  {
    path: '/',
    component: LandingPageComponent,
  },
  {
    path: '/about',
    component: AboutPageComponent,
  },
  {
    path: '/items',
    component: CollectionPageComponent,
  },
  {
    path: '/items/:id',
    component: ItemDetailPageComponent,
  },
  {
    path: '/game',
    component: GamePageComponent,
  },
  {
    path: '/city',
    component: CityPageComponent,
  },
];

const router = VueRouter.createRouter({
  history: VueRouter.createWebHashHistory(),
  routes,
});

const updatePageState = () => {
  const isGamePage = router.currentRoute.value.path === '/game';
  document.body.classList.toggle('page-game', isGamePage);
  document.documentElement.classList.toggle('page-game', isGamePage);
};

router.afterEach(() => {
  updatePageState();
});

updatePageState();

const eventBus = Vue.reactive({});

const app = Vue.createApp({
  setup() {
    const itemsStore = Vue.reactive({
      items: [],
      isLoading: true,
      error: '',
    });

    fetch('items-template.csv')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Could not load CSV data file.');
        }
        return response.text();
      })
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: ({ data, errors }) => {
            if (errors.length > 0) {
              itemsStore.error = 'There was a problem reading the CSV data.';
              itemsStore.items = [];
            } else {
              itemsStore.items = data.map((row) => ({
                id: String(row.id || '').trim(),
                name: String(row.name || '').trim(),
                description: String(row.description || '').trim(),
                category: String(row.category || '').trim(),
                imageUrl: String(row.image_url || '').trim(),
                location: String(row.location || '').trim(),
              }));
              itemsStore.error = '';
            }
            itemsStore.isLoading = false;
          },
          error: () => {
            itemsStore.error = 'There was a problem parsing CSV data.';
            itemsStore.items = [];
            itemsStore.isLoading = false;
          },
        });
      })
      .catch(() => {
        itemsStore.error = 'There was a problem loading data.';
        itemsStore.items = [];
        itemsStore.isLoading = false;
      });

    Vue.provide('itemsStore', itemsStore);

    return {};
  },
});

app.component('navbar-component', NavbarComponent);
app.component('city-page-component', CityPageComponent);
app.component('officer-bot-component', OfficerBotComponent);
app.component('monster-helper', MonsterHelper);
app.component('audio-controller', AudioController);

// make the shared event bus available to components
app.provide('eventBus', eventBus);

const walker = document.querySelector('.little-walker');
const walkerFace = document.querySelector('.little-walker-face');
const fetchBall = document.querySelector('.fetch-ball');

if (walker && walkerFace) {
  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let walkerX = 20;
  let walkerY = window.innerHeight - 140;
  let attackTimer = 0;

  const updateWalker = () => {
    const dx = pointerX - walkerX;
    const dy = pointerY - walkerY;
    const distance = Math.hypot(dx, dy);
    const attackRange = 140;

    if (distance < attackRange) {
      attackTimer = 18;
      walker.classList.add('attacking');
      walkerFace.textContent = '💥';
    } else if (attackTimer > 0) {
      attackTimer -= 1;
      if (attackTimer === 0) {
        walker.classList.remove('attacking');
        walkerFace.textContent = '🤖';
      }
    } else {
      walker.classList.remove('attacking');
      walkerFace.textContent = '🤖';
    }

    if (!walker.classList.contains('attacking')) {
      walkerX += Math.sin(Date.now() * 0.0003) * 1.2;
      walkerY += Math.cos(Date.now() * 0.00024) * 0.9;
    } else {
      walkerX += dx * 0.04;
      walkerY += dy * 0.04;
    }

    walkerX = Math.max(20, Math.min(window.innerWidth - 80, walkerX));
    walkerY = Math.max(20, Math.min(window.innerHeight - 80, walkerY));

    walker.style.left = `${Math.round(walkerX)}px`;
    walker.style.top = `${Math.round(walkerY)}px`;
    walker.style.transform = 'none';

    window.requestAnimationFrame(updateWalker);
  };

  window.addEventListener('mousemove', (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
  });

  updateWalker();
}

if (fetchBall) {
  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let ballX = 40;
  let ballY = window.innerHeight - 120;
  let animationFrame = null;

  const updateBall = () => {
    const dx = pointerX - ballX;
    const dy = pointerY - ballY;
    const distance = Math.hypot(dx, dy);

    if (distance > 1) {
      const followSpeed = distance < 120 ? 0.45 : 0.16;
      ballX += dx * followSpeed;
      ballY += dy * followSpeed;
    }

    ballX = Math.max(20, Math.min(window.innerWidth - 80, ballX));
    ballY = Math.max(20, Math.min(window.innerHeight - 80, ballY));

    fetchBall.style.transform = `translate(${Math.round(ballX)}px, ${Math.round(ballY)}px)`;
    fetchBall.style.left = '0';
    fetchBall.style.top = '0';

    animationFrame = window.requestAnimationFrame(updateBall);
  };

  window.addEventListener('mousemove', (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
  });

  updateBall();
}

app.use(router);
app.mount('#app');
