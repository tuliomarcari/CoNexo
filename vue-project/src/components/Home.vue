<template>
  <div class="home" ref="homeEl">

    <!-- ─── HERO ──────────────────────────────────────────────────────────── -->
    <section class="hero" aria-label="Seção principal">

      <!-- Fundo decorativo com parallax leve via JS (somente desktop, reduzido motion respeitado) -->
      <div class="hero__bg" aria-hidden="true">
        <div class="hero__orb hero__orb--1"></div>
        <div class="hero__orb hero__orb--2"></div>
        <div class="hero__grid"></div>
      </div>

      <div class="hero__inner cx-container">
        <div class="hero__content">
          <div class="hero__eyebrow">
            <span class="hero__pill">Plataforma de investimento colaborativo</span>
        </div>

        <h1 class="hero__title">
          Onde capital encontra<br>
          <span class="hero__title-accent">projetos reais.</span>
        </h1>

        <p class="hero__sub">
          CoNexo conecta empreendedores, ideias e investidores em um ambiente
          digital organizado, seguro e orientado a resultados.
        </p>

        <div class="hero__actions">
          <button class="hero__cta-primary" @click="$emit('navegar', 'publicar')">
            Ver projetos
          </button>
          <button class="hero__cta-secondary" @click="$emit('navegar', 'ideias')">
            Propor uma ideia
          </button>
        </div>

        <div class="hero__stats" aria-label="Números da plataforma">
          <div class="hero__stat">
            <strong>{{ projetos.length || '—' }}</strong>
            <span>Projetos ativos</span>
          </div>
          <div class="hero__stat-divider" aria-hidden="true"></div>
          <div class="hero__stat">
            <strong>100%</strong>
            <span>Curado manualmente</span>
          </div>
          <div class="hero__stat-divider" aria-hidden="true"></div>
          <div class="hero__stat">
            <strong>Gratuito</strong>
            <span>Para publicar ideias</span>
          </div>
        </div>
        </div>

        <div class="hero__image-wrapper">
          <img src="@/assets/Mascote.png" alt="Mascote CoNexo" class="hero__mascot" />
        </div>
      </div>
    </section>

    <!-- ─── COMO FUNCIONA ─────────────────────────────────────────────────── -->
    <section class="how cx-section" aria-labelledby="how-title">
      <div class="cx-container">
        <div class="cx-section-header">
          <span class="cx-label">Processo</span>
          <h2 id="how-title" class="cx-section-title">Como funciona</h2>
          <p class="cx-section-sub">
            Três etapas simples para conectar boas ideias a quem pode fazê-las crescer.
          </p>
        </div>

        <div class="how__steps">
          <div class="how__step" v-for="(s, i) in steps" :key="i">
            <div class="how__step-number" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</div>
            <div class="how__step-body">
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── FUNCIONALIDADES PRINCIPAIS ───────────────────────────────────── -->
    <section id="funcionalidades" class="features cx-section" aria-labelledby="features-title">
      <div class="cx-container">
        <div class="cx-section-header">
          <span class="cx-label">Ecossistema</span>
          <h2 id="features-title" class="cx-section-title">Funcionalidades Principais da Plataforma</h2>
          <p class="cx-section-sub">
            Uma estrutura completa para organizar perfis, validar oportunidades e conduzir conexões com segurança.
          </p>
        </div>

        <div class="features__grid">
          <article class="feature-card" v-for="pillar in platformPillars" :key="pillar.id">
            <div class="feature-card__icon" aria-hidden="true">
              <!-- Cadastro e Perfis -->
              <svg v-if="pillar.icon === 'users'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <!-- Publicação de Projetos -->
              <svg v-else-if="pillar.icon === 'layers'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="15" x2="15" y2="15" />
              </svg>
              <!-- Busca Inteligente -->
              <svg v-else-if="pillar.icon === 'search'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="11" y1="8" x2="11" y2="14" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
              <!-- Comunicação -->
              <svg v-else-if="pillar.icon === 'message'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <line x1="8" y1="9" x2="16" y2="9" />
                <line x1="8" y1="13" x2="13" y2="13" />
              </svg>
              <!-- Administração e Segurança -->
              <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>
            </div>
            <div class="feature-card__body">
              <h3>{{ pillar.title }}</h3>
              <p>{{ pillar.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ─── MODELO DE NEGÓCIO E PLANOS (B2B2C) ────────────────────────────── -->
    <section id="planos" class="plans cx-section" aria-labelledby="plans-title">
      <div class="cx-container">
        <div class="cx-section-header">
          <span class="cx-label">Sustentabilidade Financeira &amp; Modelo B2B2C</span>
          <h2 id="plans-title" class="cx-section-title">Modelo de Negócio e Planos</h2>
          <p class="cx-section-sub">
            Estrutura desenhada para atrair comunidade de forma gratuita e gerar receita recorrente com empresas, empreendedores e investidores qualificados.
          </p>
        </div>

        <div class="plans__grid">
          <article
            class="plan-card"
            :class="{ 'plan-card--featured': plan.featured }"
            v-for="plan in businessPlans"
            :key="plan.id"
          >
            <div class="plan-card__top">
              <div class="plan-card__badges">
                <span class="plan-card__segment">{{ plan.segment }}</span>
                <span v-if="plan.highlightBadge" class="plan-card__highlight-tag">{{ plan.highlightBadge }}</span>
              </div>
              <h3 class="plan-card__title">{{ plan.title }}</h3>
              <div class="plan-card__tier">
                <strong>{{ plan.modelLabel }}</strong>
                <span>{{ plan.modelSub }}</span>
              </div>
              <p class="plan-card__desc">{{ plan.description }}</p>
            </div>

            <ul class="plan-card__features">
              <li v-for="(feat, idx) in plan.features" :key="idx">
                <svg class="plan-card__check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{{ feat }}</span>
              </li>
            </ul>

            <div class="plan-card__foot">
              <button
                type="button"
                class="plan-card__cta"
                :class="{ 'plan-card__cta--primary': plan.featured }"
                @click="acionarPlano(plan)"
              >
                {{ user && plan.authCtaLabel ? plan.authCtaLabel : plan.ctaLabel }}
              </button>
            </div>
          </article>
        </div>

        <!-- Tabela Comparativa Estruturada B2B2C -->
        <div class="plans-compare">
          <div class="plans-compare__header">
            <h3>Comparativo Estratégico de Monetização (B2B2C)</h3>
            <p>Como cada perfil contribui para o crescimento orgânico e a sustentabilidade financeira da CoNexo.</p>
          </div>
          <div class="plans-compare__table-wrap">
            <table class="plans-compare__table">
              <thead>
                <tr>
                  <th scope="col">Dimensão</th>
                  <th scope="col">Usuários Comuns</th>
                  <th scope="col">Empresas e Empreendedores</th>
                  <th scope="col">Investidores</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in comparisonRows" :key="row.dimension">
                  <th scope="row" class="plans-compare__dim">{{ row.dimension }}</th>
                  <td data-label="Usuários Comuns">{{ row.community }}</td>
                  <td data-label="Empresas e Empreendedores">{{ row.entrepreneurs }}</td>
                  <td data-label="Investidores">{{ row.investors }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── PROJETOS EM DESTAQUE ──────────────────────────────────────────── -->
    <section class="projects cx-section cx-section--alt" aria-labelledby="projects-title">
      <div class="cx-container">
        <div class="cx-section-header">
          <span class="cx-label">Oportunidades</span>
          <h2 id="projects-title" class="cx-section-title">Projetos em destaque</h2>
        </div>

        <div v-if="projetos.length === 0" class="cx-empty" role="status">
          <div class="cx-empty__icon" aria-hidden="true">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M9 17H7A5 5 0 0 1 7 7h2"/>
              <path d="M15 7h2a5 5 0 0 1 0 10h-2"/>
              <line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
          </div>
          <p>Nenhum projeto publicado ainda. Os aprovados aparecerão aqui.</p>
        </div>

        <div class="projects__grid" v-else>
          <article class="project-card" v-for="p in projetosEmDestaque" :key="p.id">
            <!-- Imagem do Projeto / Galeria com Fallback -->
            <div class="project-card__img-container" :class="{ 'project-card__img-container--placeholder': !((p.imagens && p.imagens.length > 0) || p.imagem_url || p.foto_url || p.imagem) }">
              <template v-if="(p.imagens && p.imagens.length > 0) || p.imagem_url || p.foto_url || p.imagem">
                <img 
                  :src="(p.imagens && p.imagens.length > 0) ? (p.imagens[p.fotoAtivaIndex || 0] || p.imagem_url) : (p.imagem_url || p.foto_url || p.imagem)" 
                  :alt="p.empresa" 
                  class="project-card__img" 
                />
                
                <span v-if="p.imagens && p.imagens.length > 1" class="home-card-img-badge">
                  📷 {{ (p.fotoAtivaIndex || 0) + 1 }}/{{ p.imagens.length }}
                </span>

                <!-- Setas de navegação (Anterior / Próxima) -->
                <template v-if="p.imagens && p.imagens.length > 1">
                  <button 
                    type="button" 
                    class="card-arrow card-arrow--left" 
                    @click.stop="imagemAnterior(p)"
                    title="Imagem anterior"
                    aria-label="Imagem anterior"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                  </button>
                  <button 
                    type="button" 
                    class="card-arrow card-arrow--right" 
                    @click.stop="proximaImagem(p)"
                    title="Próxima imagem"
                    aria-label="Próxima imagem"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </button>
                </template>

                <div v-if="p.imagens && p.imagens.length > 1" class="home-card-thumbs-nav" @click.stop>
                  <button 
                    v-for="(imgSrc, i) in p.imagens" 
                    :key="i"
                    type="button"
                    class="home-card-thumb-dot"
                    :class="{ 'home-card-thumb-dot--active': (p.fotoAtivaIndex || 0) === i }"
                    @click.stop="p.fotoAtivaIndex = i"
                    :title="'Ver imagem ' + (i + 1)"
                  >
                  </button>
                </div>
              </template>
              <template v-else>
                <div class="project-card__placeholder-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M12 2.5L21 7.5V16.5L12 21.5L3 16.5V7.5L12 2.5Z" stroke="currentColor" stroke-linejoin="round"/>
                  </svg>
                </div>
                <span class="project-card__placeholder-text">{{ p.empresa }}</span>
              </template>
            </div>

            <header class="project-card__head">
              <div class="project-card__badges">
                <span class="project-card__badge">{{ p.nicho || 'Geral' }}</span>
                <span
                  v-if="ehProjetoExclusivo(p)"
                  class="project-card__exclusive-badge"
                  title="Disponível exclusivamente para assinantes dos planos Mensal ou Premium"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Exclusivo Assinantes
                </span>
              </div>
              <span class="project-card__location">{{ p.cidade }}, {{ p.estado }}</span>
            </header>
            <h3 class="project-card__title">{{ p.empresa }}</h3>
            <p class="project-card__desc">{{ p.descricao }}</p>
            <p v-if="ehProjetoExclusivo(p) && !assinanteDemo" class="project-card__exclusive-note">
              Acesso completo nos Planos Mensal ou Premium.
            </p>
            <footer class="project-card__foot">
              <div class="project-card__meta">
                <div class="project-card__meta-item">
                  <span class="project-card__meta-label">Captação</span>
                  <strong class="project-card__meta-value">R$ {{ Number(p.valor).toLocaleString('pt-BR') }}</strong>
                </div>
                <div class="project-card__meta-item">
                  <span class="project-card__meta-label">Equity</span>
                  <strong class="project-card__meta-value">{{ p.porcentagem }}%</strong>
                </div>
              </div>

              <div class="project-card__actions">
                <!-- BOTÕES DE LIKE E DISLIKE -->
                <div class="vote-group">
                  <button 
                    type="button"
                    class="vote-btn vote-btn--like"
                    :class="{ 'vote-btn--active-like': p.meu_voto === 'like' }"
                    @click.stop="votar(p, 'like')"
                    title="Achei um bom projeto"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
                    </svg>
                    <span>{{ p.likes || 0 }}</span>
                  </button>

                  <button 
                    type="button"
                    class="vote-btn vote-btn--dislike"
                    :class="{ 'vote-btn--active-dislike': p.meu_voto === 'dislike' }"
                    @click.stop="votar(p, 'dislike')"
                    title="Não achei um bom projeto"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
                      <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"/>
                    </svg>
                    <span>{{ p.dislikes || 0 }}</span>
                  </button>
                </div>

                <button class="project-card__cta" @click="$emit('navegar', 'publicar')">
                  Ver detalhes
                </button>
              </div>
            </footer>
          </article>
        </div>

        <div v-if="projetos.length > 3" class="projects__footer">
          <button class="cx-btn cx-btn--outline" @click="$emit('navegar', 'publicar')">
            Ver todos os {{ projetos.length }} projetos →
          </button>
        </div>
      </div>
    </section>

    <!-- ─── FOOTER SIMPLES ────────────────────────────────────────────────── -->
    <footer class="cx-footer">
      <div class="cx-container cx-footer__inner">
        <span class="cx-footer__brand">
          <strong>Co</strong>Nexo
        </span>
        <p class="cx-footer__copy">© {{ new Date().getFullYear() }} CoNexo. Todos os direitos reservados.</p>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import axios from 'axios';
import { API_URL } from '../config';
import { ehProjetoExclusivo } from '../utils/visibilidadeProjeto';

const props = defineProps({
  projetos: { type: Array, default: () => [] },
  user: { type: Object, default: null },
  assinanteDemo: { type: Boolean, default: false }
});

const emit = defineEmits(['navegar', 'assinar-plano']);

const acionarPlano = (plan) => {
  if (props.user && plan.checkoutKey) {
    emit('assinar-plano', plan.checkoutKey);
    return;
  }
  emit('navegar', plan.route);
};

const proximaImagem = (item) => {
  if (!item || !item.imagens || item.imagens.length <= 1) return;
  item.fotoAtivaIndex = ((item.fotoAtivaIndex || 0) + 1) % item.imagens.length;
};

const imagemAnterior = (item) => {
  if (!item || !item.imagens || item.imagens.length <= 1) return;
  item.fotoAtivaIndex = ((item.fotoAtivaIndex || 0) - 1 + item.imagens.length) % item.imagens.length;
};

const projetosEmDestaque = computed(() => {
  if (!props.projetos || !Array.isArray(props.projetos)) return [];
  return [...props.projetos]
    .sort((a, b) => {
      const likesA = Number(a.likes) || 0;
      const likesB = Number(b.likes) || 0;

      // 1. Ordenar por número de curtidas (likes) de forma decrescente
      if (likesB !== likesA) {
        return likesB - likesA;
      }

      // 2. Critério secundário de desempate: saldo líquido de curtidas (likes - dislikes)
      const saldoA = likesA - (Number(a.dislikes) || 0);
      const saldoB = likesB - (Number(b.dislikes) || 0);
      if (saldoB !== saldoA) {
        return saldoB - saldoA;
      }

      // 3. Terceiro critério de desempate: data de criação mais recente ou ID mais alto
      const dataA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const dataB = b.created_at ? new Date(b.created_at).getTime() : 0;
      if (dataB !== dataA) {
        return dataB - dataA;
      }

      return (Number(b.id) || 0) - (Number(a.id) || 0);
    })
    .slice(0, 3);
});

const votar = async (item, tipo) => {
  const token = localStorage.getItem('token');
  if (!token) {
    alert("Você precisa estar conectado para votar nos projetos.");
    return;
  }

  try {
    const res = await axios.put(
      `${API_URL}/projetos/${item.id}/votar`,
      { tipo },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    item.likes = res.data.likes;
    item.dislikes = res.data.dislikes;
    item.meu_voto = res.data.meu_voto;
  } catch (err) {
    console.error("Erro ao votar no projeto:", err);
    if (err.response?.status === 401) {
      alert("Sua sessão expirou. Faça login novamente para votar.");
    } else {
      const mensagemErro = err.response?.data?.error || err.response?.data?.message || "Erro ao registrar seu voto. Verifique sua conexão e tente novamente.";
      alert(mensagemErro);
    }
  }
};

const steps = [
  {
    title: 'Proponha ou publique',
    text: 'Empreendedores publicam seus projetos com metas, equity e contato. Qualquer pessoa pode propor ideias para validação.'
  },
  {
    title: 'Curadoria e aprovação',
    text: 'Nossa equipe revisa cada submissão antes de torná-la pública, garantindo qualidade e credibilidade ao ambiente.'
  },
  {
    title: 'Conecte e negocie',
    text: 'Investidores acessam projetos aprovados e iniciam conversas diretas com os empreendedores por WhatsApp ou e-mail.'
  }
];

const platformPillars = [
  {
    id: 'cadastro',
    icon: 'users',
    title: 'Cadastro e Perfis',
    description: 'Estrutura dedicada para diferenciar investidores, empreendedores e empresas, personalizando jornadas e permissões na plataforma.'
  },
  {
    id: 'publicacao',
    icon: 'layers',
    title: 'Publicação de Projetos',
    description: 'Fluxo objetivo para empreendedores apresentarem suas ideias, metas de captação, participação societária e diferenciais de negócio.'
  },
  {
    id: 'busca',
    icon: 'search',
    title: 'Busca Inteligente',
    description: 'Descoberta ágil de projetos por segmento de mercado, localização geográfica e critérios alinhados ao interesse de cada participante.'
  },
  {
    id: 'comunicacao',
    icon: 'message',
    title: 'Comunicação',
    description: 'Ambiente seguro e centralizado para investidores e empreendedores conversarem, tirarem dúvidas e avançarem em negociações.'
  },
  {
    id: 'seguranca',
    icon: 'shield',
    title: 'Administração e Segurança',
    description: 'Análise criteriosa de projetos antes da publicação, moderação contínua e proteção rigorosa dos dados dos usuários.'
  }
];

const businessPlans = [
  {
    id: 'comunidade',
    segment: 'B2C · Comunidade',
    title: 'Usuários Comuns',
    modelLabel: 'Plano Gratuito',
    modelSub: 'Comunidade e validação',
    description: 'Acesso gratuito às funcionalidades de interação, visualização e votação de ideias e projetos para construir comunidade e engajamento inicial.',
    features: [
      'Acesso aberto às ideias e projetos aprovados',
      'Votação e interação para validação social',
      'Proposição de ideias para feedback da rede',
      'Base orgânica que impulsiona o efeito de rede'
    ],
    ctaLabel: 'Explorar comunidade',
    route: 'ideias',
    featured: false
  },
  {
    id: 'empreendedores',
    segment: 'B2B · Captação',
    highlightBadge: 'Receita Recorrente',
    title: 'Empresas e Empreendedores',
    modelLabel: 'Assinatura Mensal',
    modelSub: 'Visibilidade e captação',
    description: 'Assinatura mensal para divulgar projetos, destacar oportunidades de captação e alcançar investidores qualificados com posicionamento estratégico.',
    features: [
      'Divulgação estruturada de projetos e metas',
      'Destaque para oportunidades de captação',
      'Exposição direta a investidores qualificados',
      'Acompanhamento de validação e interesse'
    ],
    ctaLabel: 'Publicar projeto',
    authCtaLabel: 'Assinar Plano Mensal',
    checkoutKey: 'mensal',
    route: 'publicar',
    featured: true
  },
  {
    id: 'investidores',
    segment: 'B2C · Capital',
    title: 'Investidores',
    modelLabel: 'Plano Premium',
    modelSub: 'Inteligência e acesso exclusivo',
    description: 'Plano premium para acessar relatórios completos, filtros avançados, contato direto ilimitado e oportunidades exclusivas de investimento.',
    features: [
      'Relatórios completos de projetos e métricas',
      'Filtros avançados por segmento e localização',
      'Contato direto ilimitado com empreendedores',
      'Acesso prioritário a oportunidades exclusivas'
    ],
    ctaLabel: 'Ver oportunidades',
    authCtaLabel: 'Assinar Plano Premium',
    checkoutKey: 'premium',
    route: 'publicar',
    featured: false
  }
];

const comparisonRows = [
  {
    dimension: 'Modelo de Acesso',
    community: 'Gratuito / Comunidade',
    entrepreneurs: 'Assinatura Mensal',
    investors: 'Plano Premium'
  },
  {
    dimension: 'Função no Ecossistema',
    community: 'Engajamento, votação e validação social',
    entrepreneurs: 'Divulgação de projetos e captação',
    investors: 'Análise estratégica e aporte de capital'
  },
  {
    dimension: 'Visibilidade e Descoberta',
    community: 'Visualização padrão de projetos públicos',
    entrepreneurs: 'Destaque de oportunidades de captação',
    investors: 'Filtros avançados e oportunidades exclusivas'
  },
  {
    dimension: 'Relatórios e Contato',
    community: 'Interação e comentários comunitários',
    entrepreneurs: 'Alcance a investidores qualificados',
    investors: 'Relatórios completos e contato direto ilimitado'
  },
  {
    dimension: 'Impacto na Sustentabilidade',
    community: 'Aquisição orgânica e tração da base',
    entrepreneurs: 'Receita mensal recorrente (MRR)',
    investors: 'Monetização de alto valor agregado'
  }
];

// ─── Parallax sutil no hero — somente desktop, respeita prefers-reduced-motion ─
const homeEl = ref(null);
let ticking = false;
let rafId = null;

const handleScroll = () => {
  if (ticking) return;
  ticking = true;
  rafId = requestAnimationFrame(() => {
    const scrollY = window.scrollY;
    const orb1 = homeEl.value?.querySelector('.hero__orb--1');
    const orb2 = homeEl.value?.querySelector('.hero__orb--2');
    const mascotWrapper = homeEl.value?.querySelector('.hero__image-wrapper');
    
    if (orb1) orb1.style.transform = `translateY(${scrollY * 0.12}px)`;
    if (orb2) orb2.style.transform = `translateY(${scrollY * 0.07}px)`;
    // Aplicamos o parallax no wrapper, para não brigar com o transform da animação CSS do mascote
    if (mascotWrapper) mascotWrapper.style.transform = `translateY(${scrollY * 0.08}px)`;
    
    ticking = false;
  });
};

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 768;
  if (!prefersReduced && !isMobile) {
    window.addEventListener('scroll', handleScroll, { passive: true });
  }
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  if (rafId) cancelAnimationFrame(rafId);
});
</script>

<style scoped>
/* ─── Utilitários de layout ─────────────────────────────────────────────────── */
.cx-container {
  width: 100%;
  max-width: var(--cx-container);
  margin: 0 auto;
  padding: 0 var(--cx-space-8);
}

.cx-section {
  padding: var(--cx-space-24) 0;
}

.cx-section--alt {
  background: var(--cx-bg-alt);
}

.cx-section-header {
  text-align: center;
  margin-bottom: var(--cx-space-16);
}

.cx-label {
  display: inline-block;
  font-size: var(--cx-text-xs);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cx-primary);
  margin-bottom: var(--cx-space-3);
}

.cx-section-title {
  font-size: var(--cx-text-3xl);
  font-weight: 800;
  color: var(--cx-text);
  letter-spacing: -0.02em;
  margin-bottom: var(--cx-space-4);
  line-height: 1.2;
}

.cx-section-sub {
  font-size: var(--cx-text-lg);
  color: var(--cx-text-muted);
  max-width: 540px;
  margin: 0 auto;
  line-height: 1.7;
}

/* ─── Hero ──────────────────────────────────────────────────────────────────── */
.hero {
  position: relative;
  background: var(--cx-dark);
  min-height: 92vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.hero__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  will-change: transform;
}

.hero__orb--1 {
  width: 480px;
  height: 480px;
  background: radial-gradient(circle, rgba(13, 156, 110, 0.18) 0%, transparent 70%);
  top: -120px;
  right: 5%;
}

.hero__orb--2 {
  width: 360px;
  height: 360px;
  background: radial-gradient(circle, rgba(13, 156, 110, 0.10) 0%, transparent 70%);
  bottom: -60px;
  left: 8%;
}

.hero__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
}

