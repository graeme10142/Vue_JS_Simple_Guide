const { createApp, computed, onMounted, reactive, ref } = Vue

const now = () => new Date().toLocaleTimeString()

const createLogger = () => {
  const logs = ref([])
  const buffer = []

  const log = (message) => {
    buffer.unshift({ time: now(), message })
    if (buffer.length > 120) buffer.length = 120
    logs.value = buffer.slice()
  }

  const clear = () => {
    buffer.length = 0
    logs.value = []
  }

  return { logs, log, clear }
}

const code = {
  reactivitySetup: `import { createApp, ref } from 'vue'

const app = createApp({
  setup() {
    const message = ref('Hello Vue!')
    const count = ref(0)

    const updateMessage = () => {
      count.value++
      message.value = \`Hello Vue! Clicked \${count.value} times\`
    }

    return { message, count, updateMessage }
  }
})

app.mount('#app')`,

  directivesTemplate: `<template>
  <!-- Conditional rendering -->
  <div v-if="isLoggedIn">
    Welcome back, {{ username }}!
  </div>

  <!-- List rendering -->
  <ul>
    <li v-for="item in items" :key="item.id">
      {{ item.name }}
    </li>
  </ul>

  <!-- Event handling -->
  <button @click="toggleLogin" @keyup.enter="toggleLogin">
    {{ isLoggedIn ? 'Logout' : 'Login' }}
  </button>

  <!-- Two-way data binding -->
  <input v-model="searchTerm" placeholder="Search..." />

  <!-- Dynamic attributes -->
  <img :src="imageUrl" :class="{ active: isActive }" />
</template>`,

  userCard: `// UserCard.vue - A reusable component
<template>
  <div class="user-card">
    <img :src="user.avatar" :alt="user.name" />
    <h3>{{ user.name }}</h3>
    <p>{{ user.email }}</p>
    <button @click="sendMessage">Send Message</button>
  </div>
</template>

<script>
export default {
  props: {
    user: { type: Object, required: true }
  },
  setup(props, { emit }) {
    const sendMessage = () => {
      emit('message-sent', props.user.id)
    }
    return { sendMessage }
  }
}
</script>`
,
  optionsApi: `export default {
  data() {
    return {
      count: 0,
      message: 'Hello Vue!'
    }
  },
  computed: {
    doubledCount() {
      return this.count * 2
    }
  },
  methods: {
    increment() {
      this.count++
    },
    updateMessage(newMessage) {
      this.message = newMessage
    }
  },
  mounted() {
    console.log('Component mounted')
  }
}`,

  compositionApi: `import { ref, computed, onMounted } from 'vue'

export default {
  setup() {
    // Counter feature
    const count = ref(0)
    const doubledCount = computed(() => count.value * 2)
    const increment = () => count.value++

    // Message feature
    const message = ref('Hello Vue!')
    const updateMessage = (newMessage) => {
      message.value = newMessage
    }

    // Lifecycle
    onMounted(() => {
      console.log('Component mounted')
    })

    return {
      count, doubledCount, increment,
      message, updateMessage
    }
  }
}`,

  vue3Features: `// Vue 3 features
<template>
  <!-- Multiple root elements allowed -->
  <header>
    <h1>{{ title }}</h1>
  </header>
  <main>
    <slot />
  </main>

  <!-- Teleport for modals -->
  <Teleport to="#modal-container">
    <div v-if="showModal" class="modal">
      <p>Modal content here</p>
    </div>
  </Teleport>
</template>`,

  progressiveEnhancement: `<!-- Add Vue to existing HTML page -->
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>

<div id="app">
  <h2>{{ title }}</h2>
  <button @click="increment">Count: {{ count }}</button>
</div>

<script>
const { createApp, ref } = Vue
createApp({
  setup() {
    const title = ref('Interactive Widget')
    const count = ref(0)
    const increment = () => count.value++
    return { title, count, increment }
  }
}).mount('#app')
</script>`,

  routerConfig: `import { createRouter, createWebHistory } from 'vue-router'
import Home from './components/Home.vue'
import About from './components/About.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  // Lazy load components
  { path: '/blog', component: () => import('./components/Blog.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router`,

  piniaStore: `import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({ count: 0 }),
  getters: {
    doubleCount: (state) => state.count * 2
  },
  actions: {
    increment() {
      this.count++
    }
  }
})`,

  cloudinary: `// Vue component with Cloudinary integration
<template>
  <div class="image-gallery">
    <CldUploadWidget :upload-preset="uploadPreset" @success="handleUpload">
      <button>Upload Images</button>
    </CldUploadWidget>

    <div class="gallery-grid">
      <CldImage
        v-for="image in images"
        :key="image.id"
        :src="image.public_id"
        :width="300"
        :height="200"
        crop="fill"
        @click="selectImage(image)"
      />
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { CldUploadWidget, CldImage } from '@cloudinary/vue'

export default {
  components: { CldUploadWidget, CldImage },
  setup() {
    const images = ref([])
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_PRESET

    const handleUpload = (result) => {
      images.value.push({
        id: result.info.public_id,
        public_id: result.info.public_id,
        url: result.info.secure_url
      })
    }

    const selectImage = (image) => {
      console.log('Selected:', image)
    }

    return { images, uploadPreset, handleUpload, selectImage }
  }
}
</script>`
}

