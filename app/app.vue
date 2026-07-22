<script setup lang="ts">
const releaseRepository = 'c-c/c-c-release';
const releaseRepositoryUrl = `https://github.com/${releaseRepository}`;
const starCount = ref<number | null>(null);

const coreFeatures = [
  {
    eyebrow: 'Runtime',
    title: 'Local-First AI Runtime',
    description: 'Run local and cloud models through one unified runtime.',
    points: [
      'Local and remote LLMs',
      'OpenAI-compatible APIs',
      'One-click runtime management',
      'Zero vendor lock-in'
    ],
    icon: 'pi pi-bolt',
    tone: 'green'
  },
  {
    eyebrow: 'Models',
    title: 'Unified Model Hub',
    description: 'Manage every AI model in one place.',
    points: [
      'GGUF and llama.cpp',
      'Ollama support',
      'Cloud providers',
      'Version and storage management'
    ],
    icon: 'pi pi-box',
    tone: 'violet'
  },
  {
    eyebrow: 'Gateway',
    title: 'AI Gateway',
    description: 'One endpoint for every model. No code changes required.',
    points: [
      'OpenAI compatible',
      'Request routing',
      'Load balancing',
      'Provider switching'
    ],
    icon: 'pi pi-send',
    tone: 'amber'
  },
  {
    eyebrow: 'Agents',
    title: 'Agent Workspace',
    description: 'Build AI agents with composable tools.',
    points: [
      'MCP support',
      'Tool calling',
      'Prompt templates',
      'Workflow orchestration'
    ],
    icon: 'pi pi-sitemap',
    tone: 'coral'
  },
  {
    eyebrow: 'Network',
    title: 'AI Network',
    description: 'Connect local AI beyond localhost with secure access.',
    points: [
      'Secure peer-to-peer access',
      'Remote device connectivity',
      'Self-hosted AI network',
      'Zero public exposure'
    ],
    icon: 'pi pi-share-alt',
    tone: 'cyan'
  },
  {
    eyebrow: 'Automation',
    title: 'Workflow Automation',
    description: 'Automate repetitive AI tasks across tools and models.',
    points: [
      'Composable steps',
      'Reusable prompts',
      'Scheduled runs',
      'Human-in-the-loop control'
    ],
    icon: 'pi pi-replay',
    tone: 'rose'
  },
  {
    eyebrow: 'Desktop',
    title: 'Desktop Native',
    description: 'Designed as a true desktop application.',
    points: [
      'Cross platform',
      'Native performance',
      'GPU acceleration',
      'Offline ready'
    ],
    icon: 'pi pi-desktop',
    tone: 'blue'
  },
  {
    eyebrow: 'Privacy',
    title: 'Privacy by Default',
    description: 'Your data stays under your control.',
    points: [
      'Local processing',
      'Offline available',
      'Self-hosted',
      'No mandatory cloud'
    ],
    icon: 'pi pi-shield',
    tone: 'mint'
  }
];

const advancedFeatures = [
  {
    title: 'Runtime Management',
    text: 'Start, stop and monitor local AI runtimes.',
    icon: 'pi pi-server'
  },
  {
    title: 'Model Library',
    text: 'Download, import and switch models effortlessly.',
    icon: 'pi pi-database'
  },
  {
    title: 'Multi-Provider',
    text: 'Mix OpenAI, Anthropic, Gemini, Ollama and local models.',
    icon: 'pi pi-cloud'
  },
  {
    title: 'MCP Native',
    text: 'First-class Model Context Protocol integration.',
    icon: 'pi pi-wrench'
  },
  {
    title: 'API Proxy',
    text: 'Expose local models as OpenAI-compatible APIs.',
    icon: 'pi pi-code'
  },
  {
    title: 'Observability',
    text: 'Monitor requests, tokens, latency and runtime status.',
    icon: 'pi pi-eye'
  },
  {
    title: 'Multi-Workspace',
    text: 'Separate environments for different projects.',
    icon: 'pi pi-folder'
  },
  {
    title: 'GPU Ready',
    text: 'Use local acceleration where the machine allows it.',
    icon: 'pi pi-cog'
  }
];