.hero__inner {
  position: relative;
  z-index: 1;
  padding-top: var(--cx-space-16);
  padding-bottom: var(--cx-space-16);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--cx-space-10);
}

.hero__content {
  flex: 1;
  max-width: 640px;
}

.hero__image-wrapper {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero__mascot {
  max-width: 100%;
  height: auto;
  max-height: 500px;
  animation: float 6s ease-in-out infinite;
  filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.3));
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0px); }
}

.hero__eyebrow {
  margin-bottom: var(--cx-space-6);
}

.hero__pill {
  display: inline-flex;
  align-items: center;
  gap: var(--cx-space-2);
  font-size: var(--cx-text-xs);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--cx-primary);
  background: var(--cx-primary-alpha);
  border: 1px solid rgba(13, 156, 110, 0.25);
  padding: 5px 14px;
  border-radius: var(--cx-radius-full);
}

.hero__title {
  font-size: var(--cx-text-5xl);
  font-weight: 800;
  color: #ffffff;
  line-height: 1.08;
  letter-spacing: -0.04em;
  margin-bottom: var(--cx-space-6);
  max-width: 720px;
}

.hero__title-accent {
  color: var(--cx-primary);
}

.hero__sub {
  font-size: var(--cx-text-lg);
  color: rgba(240, 244, 248, 0.65);
  max-width: 560px;
  line-height: 1.75;
  margin-bottom: var(--cx-space-10);
}