const UserCard = {
  props: {
    user: { type: Object, required: true }
  },
  emits: ['message-sent'],
  template: `
    <div class="user-card">
      <img :src="user.avatar" :alt="user.name" />
      <h3>{{ user.name }}</h3>
      <p>{{ user.email }}</p>
      <button class="btn primary" @click="$emit('message-sent', user.id)">Send Message</button>
    </div>
  `
}

const OptionsDemo = {
  name: 'OptionsDemo',
  data() {
    return { count: 0, message: 'Hello Vue!' }
  },
  computed: {
    doubledCount() {
      return this.count * 2
    }
  },
  methods: {
    increment() {
      this.count++
    },
    updateMessage(newMessage) {
      this.message = newMessage
    }
  },
  mounted() {
    // demo-only
  },
  template: `
    <div class="row">
      <div class="kv"><div class="k">message</div><div class="v"><code>{{ message }}</code></div></div>
      <div class="kv"><div class="k">count / doubled</div><div class="v"><code>{{ count }}</code> / <code>{{ doubledCount }}</code></div></div>
      <div class="buttons">
        <button class="btn primary" @click="increment">Increment</button>
        <button class="btn" @click="updateMessage('Hello from Options API')">Update message</button>
      </div>
    </div>
  `
}

const CompositionDemo = {
  name: 'CompositionDemo',
  setup() {
    const count = ref(0)
    const doubledCount = computed(() => count.value * 2)
    const increment = () => count.value++

    const message = ref('Hello Vue!')
    const updateMessage = (newMessage) => {
      message.value = newMessage
    }

    onMounted(() => {
      // demo-only
    })

    return { count, doubledCount, increment, message, updateMessage }
  },
  template: `
    <div class="row">
      <div class="kv"><div class="k">message</div><div class="v"><code>{{ message }}</code></div></div>
      <div class="kv"><div class="k">count / doubled</div><div class="v"><code>{{ count }}</code> / <code>{{ doubledCount }}</code></div></div>
      <div class="buttons">
        <button class="btn primary" @click="increment">Increment</button>
        <button class="btn" @click="updateMessage('Hello from Composition API')">Update message</button>
      </div>
    </div>
  `
}

const Vue3FeaturesDemo = {
  props: { title: { type: String, required: true } },
  setup() {
    const showModal = ref(false)
    return { showModal }
  },
  template: `
    <header>
      <h2 style="margin:0 0 10px;">{{ title }}</h2>
    </header>
    <main>
      <slot />
      <div class="buttons" style="margin-top:12px;">
        <button class="btn purple" @click="showModal = true">Open Modal (Teleport)</button>
      </div>
    </main>

    <teleport to="#modal-container">
      <div v-if="showModal" class="modal-backdrop" @click.self="showModal = false">
        <div class="modal">
          <h3>Teleported modal</h3>
          <p>This is rendered outside the component tree using <code>&lt;Teleport&gt;</code>.</p>
          <button class="btn danger" @click="showModal = false">Close</button>
        </div>
      </div>
    </teleport>
  `
}