const comparisonRows = [
  ['Chat Client', 'AI Platform'],
  ['Single Runtime', 'Multiple Runtimes'],
  ['Single Model', 'Unified Model Hub'],
  ['Local Only', 'Local + Remote'],
  ['Manual Configuration', 'One-click Management'],
  ['Isolated Device', 'Connected AI Network'],
  ['Limited Extensibility', 'Plugin Architecture']
];

const carouselOptions = [
  {
    breakpoint: '1180px',
    numVisible: 2,
    numScroll: 1
  },
  {
    breakpoint: '740px',
    numVisible: 1,
    numScroll: 1
  }
];

const currentYear = new Date().getFullYear();

const formattedStarCount = computed(() => {
  if (starCount.value === null) {
    return '';
  }

  return new Intl.NumberFormat('en', {
    notation: starCount.value >= 1000 ? 'compact' : 'standard',
    maximumFractionDigits: 1
  }).format(starCount.value);
});

onMounted(async () => {
  try {
    const response = await fetch(`https://api.github.com/repos/${releaseRepository}`, {
      headers: {
        Accept: 'application/vnd.github+json'
      }
    });

    if (!response.ok) {
      return;
    }

    const repository = (await response.json()) as { stargazers_count?: number };

    if (typeof repository.stargazers_count === 'number') {
      starCount.value = repository.stargazers_count;
    }
  } catch {
    starCount.value = null;
  }
});

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
};
</script>