.hero__actions {
  display: flex;
  gap: var(--cx-space-4);
  flex-wrap: wrap;
  margin-bottom: var(--cx-space-16);
}

.hero__cta-primary {
  background: var(--cx-primary);
  color: #fff;
  border: none;
  padding: 14px 30px;
  border-radius: var(--cx-radius-lg);
  font-size: var(--cx-text-base);
  font-weight: 600;
  font-family: var(--cx-font-sans);
  cursor: pointer;
  letter-spacing: 0.01em;
  transition: background var(--cx-transition-base), box-shadow var(--cx-transition-base);
}

.hero__cta-primary:hover {
  background: var(--cx-primary-dark);
  box-shadow: var(--cx-shadow-primary);
}

.hero__cta-secondary {
  background: transparent;
  color: rgba(255,255,255,0.75);
  border: 1px solid rgba(255,255,255,0.18);
  padding: 14px 30px;
  border-radius: var(--cx-radius-lg);
  font-size: var(--cx-text-base);
  font-weight: 500;
  font-family: var(--cx-font-sans);
  cursor: pointer;
  transition: border-color var(--cx-transition-base), color var(--cx-transition-base);
}

.hero__cta-secondary:hover {
  border-color: rgba(255,255,255,0.4);
  color: #ffffff;
}

