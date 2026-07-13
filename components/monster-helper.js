export default {
  name: 'monster-helper',
  setup() {
    const open = Vue.ref(false);
    const eventBus = Vue.inject('eventBus');
    const input = Vue.ref('');
    const messages = Vue.ref([
      { from: 'bot', text: "Hi — I'm Vivian the helper! Ask me how to browse games." },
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
      let reply = "Sorry, I don't know that yet — try 'browse' or 'details'.";
      if (q.includes('browse') || q.includes('collection')) reply = "Click 'Browse Games' or open the Collection page to see game cards.";
      else if (q.includes('detail') || q.includes('open') || q.includes('view')) reply = "Open any card and click 'View details' to see more about a game.";
      else if (q.includes('free') || q.includes('price')) reply = "This sample dataset shows free or playable links in the Location column (e.g. 'Web (play online)', 'itch.io').";
      else if (q.includes('kids') || q.includes('children') || q.includes('brother')) reply = "Look for keywords like 'calm', 'family', or 'easy' in descriptions to find kid-friendly games.";
      else if (q.includes('help') || q.includes('hello') || q.includes('hi')) reply = "Hi! I'm Vivian. Ask me 'how to browse' or 'how to open details'.";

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
              <strong>Vivian</strong>
              <div class="small text-muted">Your friendly helper</div>
            </div>
          </div>
          <button class="btn btn-sm btn-light" @click="toggle">✕</button>
        </div>

        <div class="monster-messages" ref="panelRef">
          <div v-for="(m, i) in messages" :key="i" class="mb-2">
            <div v-if="m.from==='bot'" class="text-start">
              <div class="badge text-bg-light mb-1">Vivian</div>
              <div class="monster-bubble bot">{{ m.text }}</div>
            </div>
            <div v-else class="text-end">
              <div class="monster-bubble user">{{ m.text }}</div>
            </div>
          </div>
        </div>

        <div class="monster-input d-flex gap-2 mt-2">
          <input v-model="input" @keyup.enter="send" class="form-control form-control-sm" placeholder="Ask Vivian..." />
          <button class="btn btn-primary btn-sm" @click="send">Send</button>
        </div>
      </div>

      <button class="monster-button btn btn-primary" @click="toggle" aria-label="Open helper">
        <span class="monster-emoji">👾</span>
      </button>
    </div>
  `,
};