<template>
  <div class="site-shell app-dark">
    <header class="topbar">
      <a class="brand" href="#top" aria-label="c-c home">
        <span class="brand-mark">c-c</span>
        <span class="brand-text">Local AI Infrastructure</span>
      </a>

      <nav class="nav-links" aria-label="Primary navigation">
        <a href="#features">Features</a>
        <a href="#network">Network</a>
        <a href="#why">Why c-c</a>
      </nav>

      <Button
        class="nav-button"
        as="a"
        :href="releaseRepositoryUrl"
        target="_blank"
        rel="noopener noreferrer"
        size="small"
        rounded
      >
        <i class="pi pi-github" aria-hidden="true" />
        Releases
        <span
          v-if="formattedStarCount"
          class="star-count"
          :aria-label="`${formattedStarCount} GitHub stars`"
        >
          <i class="pi pi-star-fill" aria-hidden="true" />
          <span>{{ formattedStarCount }}</span>
        </span>
      </Button>
    </header>

    <main id="top">
      <section class="hero-section" aria-labelledby="hero-title">
        <div class="hero-bg" aria-hidden="true" />
        <div class="hero-scrim" aria-hidden="true" />

        <div class="hero-content">
          <!--
          <Tag
            class="hero-tag"
            value="Open Workspace for Local AI"
            rounded
          />
          -->
          <h1 id="hero-title">c-c</h1>
          <p class="hero-line">Local AI, Without Limits.</p>
          <p class="hero-copy">
            One workspace for Models, Agents, Network and Workflows.
          </p>

          <div class="hero-actions">
            <Button class="primary-button" type="button" @click="scrollTo('features')">
              <i class="pi pi-play" aria-hidden="true" />
              Explore Core Features
            </Button>
            <Button
              class="ghost-button"
              type="button"
              text
              @click="scrollTo('network')"
            >
              <i class="pi pi-share-alt" aria-hidden="true" />
              See AI Network
            </Button>
          </div>

          <div class="runtime-strip" aria-label="c-c workspace capabilities">
            <span>Models</span>
            <span>Agents</span>
            <span>Gateway</span>
            <span>Network</span>
            <span>Workflows</span>
          </div>
        </div>
      </section>

      <section id="features" class="section features-section">
        <div class="section-heading">
          <p class="eyebrow">Core slide</p>
          <h2>Everything your AI needs. One desktop.</h2>
          <p>
            c-c is not a chat client. It is a local AI infrastructure platform
            for running, connecting and orchestrating AI across your machine and
            trusted devices.
          </p>
        </div>

        <Carousel
          :value="coreFeatures"
          :num-visible="3"
          :num-scroll="1"
          :responsive-options="carouselOptions"
          circular
          :autoplay-interval="4800"
        >
          <template #item="{ data }">
            <article class="feature-slide" :class="`tone-${data.tone}`">
              <div class="feature-icon">
                <i :class="data.icon" aria-hidden="true" />
              </div>
              <p class="slide-eyebrow">{{ data.eyebrow }}</p>
              <h3>{{ data.title }}</h3>
              <p class="feature-description">{{ data.description }}</p>
              <ul>
                <li v-for="point in data.points" :key="point">
                  <i class="pi pi-arrow-right" aria-hidden="true" />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </article>
          </template>
        </Carousel>
      </section>

      <section class="section advanced-section" aria-labelledby="advanced-title">
        <div class="section-heading compact">
          <p class="eyebrow">Advanced features</p>
          <h2 id="advanced-title">Built for people who run AI every day.</h2>
        </div>

        <div class="advanced-grid">
          <article
            v-for="item in advancedFeatures"
            :key="item.title"
            class="advanced-item"
          >
            <i :class="item.icon" aria-hidden="true" />
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </article>
        </div>
      </section>

      <section id="network" class="network-section" aria-labelledby="network-title">
        <div class="network-copy">
          <p class="eyebrow">Signature capability</p>
          <h2 id="network-title">AI Network moves c-c beyond localhost.</h2>
          <p>
            Secure peer-to-peer access lets local AI become shared
            infrastructure without exposing it to the public internet.
          </p>
        </div>

        <div class="network-points" aria-label="AI Network capabilities">
          <article>
            <i class="pi pi-sitemap" aria-hidden="true" />
            <h3>Remote Device Connectivity</h3>
            <p>Connect trusted machines and reach local runtimes from anywhere.</p>
          </article>
          <article>
            <i class="pi pi-shield" aria-hidden="true" />
            <h3>Zero Public Exposure</h3>
            <p>Keep the AI surface private while still making it useful.</p>
          </article>
          <article>
            <i class="pi pi-replay" aria-hidden="true" />
            <h3>Self-hosted AI Network</h3>
            <p>Compose your own personal AI infrastructure across devices.</p>
          </article>
        </div>
      </section>

      <section id="why" class="section why-section" aria-labelledby="why-title">
        <div class="section-heading">
          <p class="eyebrow">Why c-c?</p>
          <h2 id="why-title">A platform shape for local AI.</h2>
        </div>

        <div class="comparison-table" role="table" aria-label="Traditional AI Desktop compared with c-c">
          <div class="comparison-head" role="row">
            <span role="columnheader">Traditional AI Desktop</span>
            <span role="columnheader">c-c</span>
          </div>
          <div
            v-for="row in comparisonRows"
            :key="row[0]"
            class="comparison-row"
            role="row"
          >
            <span role="cell">{{ row[0] }}</span>
            <span role="cell">{{ row[1] }}</span>
          </div>
        </div>
      </section>

      <footer class="copyright-section" aria-label="Copyright">
        <div>
          <p class="copyright-brand">c-c</p>
          <p class="copyright-copy">
            &copy; {{ currentYear }} c-c. All rights reserved.
          </p>
          <p class="copyright-meta">Local AI, Without Limits.</p>
        </div>
        <Button class="primary-button" type="button" @click="scrollTo('top')">
          <i class="pi pi-arrow-right" aria-hidden="true" />
          Back to top
        </Button>
      </footer>
    </main>
  </div>
</template>