/* Hero Stats */
.hero__stats {
  display: flex;
  align-items: center;
  gap: var(--cx-space-8);
  padding-top: var(--cx-space-8);
  border-top: 1px solid rgba(255,255,255,0.07);
}

.hero__stat strong {
  display: block;
  font-size: var(--cx-text-2xl);
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.02em;
  line-height: 1;
}

.hero__stat span {
  display: block;
  font-size: var(--cx-text-xs);
  color: rgba(255,255,255,0.4);
  text-transform: uppercase;
  letter-spacing: 0.07em;
  margin-top: 4px;
}

.hero__stat-divider {
  width: 1px;
  height: 36px;
  background: rgba(255,255,255,0.08);
  flex-shrink: 0;
}

/* ─── Como Funciona ─────────────────────────────────────────────────────────── */
.how {
  background: var(--cx-surface);
}

.how__steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--cx-space-8);
}

.how__step {
  padding: var(--cx-space-8);
  border: 1px solid var(--cx-border-soft);
  border-radius: var(--cx-radius-xl);
  background: var(--cx-bg);
  position: relative;
  transition: border-color var(--cx-transition-base), box-shadow var(--cx-transition-base);
}

.how__step:hover {
  border-color: var(--cx-border);
  box-shadow: var(--cx-shadow-md);
}

