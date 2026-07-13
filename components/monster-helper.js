export default {
  name: 'monster-helper',
  setup() {
    const open = Vue.ref(false);
    const eventBus = Vue.inject('eventBus');
    const input = Vue.ref('');
    const messages = Vue.ref([
      { from: 'bot', text: "Hi. I’m the Vivian help bot. I can help with the app, sort of. Ask me something simple and I’ll try my best." },
    ]);
    const panelRef = Vue.ref(null);

    function toggle() {
      open.value = !open.value;
      eventBus.isMunchOpen = open.value;
      // small welcome when opening
      if (open.value && messages.value.length === 1) {
        Vue.nextTick(() => {
          if (panelRef.value) panelRef.value.scrollTop = panelRef.value.scrollHeight;
        });
      }
    }

    function send() {
      const text = String(input.value || '').trim();
      if (!text) return;
      messages.value.push({ from: 'user', text });

      // simple canned responder
      const q = text.toLowerCase();
      let reply = "Umm... I’m not totally sure, but you can try asking about browsing, details, prices, or kid-friendly games.";
      if (q.includes('browse') || q.includes('collection') || q.includes('games')) reply = "You can start with the Collection page or the Browse Games option. That’s usually the easiest place to look.";
      else if (q.includes('detail') || q.includes('open') || q.includes('view') || q.includes('card')) reply = "Tap a game card and look for the details button. That’s where you usually find the extra info.";
      else if (q.includes('free') || q.includes('price') || q.includes('cost')) reply = "The Location column usually has the free or playable links, like 'Web (play online)' or 'itch.io'.";
      else if (q.includes('kid') || q.includes('kids') || q.includes('children') || q.includes('family') || q.includes('easy') || q.includes('calm')) reply = "If you want kid-friendly choices, look for words like 'calm', 'family', or 'easy' in the descriptions.";
      else if (q.includes('help') || q.includes('hello') || q.includes('hi') || q.includes('who')) reply = "Hi. I’m the Vivian help bot. I can point you around the app and help you find the right stuff.";
      else if (q.includes('thanks') || q.includes('thank you')) reply = "You’re welcome. I’m here to help, even if I’m a little scattered.";
      else if (q.includes('what') || q.includes('where')) reply = "I can help you find where things are in the app. Just tell me what you’re looking for and I’ll try to point you there.";
      else if (q.includes('recommend') || q.includes('suggest') || q.includes('fun')) reply = "If you want a fun pick, I’d go for something simple, cozy, or easy to start with.";
      else if (q.includes('home') || q.includes('start')) reply = "Starting from the main page is a good move. That’s usually the easiest place to begin.";

      // simulate a short delay
      setTimeout(() => {
        messages.value.push({ from: 'bot', text: reply });
      }, 400 + Math.random() * 400);

      input.value = '';
    }

    Vue.watch(messages, () => {
      Vue.nextTick(() => {
        if (panelRef.value) panelRef.value.scrollTop = panelRef.value.scrollHeight;
      });
    });

    return { open, input, messages, toggle, send, panelRef };
  },
  template: /* html */ `
    <div class="monster-helper" :class="{ open: open }">
      <div class="monster-panel" v-if="open">
        <div class="monster-header d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center gap-2">
            <div class="monster-avatar">👾</div>
            <div>
              <strong>Vivian help bot</strong>
              <div class="small text-muted">A simple helper</div>
            </div>
          </div>
          <button class="btn btn-sm btn-light" @click="toggle">✕</button>
        </div>

        <div class="monster-messages" ref="panelRef">
          <div v-for="(m, i) in messages" :key="i" class="mb-2">
            <div v-if="m.from==='bot'" class="text-start">
              <div class="badge text-bg-light mb-1">Vivian help bot</div>
              <div class="monster-bubble bot">{{ m.text }}</div>
            </div>
            <div v-else class="text-end">
              <div class="monster-bubble user">{{ m.text }}</div>
            </div>
          </div>
        </div>

        <div class="monster-input d-flex gap-2 mt-2">
          <input v-model="input" @keyup.enter="send" class="form-control form-control-sm" placeholder="Ask the Vivian help bot..." />
          <button class="btn btn-primary btn-sm" @click="send">Send</button>
        </div>
      </div>

      <button class="monster-button btn btn-primary" @click="toggle" aria-label="Open helper">
        <span class="monster-emoji">👾</span>
      </button>
    </div>
  `,
};