createApp({
  components: { UserCard, OptionsDemo, CompositionDemo, Vue3FeaturesDemo },
  setup() {
    const active = ref('reactivity')
    const { logs, log, clear } = createLogger()

    const tabs = [
      { id: 'reactivity', label: 'Reactivity + setup()' },
      { id: 'directives', label: 'Directives' },
      { id: 'components', label: 'Components (Props/Emits)' },
      { id: 'options', label: 'Options API' },
      { id: 'composition', label: 'Composition API' },
      { id: 'vue3', label: 'Vue 3 Features' },
      { id: 'cdn', label: 'Progressive Enhancement' },
      { id: 'router', label: 'Router Config' },
      { id: 'pinia', label: 'Pinia Store' },
      { id: 'cloudinary', label: 'Cloudinary Flow' }
    ]

    // Reactivity snippet demo
    const message = ref('Hello Vue!')
    const count = ref(0)
    const updateMessage = () => {
      count.value++
      message.value = `Hello Vue! Clicked ${count.value} times`
      log(`updateMessage(): count=${count.value}`)
    }

    // Directives demo state
    const isLoggedIn = ref(false)
    const username = ref('Graeme')
    const items = ref([
      { id: 1, name: 'Vue' },
      { id: 2, name: 'Directives' },
      { id: 3, name: 'Reactivity' }
    ])
    const nextItemId = ref(4)
    const searchTerm = ref('')
    const isActive = ref(false)
    const imageUrl = computed(() => {
      const base = 'https://res.cloudinary.com/demo/image/upload'
      const id = isActive.value ? 'samples/animals/kitten-playing' : 'samples/people/smiling-man'
      return `${base}/c_fill,w_320,h_200/${id}.jpg`
    })

    const toggleLogin = () => {
      isLoggedIn.value = !isLoggedIn.value
      log(`toggleLogin(): isLoggedIn=${isLoggedIn.value}`)
    }

    const addItem = () => {
      const name = searchTerm.value.trim() || `Item ${nextItemId.value}`
      items.value.push({ id: nextItemId.value++, name })
      log(`addItem(): "${name}"`)
    }

    const filteredItems = computed(() => {
      const q = searchTerm.value.toLowerCase().trim()
      if (!q) return items.value
      return items.value.filter((i) => i.name.toLowerCase().includes(q))
    })

    // Components + emits demo state
    const users = ref([
      {
        id: 1,
        name: 'Alice',
        email: 'alice@example.com',
        avatar: 'https://res.cloudinary.com/demo/image/upload/c_fill,w_240,h_160/samples/woman-on-a-rock.jpg'
      },
      {
        id: 2,
        name: 'Bob',
        email: 'bob@example.com',
        avatar: 'https://res.cloudinary.com/demo/image/upload/c_fill,w_240,h_160/samples/people/smiling-man.jpg'
      }
    ])
    const messageSentLog = ref([])
    const messageSentBuffer = []

    const onMessageSent = (userId) => {
      const user = users.value.find((u) => u.id === userId)
      const entry = { time: now(), message: `message-sent from userId=${userId} (${user?.name || 'unknown'})` }
      messageSentBuffer.unshift(entry)
      if (messageSentBuffer.length > 10) messageSentBuffer.length = 10
      messageSentLog.value = messageSentBuffer.slice()
      log(entry.message)
    }

    // Router config "play" (simulate matching + lazy load)
    const routes = [
      { path: '/', component: 'Home' },
      { path: '/about', component: 'About' },
      { path: '/blog', component: '(lazy) Blog' }
    ]
    const currentPath = ref('/')
    const matched = computed(() => routes.find((r) => r.path === currentPath.value) || null)
    const resolvedComponent = ref('')
    const resolving = ref(false)

    const resolveRoute = async () => {
      resolvedComponent.value = ''
      resolving.value = true
      const route = matched.value
      if (!route) {
        resolvedComponent.value = '(no match)'
        resolving.value = false
        return
      }
      if (route.path !== '/blog') {
        resolvedComponent.value = route.component
        resolving.value = false
        return
      }
      log('Lazy loading Blog component...')
      await new Promise((r) => setTimeout(r, 600))
      resolvedComponent.value = 'Blog'
      resolving.value = false
      log('Blog component loaded')
    }

    // Pinia-like store demo (no dependency)
    const storeState = reactive({ count: 0 })
    const doubleCount = computed(() => storeState.count * 2)
    const incrementStore = () => {
      storeState.count++
      log(`store.increment(): count=${storeState.count}`)
    }

    // Cloudinary flow demo (simulate uploads)
    const cloudName = ref('demo')
    const uploadPreset = ref('your_unsigned_preset')
    const images = ref([])
    const selectedImageId = ref('')

    const addFakeUpload = () => {
      const publicIds = ['sample', 'samples/people/smiling-man', 'samples/animals/kitten-playing']
      const pick = publicIds[Math.floor(Math.random() * publicIds.length)]
      const id = `${pick}-${Date.now()}`
      const url = `https://res.cloudinary.com/${cloudName.value}/image/upload/${pick}.jpg`
      images.value.unshift({ id, public_id: pick, url })
      selectedImageId.value = id
      log(`handleUpload(): added public_id=${pick}`)
    }

    const selectImage = (image) => {
      selectedImageId.value = image.id
      log(`selectImage(): ${image.public_id}`)
    }

    const selectedImage = computed(() => images.value.find((i) => i.id === selectedImageId.value) || null)
    const transformedUrl = computed(() => {
      if (!selectedImage.value) return ''
      return `https://res.cloudinary.com/${cloudName.value}/image/upload/c_fill,w_300,h_200/${selectedImage.value.public_id}.jpg`
    })

    return {
      active,
      tabs,
      logs,
      log,
      clear,
      code,
      // reactivity
      message,
      count,
      updateMessage,
      // directives
      isLoggedIn,
      username,
      searchTerm,
      isActive,
      imageUrl,
      toggleLogin,
      addItem,
      filteredItems,
      // components
      users,
      onMessageSent,
      messageSentLog,
      // router
      routes,
      currentPath,
      matched,
      resolvedComponent,
      resolving,
      resolveRoute,
      // pinia
      storeState,
      doubleCount,
      incrementStore,
      // cloudinary
      cloudName,
      uploadPreset,
      images,
      selectedImageId,
      addFakeUpload,
      selectImage,
      selectedImage,
      transformedUrl
    }
  },
  template: `
    <div class="container">
      <header class="header">
        <h1 class="title">Vue.js Simple Guide - Playground</h1>
        <p class="subtitle">Each tab matches a code snippet from the article. Change inputs and click buttons to see reactive updates.</p>
      </header>

      <nav class="tabs" role="tablist" aria-label="Examples">
        <button
          v-for="t in tabs"
          :key="t.id"
          class="tab"
          role="tab"
          :aria-selected="String(active === t.id)"
          @click="active = t.id"
        >{{ t.label }}</button>
      </nav>

      <div class="layout">
        <section class="card">
          <template v-if="active === 'reactivity'">
            <h2>Reactivity + setup() + ref()</h2>
            <p class="hint">This is the same pattern as the article's <code>createApp + setup + ref</code> snippet.</p>
            <div class="kv"><div class="k">message</div><div class="v"><code>{{ message }}</code></div></div>
            <div class="kv" style="margin-top:10px;"><div class="k">count</div><div class="v"><code>{{ count }}</code></div></div>
            <div class="buttons" style="margin-top:12px;">
              <button class="btn primary" @click="updateMessage">updateMessage()</button>
              <button class="btn danger" @click="count=0; message='Hello Vue!'; log('reset')">Reset</button>
            </div>
            <div class="code"><pre>{{ code.reactivitySetup }}</pre></div>
          </template>

          <template v-else-if="active === 'directives'">
            <h2>Directives</h2>
            <p class="hint">Play with <code>v-if</code>, <code>v-for</code>, <code>@click</code>, <code>@keyup.enter</code>, <code>v-model</code>, and dynamic bindings.</p>
            <div class="buttons">
              <button class="btn primary" @click="toggleLogin" @keyup.enter="toggleLogin">
                {{ isLoggedIn ? 'Logout' : 'Login' }}
              </button>
              <button class="btn purple" @click="isActive = !isActive; log('toggle active image: ' + isActive)">
                Toggle image active
              </button>
            </div>

            <div class="row two" style="margin-top:12px;">
              <div class="kv"><div class="k">Conditional (v-if)</div><div class="v">
                <span v-if="isLoggedIn">Welcome back, <code>{{ username }}</code>!</span>
                <span v-else class="pill">Not logged in</span>
              </div></div>

              <div class="field">
                <label>username (v-model)</label>
                <input v-model="username" />
              </div>
            </div>

            <div class="row two" style="margin-top:12px;">
              <div class="field">
                <label>searchTerm (v-model)</label>
                <input v-model="searchTerm" placeholder="Try: vue" @keyup.enter="addItem" />
              </div>
              <div class="buttons" style="align-self:end;">
                <button class="btn" @click="addItem">Add item</button>
              </div>
            </div>

            <div class="kv" style="margin-top:12px;">
              <div class="k">List (v-for)</div>
              <div class="v">
                <ul style="margin:0; padding-left:18px;">
                  <li v-for="item in filteredItems" :key="item.id"><code>{{ item.id }}</code> {{ item.name }}</li>
                </ul>
              </div>
            </div>

            <div style="margin-top:12px;">
              <img :src="imageUrl" :class="{ 'active-img': isActive }" alt="demo" style="width:100%; max-width:420px; border-radius:14px; border:1px solid rgba(255,255,255,0.12);" />
            </div>

            <div class="code"><pre>{{ code.directivesTemplate }}</pre></div>
          </template>

          <template v-else-if="active === 'components'">
            <h2>Components (Props + Emits)</h2>
            <p class="hint">The parent passes a <code>user</code> prop, the child emits <code>message-sent</code>.</p>
            <div class="grid">
              <UserCard v-for="u in users" :key="u.id" :user="u" @message-sent="onMessageSent" />
            </div>
            <div class="kv" style="margin-top:12px;">
              <div class="k">Parent event log</div>
              <div class="v">
                <div v-if="messageSentLog.length === 0" class="pill">(no events yet)</div>
                <ul v-else style="margin:0; padding-left:18px;">
                  <li v-for="(e, idx) in messageSentLog" :key="idx"><code>{{ e.time }}</code> {{ e.message }}</li>
                </ul>
              </div>
            </div>
            <div class="code"><pre>{{ code.userCard }}</pre></div>
          </template>

          <template v-else-if="active === 'options'">
            <h2>Options API</h2>
            <p class="hint">Same features as Composition API, but organized by options: <code>data</code>, <code>computed</code>, <code>methods</code>, lifecycle hooks.</p>
            <OptionsDemo />
            <div class="code"><pre>{{ code.optionsApi }}</pre></div>
          </template>

          <template v-else-if="active === 'composition'">
            <h2>Composition API</h2>
            <p class="hint">Same features as Options API, but organized by feature inside <code>setup()</code>.</p>
            <CompositionDemo />
            <div class="code"><pre>{{ code.compositionApi }}</pre></div>
          </template>

          <template v-else-if="active === 'vue3'">
            <h2>Vue 3 features: fragments + slots + Teleport</h2>
            <p class="hint">This demo renders multiple root elements and teleports a modal to <code>#modal-container</code>.</p>
            <Vue3FeaturesDemo title="MyComponent">
              <p class="hint" style="margin:0;">Slot content from the parent goes here.</p>
            </Vue3FeaturesDemo>
            <div class="code"><pre>{{ code.vue3Features }}</pre></div>
          </template>

          <template v-else-if="active === 'cdn'">
            <h2>Progressive enhancement</h2>
            <p class="hint">This is the exact “drop Vue into HTML” snippet style (shown below). The playground itself uses local <code>node_modules</code> Vue.</p>
            <div class="code"><pre>{{ code.progressiveEnhancement }}</pre></div>
          </template>

          <template v-else-if="active === 'router'">
            <h2>Router config (concept demo)</h2>
            <p class="hint">Instead of pulling in vue-router, this lets you play with the route table and see matching + lazy loading.</p>
            <div class="kv"><div class="k">routes</div><div class="v"><code>{{ JSON.stringify(routes) }}</code></div></div>
            <div class="row two" style="margin-top:12px;">
              <div class="field">
                <label>currentPath</label>
                <select v-model="currentPath">
                  <option value="/">/</option>
                  <option value="/about">/about</option>
                  <option value="/blog">/blog</option>
                  <option value="/nope">/nope</option>
                </select>
              </div>
              <div class="buttons" style="align-self:end;">
                <button class="btn primary" @click="resolveRoute">Resolve</button>
              </div>
            </div>
            <div class="kv" style="margin-top:12px;">
              <div class="k">matched</div>
              <div class="v"><code>{{ matched ? JSON.stringify(matched) : '(none)' }}</code></div>
            </div>
            <div class="kv" style="margin-top:10px;">
              <div class="k">component</div>
              <div class="v">
                <span v-if="resolving" class="pill">loading...</span>
                <code v-else>{{ resolvedComponent || '(click Resolve)' }}</code>
              </div>
            </div>
            <div class="code"><pre>{{ code.routerConfig }}</pre></div>
          </template>

          <template v-else-if="active === 'pinia'">
            <h2>Pinia store (concept demo)</h2>
            <p class="hint">This mirrors the snippet's shape: state + getter + action (implemented with Vue reactivity).</p>
            <div class="kv"><div class="k">count</div><div class="v"><code>{{ storeState.count }}</code></div></div>
            <div class="kv" style="margin-top:10px;"><div class="k">doubleCount (getter)</div><div class="v"><code>{{ doubleCount }}</code></div></div>
            <div class="buttons" style="margin-top:12px;">
              <button class="btn primary" @click="incrementStore">increment()</button>
              <button class="btn danger" @click="storeState.count=0; log('store reset')">Reset</button>
            </div>
            <div class="code"><pre>{{ code.piniaStore }}</pre></div>
          </template>

          <template v-else-if="active === 'cloudinary'">
            <h2>Cloudinary integration (data-flow demo)</h2>
            <p class="hint">This mirrors the reactive flow: uploads add entries to <code>images</code>, the gallery updates, and selecting an image updates UI.</p>
            <div class="row two">
              <div class="field">
                <label>cloudName</label>
                <input v-model="cloudName" placeholder="demo" />
              </div>
              <div class="field">
                <label>uploadPreset (placeholder)</label>
                <input v-model="uploadPreset" />
              </div>
            </div>
            <div class="buttons" style="margin-top:12px;">
              <button class="btn primary" @click="addFakeUpload">Simulate upload (handleUpload)</button>
              <button class="btn danger" @click="images=[]; selectedImageId=''; log('cleared images')">Clear</button>
            </div>
            <div class="kv" style="margin-top:12px;">
              <div class="k">selected URL</div>
              <div class="v"><code>{{ transformedUrl || '(select an image)' }}</code></div>
            </div>
            <div v-if="transformedUrl" style="margin-top:12px;">
              <img :src="transformedUrl" alt="selected" style="width:100%; max-width:520px; border-radius:14px; border:1px solid rgba(255,255,255,0.12);" />
            </div>
            <div class="grid" style="margin-top:12px;">
              <button
                v-for="img in images"
                :key="img.id"
                class="btn"
                :class="{ primary: img.id === selectedImageId }"
                @click="selectImage(img)"
                style="text-align:left;"
              >
                <div><strong>{{ img.public_id }}</strong></div>
                <div style="font-size:12px; color:rgba(255,255,255,0.7); overflow:hidden; text-overflow:ellipsis;">{{ img.url }}</div>
              </button>
            </div>
            <div class="code"><pre>{{ code.cloudinary }}</pre></div>
          </template>
        </section>

        <aside class="card log">
          <div class="log-header">
            <h3 class="log-title">Event log</h3>
            <button class="btn danger" @click="clear">Clear</button>
          </div>
          <div class="log-box" role="log" aria-label="Event log">
            <p v-if="logs.length === 0" class="log-line" style="color: rgba(255,255,255,0.55);">No events yet.</p>
            <p v-for="(l, i) in logs" :key="i" class="log-line">
              <span class="time">{{ l.time }}</span>
              <span>{{ l.message }}</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  `
}).mount('#app')