.how__step-number {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--cx-primary);
  opacity: 0.15;
  line-height: 1;
  margin-bottom: var(--cx-space-6);
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}

.how__step-body h3 {
  font-size: var(--cx-text-lg);
  font-weight: 700;
  color: var(--cx-text);
  margin-bottom: var(--cx-space-3);
  letter-spacing: -0.01em;
}

.how__step-body p {
  font-size: var(--cx-text-sm);
  color: var(--cx-text-muted);
  line-height: 1.75;
}

/* ─── Funcionalidades Principais ────────────────────────────────────────────── */
.features {
  background: var(--cx-bg);
  border-top: 1px solid var(--cx-border-soft);
  border-bottom: 1px solid var(--cx-border-soft);
  scroll-margin-top: var(--cx-navbar-h);
}

.features__grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: var(--cx-space-6);
}

.feature-card {
  grid-column: span 2;
  background: var(--cx-surface);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-xl);
  padding: var(--cx-space-8);
  display: flex;
  flex-direction: column;
  gap: var(--cx-space-5);
  transition: border-color var(--cx-transition-base), box-shadow var(--cx-transition-base), transform var(--cx-transition-base);
}

.feature-card:nth-child(4) {
  grid-column: 2 / span 2;
}

.feature-card:nth-child(5) {
  grid-column: 4 / span 2;
}

.feature-card:hover {
  border-color: rgba(13, 156, 110, 0.35);
  box-shadow: var(--cx-shadow-md);
  transform: translateY(-2px);
}

.feature-card__icon {
  width: 48px;
  height: 48px;
  border-radius: var(--cx-radius-lg);
  background: var(--cx-primary-light);
  border: 1px solid rgba(13, 156, 110, 0.18);
  color: var(--cx-primary-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.feature-card__body h3 {
  font-size: var(--cx-text-lg);
  font-weight: 700;
  color: var(--cx-text);
  margin-bottom: var(--cx-space-2);
  letter-spacing: -0.01em;
}

.feature-card__body p {
  font-size: var(--cx-text-sm);
  color: var(--cx-text-2);
  line-height: 1.7;
}

/* ─── Modelo de Negócio e Planos (B2B2C) ────────────────────────────────────── */
.plans {
  background: var(--cx-surface);
  scroll-margin-top: var(--cx-navbar-h);
}

.plans__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--cx-space-6);
  align-items: stretch;
}

.plan-card {
  background: var(--cx-bg);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-xl);
  padding: var(--cx-space-8);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: border-color var(--cx-transition-base), box-shadow var(--cx-transition-base);
}

.plan-card:hover {
  border-color: rgba(13, 156, 110, 0.3);
  box-shadow: var(--cx-shadow-md);
}

.plan-card--featured {
  background: var(--cx-surface);
  border: 2px solid var(--cx-primary);
  box-shadow: var(--cx-shadow-lg);
}

.plan-card--featured:hover {
  border-color: var(--cx-primary-dark);
  box-shadow: var(--cx-shadow-primary);
}

.plan-card__badges {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--cx-space-2);
  flex-wrap: wrap;
  margin-bottom: var(--cx-space-4);
}

.plan-card__segment {
  font-size: var(--cx-text-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--cx-text-muted);
}

.plan-card__highlight-tag {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--cx-primary-dark);
  background: var(--cx-primary-light);
  border: 1px solid rgba(13, 156, 110, 0.25);
  padding: 3px 10px;
  border-radius: var(--cx-radius-full);
}

.plan-card__title {
  font-size: var(--cx-text-xl);
  font-weight: 800;
  color: var(--cx-text);
  letter-spacing: -0.02em;
  margin-bottom: var(--cx-space-3);
  line-height: 1.25;
}

.plan-card__tier {
  padding-bottom: var(--cx-space-4);
  margin-bottom: var(--cx-space-4);
  border-bottom: 1px solid var(--cx-border-soft);
}

.plan-card__tier strong {
  display: block;
  font-size: var(--cx-text-2xl);
  font-weight: 800;
  color: var(--cx-primary-dark);
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.plan-card__tier span {
  display: block;
  font-size: var(--cx-text-xs);
  color: var(--cx-text-muted);
  margin-top: 4px;
  font-weight: 500;
}

.plan-card__desc {
  font-size: var(--cx-text-sm);
  color: var(--cx-text-2);
  line-height: 1.65;
  margin-bottom: var(--cx-space-6);
}

.plan-card__features {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--cx-space-3);
  margin-bottom: var(--cx-space-8);
  flex: 1;
}

.plan-card__features li {
  display: flex;
  align-items: flex-start;
  gap: var(--cx-space-3);
  font-size: var(--cx-text-sm);
  color: var(--cx-text-2);
  line-height: 1.5;
}

.plan-card__check {
  color: var(--cx-primary);
  flex-shrink: 0;
  margin-top: 2px;
}

.plan-card__foot {
  padding-top: var(--cx-space-4);
  border-top: 1px solid var(--cx-border-soft);
}

.plan-card__cta {
  width: 100%;
  padding: 11px 18px;
  border-radius: var(--cx-radius-md);
  font-family: var(--cx-font-sans);
  font-size: var(--cx-text-sm);
  font-weight: 600;
  cursor: pointer;
  background: var(--cx-surface);
  color: var(--cx-text);
  border: 1px solid var(--cx-border);
  transition: background var(--cx-transition-fast), border-color var(--cx-transition-fast), color var(--cx-transition-fast), box-shadow var(--cx-transition-fast);
}

.plan-card__cta:hover {
  border-color: var(--cx-primary);
  color: var(--cx-primary-dark);
  background: var(--cx-primary-light);
}

.plan-card__cta--primary {
  background: var(--cx-primary);
  color: #ffffff;
  border-color: var(--cx-primary);
}

.plan-card__cta--primary:hover {
  background: var(--cx-primary-dark);
  border-color: var(--cx-primary-dark);
  color: #ffffff;
  box-shadow: var(--cx-shadow-primary);
}

/* Tabela Comparativa B2B2C */
.plans-compare {
  margin-top: var(--cx-space-12);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-xl);
  background: var(--cx-surface);
  overflow: hidden;
}

.plans-compare__header {
  padding: var(--cx-space-6) var(--cx-space-8);
  background: var(--cx-bg);
  border-bottom: 1px solid var(--cx-border);
}

.plans-compare__header h3 {
  font-size: var(--cx-text-lg);
  font-weight: 700;
  color: var(--cx-text);
  margin-bottom: 4px;
}

.plans-compare__header p {
  font-size: var(--cx-text-sm);
  color: var(--cx-text-muted);
}

.plans-compare__table-wrap {
  width: 100%;
}

.plans-compare__table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.plans-compare__table thead th {
  padding: var(--cx-space-4) var(--cx-space-6);
  font-size: var(--cx-text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--cx-text-muted);
  background: var(--cx-surface);
  border-bottom: 1px solid var(--cx-border);
}

.plans-compare__table tbody tr {
  border-bottom: 1px solid var(--cx-border-soft);
}

.plans-compare__table tbody tr:last-child {
  border-bottom: none;
}

.plans-compare__dim {
  padding: var(--cx-space-4) var(--cx-space-6);
  font-size: var(--cx-text-sm);
  font-weight: 600;
  color: var(--cx-text);
  width: 22%;
}

.plans-compare__table tbody td {
  padding: var(--cx-space-4) var(--cx-space-6);
  font-size: var(--cx-text-sm);
  color: var(--cx-text-2);
  line-height: 1.55;
  vertical-align: top;
}

/* ─── Projetos ──────────────────────────────────────────────────────────────── */
.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: var(--cx-space-6);
}

.projects__footer {
  margin-top: var(--cx-space-8);
  display: flex;
  justify-content: center;
}

.projects__footer .cx-btn {
  padding: 0.85rem 2rem;
  font-size: var(--cx-text-base);
  font-weight: 600;
  border-radius: var(--cx-radius-full);
}

.project-card {
  background: var(--cx-surface);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-xl);
  padding: var(--cx-space-6);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: box-shadow var(--cx-transition-base), border-color var(--cx-transition-base);
}

.project-card:hover {
  box-shadow: var(--cx-shadow-lg);
  border-color: rgba(13,156,110,0.2);
}

.project-card__img-container {
  width: calc(100% + 2 * var(--cx-space-6));
  margin: calc(-1 * var(--cx-space-6)) calc(-1 * var(--cx-space-6)) var(--cx-space-4) calc(-1 * var(--cx-space-6));
  height: 180px;
  overflow: hidden;
  position: relative;
  background: var(--cx-bg-alt);
}

.project-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.project-card:hover .project-card__img {
  transform: scale(1.05);
}

.project-card__img-container--placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.12), rgba(15, 23, 42, 0.9));
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.project-card__placeholder-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
}

.project-card__placeholder-text {
  font-size: 0.82rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.7);
  letter-spacing: 0.02em;
}

.project-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--cx-space-2);
  flex-wrap: wrap;
  margin-bottom: var(--cx-space-4);
}

.project-card__badges {
  display: flex;
  align-items: center;
  gap: var(--cx-space-2);
  flex-wrap: wrap;
}

.project-card__badge {
  font-size: var(--cx-text-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--cx-primary);
  background: var(--cx-primary-light);
  padding: 3px 10px;
  border-radius: var(--cx-radius-full);
}

.project-card__exclusive-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--cx-primary-dark);
  background: var(--cx-primary-light);
  border: 1px solid rgba(13, 156, 110, 0.3);
  padding: 3px 9px;
  border-radius: var(--cx-radius-full);
}

.project-card__exclusive-note {
  font-size: var(--cx-text-xs);
  font-weight: 600;
  color: var(--cx-primary-dark);
  background: var(--cx-primary-light);
  border: 1px solid rgba(13, 156, 110, 0.2);
  border-radius: var(--cx-radius-md);
  padding: 6px 10px;
  margin-bottom: var(--cx-space-4);
}

.project-card__location {
  font-size: var(--cx-text-xs);
  color: var(--cx-text-muted);
}

.project-card__title {
  font-size: var(--cx-text-xl);
  font-weight: 700;
  color: var(--cx-text);
  letter-spacing: -0.01em;
  margin-bottom: var(--cx-space-3);
}

.project-card__desc {
  font-size: var(--cx-text-sm);
  color: var(--cx-text-2);
  line-height: 1.7;
  flex: 1;
  margin-bottom: var(--cx-space-6);
}

.project-card__foot {
  border-top: 1px solid var(--cx-border-soft);
  padding-top: var(--cx-space-5);
}

.project-card__meta {
  display: flex;
  gap: var(--cx-space-8);
  margin-bottom: var(--cx-space-5);
}

.project-card__meta-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.project-card__meta-label {
  font-size: var(--cx-text-xs);
  color: var(--cx-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-weight: 600;
}

.project-card__meta-value {
  font-size: var(--cx-text-lg);
  font-weight: 800;
  color: var(--cx-text);
  letter-spacing: -0.02em;
}

.project-card__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--cx-space-3);
  flex-wrap: wrap;
}

.project-card__cta {
  flex: 1;
  min-width: 120px;
  padding: 8px 12px;
  background: transparent;
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-md);
  color: var(--cx-text-2);
  font-size: var(--cx-text-sm);
  font-weight: 600;
  font-family: var(--cx-font-sans);
  cursor: pointer;
  transition: border-color var(--cx-transition-fast), color var(--cx-transition-fast), background var(--cx-transition-fast);
}

.project-card__cta:hover {
  border-color: var(--cx-primary);
  color: var(--cx-primary);
  background: var(--cx-primary-alpha);
}

/* BOTÕES DE VOTAÇÃO */
.vote-group {
  display: flex;
  align-items: center;
  gap: var(--cx-space-2);
}

.vote-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: var(--cx-radius-md);
  font-size: var(--cx-text-xs);
  font-weight: 600;
  font-family: var(--cx-font-sans);
  border: 1px solid var(--cx-border);
  background: var(--cx-bg);
  color: var(--cx-text-2);
  cursor: pointer;
  transition: border-color var(--cx-transition-fast), color var(--cx-transition-fast), background var(--cx-transition-fast);
}

.vote-btn svg {
  flex-shrink: 0;
}

.vote-btn--like:hover, .vote-btn--active-like {
  border-color: var(--cx-primary);
  color: var(--cx-primary-dark);
  background: var(--cx-primary-light);
}

.vote-btn--dislike:hover, .vote-btn--active-dislike {
  border-color: #fecaca;
  color: #b91c1c;
  background: #fef2f2;
}

/* ─── Empty state ───────────────────────────────────────────────────────────── */
.cx-empty {
  text-align: center;
  padding: var(--cx-space-20) var(--cx-space-8);
  color: var(--cx-text-muted);
  border: 1px dashed var(--cx-border);
  border-radius: var(--cx-radius-xl);
  background: var(--cx-surface);
}

.cx-empty__icon {
  margin: 0 auto var(--cx-space-4);
  width: 48px;
  height: 48px;
  color: var(--cx-text-faint);
}

.cx-empty p {
  font-size: var(--cx-text-sm);
  line-height: 1.7;
}

/* ─── Footer ────────────────────────────────────────────────────────────────── */
.cx-footer {
  background: var(--cx-dark);
  border-top: 1px solid var(--cx-dark-border);
  padding: var(--cx-space-8) 0;
}

.cx-footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--cx-space-4);
}

.cx-footer__brand {
  font-size: var(--cx-text-lg);
  color: rgba(255,255,255,0.5);
  letter-spacing: -0.01em;
}

.cx-footer__brand strong {
  color: var(--cx-primary);
  font-weight: 800;
}

.cx-footer__copy {
  font-size: var(--cx-text-xs);
  color: rgba(255,255,255,0.3);
}

/* ─── Responsivo ────────────────────────────────────────────────────────────── */
@media (max-width: 900px) {
  .hero {
    min-height: auto;
    padding-top: calc(var(--cx-navbar-h) + 20px);
    padding-bottom: var(--cx-space-12);
  }
  .hero__inner {
    flex-direction: column;
    text-align: center;
    padding-top: 1.5rem;
    padding-bottom: 2rem;
    gap: var(--cx-space-6);
  }
  .hero__eyebrow {
    display: flex;
    justify-content: center;
    margin-top: 0.5rem;
    margin-bottom: 1.2rem;
  }
  .hero__pill {
    font-size: 0.72rem;
    padding: 6px 14px;
    text-align: center;
    line-height: 1.35;
    white-space: normal;
    word-break: break-word;
  }
  .hero__image-wrapper {
    margin-top: var(--cx-space-6);
    order: 0;
  }
  .hero__mascot {
    max-height: 320px;
  }
  .hero__title {
    font-size: 2.2rem;
    line-height: 1.15;
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 1rem;
  }
  .hero__sub {
    font-size: 1rem;
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 1.5rem;
  }
  .hero__actions {
    justify-content: center;
    margin-bottom: 2rem;
  }
  .hero__stats {
    justify-content: center;
  }
  .how__steps { grid-template-columns: 1fr; }
  .features__grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .feature-card,
  .feature-card:nth-child(4),
  .feature-card:nth-child(5) {
    grid-column: span 1;
  }
  .feature-card:nth-child(5) {
    grid-column: 1 / -1;
  }
  .plans__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .plans-compare__header {
    padding: var(--cx-space-6);
  }
  .plans-compare__table thead {
    display: none;
  }
  .plans-compare__table,
  .plans-compare__table tbody,
  .plans-compare__table tr,
  .plans-compare__table th,
  .plans-compare__table td {
    display: block;
    width: 100%;
  }
  .plans-compare__table tbody tr {
    padding: var(--cx-space-4) var(--cx-space-6);
    border-bottom: 1px solid var(--cx-border);
  }
  .plans-compare__dim {
    padding: 0 0 var(--cx-space-3) 0;
    font-size: var(--cx-text-base);
    color: var(--cx-primary-dark);
  }
  .plans-compare__table tbody td {
    padding: var(--cx-space-2) 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .plans-compare__table tbody td::before {
    content: attr(data-label);
    font-size: var(--cx-text-xs);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--cx-text-muted);
  }
}

@media (max-width: 640px) {
  .cx-container { padding: 0 var(--cx-space-4); }
  .hero {
    padding-top: calc(var(--cx-navbar-h) + 24px);
  }
  .hero__inner {
    padding-top: 1rem;
  }
  .hero__eyebrow {
    margin-top: 0.25rem;
    margin-bottom: 1rem;
  }
  .hero__pill {
    font-size: 0.68rem;
    letter-spacing: 0.05em;
    padding: 5px 12px;
  }
  .hero__title {
    font-size: 1.85rem;
    line-height: 1.18;
  }
  .hero__sub {
    font-size: 0.95rem;
    line-height: 1.6;
  }
  .hero__actions {
    flex-direction: column;
    width: 100%;
    gap: 10px;
  }
  .hero__cta-primary,
  .hero__cta-secondary {
    width: 100%;
    text-align: center;
    padding: 12px 20px;
  }
  .hero__stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    text-align: center;
    padding-top: 1.25rem;
    width: 100%;
  }
  .hero__stat strong {
    font-size: 1.2rem;
  }
  .hero__stat span {
    font-size: 0.68rem;
  }
  .hero__stat-divider {
    display: none;
  }
  .cx-footer__inner { flex-direction: column; text-align: center; }
  .how__step { padding: var(--cx-space-6); }
  .features__grid {
    grid-template-columns: 1fr;
  }
  .feature-card,
  .feature-card:nth-child(4),
  .feature-card:nth-child(5) {
    grid-column: span 1;
  }
  .feature-card,
  .plan-card {
    padding: var(--cx-space-6);
  }
  .plans-compare__header {
    padding: var(--cx-space-4);
  }
  .plans-compare__table tbody tr {
    padding: var(--cx-space-4);
  }
}

.home-card-img-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(15, 23, 42, 0.85);
  color: #ffffff;
  font-size: 0.68rem;
  font-weight: 700;
  padding: 3px 7px;
  border-radius: 6px;
  backdrop-filter: blur(4px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  z-index: 2;
}

.home-card-thumbs-nav {
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
  background: rgba(15, 23, 42, 0.6);
  padding: 4px 8px;
  border-radius: 9999px;
  backdrop-filter: blur(4px);
  z-index: 2;
}

.home-card-thumb-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  border: none;
  padding: 0;
  cursor: pointer;
  transition: all 0.2s ease;
}

.home-card-thumb-dot:hover {
  background: rgba(255, 255, 255, 0.8);
}

.home-card-thumb-dot--active {
  background: #10b981;
  transform: scale(1.25);
  box-shadow: 0 0 6px rgba(16, 185, 129, 0.8);
}

/* Setas flutuantes de navegação nos cards */
.card-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(15, 23, 42, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 3;
  opacity: 0.85;
  transition: all 0.2s ease;
  backdrop-filter: blur(4px);
}

.card-arrow:hover {
  opacity: 1;
  background: #10b981;
  color: #0f172a;
  border-color: #10b981;
  transform: translateY(-50%) scale(1.1);
  box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
}

.card-arrow--left {
  left: 8px;
}

.card-arrow--right {
  right: 8px;
}
</style>