<template>
  <div class="page-shell">
    <div class="page-inner">

      <!-- Cabeçalho da página -->
      <div class="page-header">
        <h1 class="page-header__title">Projetos</h1>
        <p class="page-header__sub">Publique seu negócio e conecte-se a investidores na plataforma.</p>
      </div>

      <div class="page-layout">

        <!-- Formulário lateral -->
        <aside class="page-form-col">
          <div class="cx-card">
            <h2 class="cx-card__title">Anunciar projeto</h2>
            <p class="cx-card__sub">Preencha os dados do seu negócio. Após envio, passará por revisão.</p>

            <form @submit.prevent="enviarProjeto" class="cx-form" novalidate>
              <div class="cx-field">
                <label for="proj-empresa">Nome da empresa</label>
                <input id="proj-empresa" v-model="novo.empresa" type="text" placeholder="Ex: HealthTech Ltda." required />
              </div>

              <div class="cx-field-row">
                <div class="cx-field">
                  <label for="proj-uf">UF</label>
                  <select id="proj-uf" v-model="novo.estado" @change="carregarCidadesPorUF" required>
                    <option value="" disabled selected>UF</option>
                    <option v-for="uf in estadosBR" :key="uf.sigla" :value="uf.sigla">
                      {{ uf.sigla }}
                    </option>
                  </select>
                </div>
                <div class="cx-field cx-field--grow">
                  <label for="proj-cidade">Cidade</label>
                  <select id="proj-cidade" v-model="novo.cidade" :disabled="!novo.estado || carregandoCidades" required>
                    <option value="" disabled selected>
                      {{ carregandoCidades ? 'Carregando cidades...' : (!novo.estado ? 'Selecione o estado primeiro' : 'Selecione a cidade') }}
                    </option>
                    <option v-for="cid in cidades" :key="cid" :value="cid">
                      {{ cid }}
                    </option>
                  </select>
                </div>
              </div>

              <div class="cx-field">
                <label for="proj-nicho">Nicho de atuação</label>
                <select id="proj-nicho" v-model="novo.nicho" required>
                  <option value="" disabled selected>Selecione o nicho</option>
                  <option v-for="nicho in nichosMercado" :key="nicho" :value="nicho">
                    {{ nicho }}
                  </option>
                </select>
              </div>

              <!-- SELETOR DE MÚLTIPLAS IMAGENS (ATÉ 5 IMAGENS) -->
              <div class="cx-field">
                <label for="proj-file">Fotos do Projeto (Até 5 fotos)</label>
                <div class="cx-upload-box">
                  <input 
                    id="proj-file" 
                    type="file" 
                    accept="image/*" 
                    multiple 
                    :disabled="novo.imagens.length >= 5"
                    @change="selecionarImagensDocumento" 
                    class="cx-file-input" 
                  />
                  <p class="cx-upload-help">
                    <span v-if="novo.imagens.length < 5">Clique para escolher ou soltar até 5 fotos (PNG/JPG).</span>
                    <span v-else class="text-emerald">✓ Limite máximo de 5 fotos atingido.</span>
                  </p>
                </div>
                
                <!-- GALERIA DE MINIATURAS COM BADGE DE CAPA -->
                <div v-if="novo.imagens.length > 0" class="cx-multi-img-grid">
                  <div 
                    v-for="(img, idx) in novo.imagens" 
                    :key="idx" 
                    class="cx-thumb-card"
                    :class="{ 'cx-thumb-card--capa': idx === 0 }"
                  >
                    <img :src="img" :alt="'Foto ' + (idx + 1)" class="cx-thumb-img" />
                    <span class="cx-thumb-badge">{{ idx === 0 ? 'Capa' : '#' + (idx + 1) }}</span>
                    
                    <div class="cx-thumb-actions">
                      <button 
                        v-if="idx > 0" 
                        type="button" 
                        @click="definirComoCapa(idx)" 
                        class="cx-thumb-btn cx-thumb-btn--star" 
                        title="Definir como Capa Principal"
                      >
                        ★ Capa
                      </button>
                      <button 
                        type="button" 
                        @click="removerImagemPorIndice(idx)" 
                        class="cx-thumb-btn cx-thumb-btn--del" 
                        title="Remover esta foto"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="cx-field">
                <label for="proj-desc">Descrição do projeto</label>
                <textarea id="proj-desc" v-model="novo.descricao" placeholder="Descreva o que sua empresa faz e qual a oportunidade de investimento..." required rows="4"></textarea>
              </div>

              <div class="cx-field-row cx-field-row--equal">
                <div class="cx-field">
                  <label for="proj-valor">Captação (R$)</label>
                  <input id="proj-valor" v-model="novo.valor" type="number" placeholder="0" min="0" required />
                </div>
                <div class="cx-field">
                  <label for="proj-equity">Equity (%)</label>
                  <input id="proj-equity" v-model="novo.porcentagem" type="number" placeholder="0" min="0" max="100" required />
                </div>
              </div>

              <div class="cx-divider">
                <span>Contato para investidores</span>
              </div>

              <div class="cx-field">
                <label for="proj-email">E-mail de contato</label>
                <input id="proj-email" v-model="novo.email_contato" type="email" placeholder="contato@empresa.com" />
              </div>

              <div class="cx-field">
                <label for="proj-tel">WhatsApp / Telefone</label>
                <input id="proj-tel" v-model="novo.telefone" type="text" placeholder="+55 11 90000-0000" />
              </div>

              <div class="cx-field">
                <label id="proj-visibilidade-label">Visibilidade do projeto</label>
                <div
                  class="cx-visibility-group"
                  role="radiogroup"
                  aria-labelledby="proj-visibilidade-label"
                >
                  <label
                    class="cx-visibility-option"
                    :class="{ 'cx-visibility-option--active': novo.visibilidade === 'todos' }"
                  >
                    <input
                      type="radio"
                      name="visibilidade"
                      value="todos"
                      v-model="novo.visibilidade"
                      class="cx-visibility-radio"
                    />
                    <span class="cx-visibility-content">
                      <span class="cx-visibility-title">Visível para todos</span>
                      <span class="cx-visibility-sub">Exibido abertamente na vitrine pública da plataforma.</span>
                    </span>
                  </label>

                  <label
                    class="cx-visibility-option"
                    :class="{ 'cx-visibility-option--active': novo.visibilidade === 'pagantes' }"
                  >
                    <input
                      type="radio"
                      name="visibilidade"
                      value="pagantes"
                      v-model="novo.visibilidade"
                      class="cx-visibility-radio"
                    />
                    <span class="cx-visibility-content">
                      <span class="cx-visibility-title">Apenas pagantes (Planos Mensal ou Premium)</span>
                      <span class="cx-visibility-sub">Destaque exclusivo para assinantes qualificados.</span>
                    </span>
                  </label>
                </div>
                <p class="cx-field-hint">
                  Projetos exclusivos incentivam a assinatura dos planos Mensal e Premium na plataforma, valorizando o acesso dos investidores.
                </p>
              </div>

              <button type="submit" class="cx-submit">Publicar projeto</button>
            </form>
          </div>
        </aside>

        <!-- Lista de projetos -->
        <section class="page-list-col" aria-labelledby="list-title">
          <div class="page-list-header">
            <h2 id="list-title" class="page-list-title">Projetos publicados</h2>

            <div class="demo-access-bar" role="region" aria-label="Simulação de nível de acesso">
              <span class="demo-access-bar__status">
                Modo demonstração:
                <strong>{{ assinanteDemo ? 'Assinante (Mensal / Premium)' : 'Visitante / Gratuito' }}</strong>
              </span>
              <button
                type="button"
                class="demo-access-bar__btn"
                :class="{ 'demo-access-bar__btn--active': assinanteDemo }"
                @click="$emit('toggle-assinante-demo')"
              >
                {{ assinanteDemo ? 'Simular visitante' : 'Simular assinante' }}
              </button>
            </div>
          </div>

          <!-- BARRA DE FILTROS DE PROJETOS -->
          <div class="filter-bar">
            <div class="filter-group">
              <!-- Filtro UF -->
              <div class="filter-item">
                <label for="filter-uf">Estado</label>
                <select id="filter-uf" v-model="filtroUF" @change="carregarCidadesFiltroUF">
                  <option value="">Todos os Estados</option>
                  <option v-for="uf in estadosBR" :key="uf.sigla" :value="uf.sigla">
                    {{ uf.nome }} ({{ uf.sigla }})
                  </option>
                </select>
              </div>

              <!-- Filtro Cidade -->
              <div class="filter-item">
                <label for="filter-cidade">Cidade</label>
                <select id="filter-cidade" v-model="filtroCidade" :disabled="!filtroUF || carregandoCidadesFiltro">
                  <option value="">Todas as Cidades</option>
                  <option v-for="cid in cidadesFiltro" :key="cid" :value="cid">
                    {{ cid }}
                  </option>
                </select>
              </div>

              <!-- Filtro Nicho -->
              <div class="filter-item">
                <label for="filter-nicho">Nicho</label>
                <select id="filter-nicho" v-model="filtroNicho">
                  <option value="">Todos os Nichos</option>
                  <option v-for="nicho in nichosMercado" :key="nicho" :value="nicho">
                    {{ nicho }}
                  </option>
                </select>
              </div>
            </div>

            <!-- Botão de Limpar Filtros -->
            <button 
              v-if="filtroUF || filtroCidade || filtroNicho" 
              @click="limparFiltros" 
              class="filter-reset-btn"
              title="Limpar filtros"
            >
              ✕ Limpar Filtros
            </button>
          </div>

          <div v-if="projetosFiltrados.length === 0" class="cx-empty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="36" height="36" aria-hidden="true">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            <p v-if="filtroUF || filtroCidade || filtroNicho">Nenhum projeto encontrado para os filtros selecionados.</p>
            <p v-else>Nenhum projeto publicado ainda. Seja o primeiro.</p>
          </div>

          <div class="project-list" v-else>
            <article class="project-item" v-for="p in projetosFiltrados" :key="p.id">
              
              <div v-if="(p.imagens && p.imagens.length > 0) || p.imagem_url" class="project-item__img-container">
                <img 
                  :src="(p.imagens && p.imagens.length > 0) ? (p.imagens[p.fotoAtivaIndex || 0] || p.imagem_url) : p.imagem_url" 
                  :alt="p.empresa" 
                  class="project-item__img" 
                />
                
                <span v-if="p.imagens && p.imagens.length > 1" class="proj-card-img-badge">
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

                <div v-if="p.imagens && p.imagens.length > 1" class="proj-card-thumbs-nav" @click.stop>
                  <button 
                    v-for="(imgSrc, i) in p.imagens" 
                    :key="i"
                    type="button"
                    class="proj-card-thumb-dot"
                    :class="{ 'proj-card-thumb-dot--active': (p.fotoAtivaIndex || 0) === i }"
                    @click.stop="p.fotoAtivaIndex = i"
                    :title="'Ver imagem ' + (i + 1)"
                  >
                  </button>
                </div>
              </div>

              <header class="project-item__head">
                <div class="project-item__badges">
                  <span class="project-item__badge">{{ p.nicho }}</span>
                  <span
                    v-if="ehProjetoExclusivo(p)"
                    class="project-item__exclusive-badge"
                    title="Visível exclusivamente para assinantes dos planos Mensal ou Premium"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    Exclusivo Assinantes
                  </span>
                </div>
                <span class="project-item__loc">{{ p.cidade }}, {{ p.estado }}</span>
              </header>

              <h3 class="project-item__title">{{ p.empresa }}</h3>
              <p class="project-item__desc">{{ p.descricao }}</p>

              <!-- Aviso elegante quando projeto é exclusivo e visualização está em modo não-assinante -->
              <div
                v-if="ehProjetoExclusivo(p) && !assinanteDemo"
                class="project-item__restricted"
                role="note"
              >
                <div class="project-item__restricted-info">
                  <strong>Projeto exclusivo para assinantes</strong>
                  <span>Negociação direta e detalhes completos liberados nos Planos Mensal ou Premium.</span>
                </div>
                <div class="project-item__restricted-actions">
                  <button
                    type="button"
                    class="project-item__restricted-btn"
                    @click="$emit('ir-para-planos')"
                  >
                    Ver planos
                  </button>
                  <button
                    type="button"
                    class="project-item__restricted-btn project-item__restricted-btn--ghost"
                    @click="$emit('toggle-assinante-demo')"
                  >
                    Testar como assinante
                  </button>
                </div>
              </div>

              <footer class="project-item__foot">
                <div class="project-item__financials">
                  <div class="project-item__fin-item">
                    <span>Captação</span>
                    <strong>R$ {{ Number(p.valor).toLocaleString('pt-BR') }}</strong>
                  </div>
                  <div class="project-item__fin-divider" aria-hidden="true"></div>
                  <div class="project-item__fin-item">
                    <span>Equity</span>
                    <strong>{{ p.porcentagem }}%</strong>
                  </div>
                </div>

                <div class="project-item__actions">
                  <!-- BOTÕES DE LIKE E DISLIKE -->
                  <div class="vote-group">
                    <button 
                      type="button"
                      class="vote-btn vote-btn--like"
                      :class="{ 'vote-btn--active-like': p.meu_voto === 'like' }"
                      @click="votar(p, 'like')"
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
                      @click="votar(p, 'dislike')"
                      title="Não achei um bom projeto"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
                        <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"/>
                      </svg>
                      <span>{{ p.dislikes || 0 }}</span>
                    </button>
                  </div>

                  <button
                    v-if="!ehProjetoExclusivo(p) || assinanteDemo"
                    class="cx-btn-action"
                    @click="abrirChat(p)"
                  >💬 Negociar / Chat</button>
                  <button
                    v-else
                    type="button"
                    class="cx-btn-action cx-btn-action--locked"
                    @click="$emit('ir-para-planos')"
                    title="Disponível nos Planos Mensal ou Premium"
                  >
                    Assinar para negociar
                  </button>
                  <button
                    v-if="user?.nivel === 'admin'"
                    class="cx-btn-action cx-btn-action--danger"
                    @click="$emit('excluir', p.id)"
                  >Excluir</button>
                </div>
              </footer>
            </article>
          </div>
        </section>

      </div>
    </div>

    <!-- MODAL DE CHAT INTERNO -->
    <div v-if="chatAtivo" class="chat-modal-overlay" @click.self="fecharChat">
      <div class="chat-modal">
        <header class="chat-header">
          <div>
            <h3>Negociação: {{ projetoSelecionado.empresa }}</h3>
            <span class="chat-sub">Converse diretamente com o responsável pelo projeto</span>
          </div>
          <button class="chat-close" @click="fecharChat">✕</button>
        </header>

        <div class="chat-body" ref="chatBodyRef">
          <div v-if="mensagens.length === 0" class="chat-empty">
            Nenhuma mensagem ainda. Inicie a conversa enviando uma proposta ou dúvida!
          </div>
          <div 
            v-for="m in mensagens" 
            :key="m.id" 
            class="chat-bubble"
            :class="{ 'chat-bubble--mine': ehMensagemMinha(m) }"
          >
            <span class="bubble-autor">{{ ehMensagemMinha(m) ? 'Você' : (m.remetente_nome || m.remetente || 'Usuário') }}</span>
            <p>{{ m.mensagem }}</p>
            <span class="bubble-time">{{ new Date(m.data_envio || m.created_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}</span>
          </div>
        </div>

        <form @submit.prevent="enviarMensagem" class="chat-footer">
          <input 
            type="text" 
            v-model="novaMensagem" 
            placeholder="Digite sua mensagem ou proposta..." 
            required 
          />
          <button type="submit" class="cx-btn-primary">Enviar</button>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue';
import axios from 'axios';
import { API_URL } from '../config';
import { ehProjetoExclusivo, salvarVisibilidadeProjetoLocal } from '../utils/visibilidadeProjeto';

const props = defineProps({
  projetos: { type: Array, default: () => [] },
  user: { type: Object, default: null },
  assinanteDemo: { type: Boolean, default: false }
});
const emit = defineEmits(['salvar', 'excluir', 'toggle-assinante-demo', 'ir-para-planos']);

const novo = ref({
  empresa: '',
  estado: '',
  cidade: '',
  nicho: '',
  imagem_url: '',
  imagens: [],
  descricao: '',
  valor: '',
  porcentagem: '',
  email_contato: '',
  telefone: '',
  visibilidade: 'todos'
});

const estadosBR = [
  { sigla: 'AC', nome: 'Acre' },
  { sigla: 'AL', nome: 'Alagoas' },
  { sigla: 'AP', nome: 'Amapá' },
  { sigla: 'AM', nome: 'Amazonas' },
  { sigla: 'BA', nome: 'Bahia' },
  { sigla: 'CE', nome: 'Ceará' },
  { sigla: 'DF', nome: 'Distrito Federal' },
  { sigla: 'ES', nome: 'Espírito Santo' },
  { sigla: 'GO', nome: 'Goiás' },
  { sigla: 'MA', nome: 'Maranhão' },
  { sigla: 'MT', nome: 'Mato Grosso' },
  { sigla: 'MS', nome: 'Mato Grosso do Sul' },
  { sigla: 'MG', nome: 'Minas Gerais' },
  { sigla: 'PA', nome: 'Pará' },
  { sigla: 'PB', nome: 'Paraíba' },
  { sigla: 'PR', nome: 'Paraná' },
  { sigla: 'PE', nome: 'Pernambuco' },
  { sigla: 'PI', nome: 'Piauí' },
  { sigla: 'RJ', nome: 'Rio de Janeiro' },
  { sigla: 'RN', nome: 'Rio Grande do Norte' },
  { sigla: 'RS', nome: 'Rio Grande do Sul' },
  { sigla: 'RO', nome: 'Rondônia' },
  { sigla: 'RR', nome: 'Roraima' },
  { sigla: 'SC', nome: 'Santa Catarina' },
  { sigla: 'SP', nome: 'São Paulo' },
  { sigla: 'SE', nome: 'Sergipe' },
  { sigla: 'TO', nome: 'Tocantins' }
];

const nichosMercado = [
  'Tecnologia',
  'Saúde',
  'Varejo',
  'Agronegócio',
  'Educação',
  'Indústria',
  'Finanças',
  'Logística',
  'Alimentação',
  'Serviços',
  'Outros'
];

const cidades = ref([]);
const carregandoCidades = ref(false);

const carregarCidadesPorUF = async () => {
  novo.value.cidade = '';
  cidades.value = [];

  if (!novo.value.estado) return;

  carregandoCidades.value = true;
  try {
    const res = await axios.get(
      `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${novo.value.estado}/municipios?orderBy=nome`
    );
    cidades.value = res.data.map(c => c.nome);
  } catch (err) {
    console.error("Erro ao carregar cidades da API do IBGE:", err);
  } finally {
    carregandoCidades.value = false;
  }
};

// Estados e lógica dos Filtros de Projetos
const filtroUF = ref('');
const filtroCidade = ref('');
const filtroNicho = ref('');
const cidadesFiltro = ref([]);
const carregandoCidadesFiltro = ref(false);

const carregarCidadesFiltroUF = async () => {
  filtroCidade.value = '';
  cidadesFiltro.value = [];

  if (!filtroUF.value) return;

  carregandoCidadesFiltro.value = true;
  try {
    const res = await axios.get(
      `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${filtroUF.value}/municipios?orderBy=nome`
    );
    cidadesFiltro.value = res.data.map(c => c.nome);
  } catch (err) {
    console.error("Erro ao carregar cidades do filtro IBGE:", err);
  } finally {
    carregandoCidadesFiltro.value = false;
  }
};

const limparFiltros = () => {
  filtroUF.value = '';
  filtroCidade.value = '';
  filtroNicho.value = '';
  cidadesFiltro.value = [];
};

const projetosFiltrados = computed(() => {
  if (!props.projetos) return [];
  return props.projetos.filter(p => {
    const matchUF = !filtroUF.value || (p.estado && p.estado.toUpperCase() === filtroUF.value.toUpperCase());
    const matchCidade = !filtroCidade.value || (p.cidade && p.cidade.toLowerCase() === filtroCidade.value.toLowerCase());
    const matchNicho = !filtroNicho.value || (p.nicho && p.nicho.toLowerCase() === filtroNicho.value.toLowerCase());

    return matchUF && matchCidade && matchNicho;
  });
});

// Estados do Chat
const chatAtivo = ref(false);
const projetoSelecionado = ref(null);
const mensagens = ref([]);
const novaMensagem = ref('');
const chatBodyRef = ref(null);

// Função de seleção e compressão de múltiplas imagens (até 5 fotos por projeto)
const selecionarImagensDocumento = (event) => {
  const files = Array.from(event.target.files || []);
  if (files.length === 0) return;

  const limiteMax = 5;
  const espacoLivre = limiteMax - novo.value.imagens.length;

  if (espacoLivre <= 0) {
    alert("Limite máximo de 5 imagens por projeto já atingido.");
    event.target.value = '';
    return;
  }

  const selecionados = files.slice(0, espacoLivre);
  if (files.length > espacoLivre) {
    alert(`É permitido anexar no máximo 5 imagens por projeto. Foram adicionadas apenas as primeiras ${espacoLivre} foto(s).`);
  }

  selecionados.forEach(file => {
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        const MAX_SIZE = 800;
        if (width > height) {
          if (width > MAX_SIZE) {
            height *= MAX_SIZE / width;
            width = MAX_SIZE;
          }
        } else {
          if (height > MAX_SIZE) {
            width *= MAX_SIZE / height;
            height = MAX_SIZE;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const imgData = canvas.toDataURL('image/jpeg', 0.7);
        if (novo.value.imagens.length < 5) {
          novo.value.imagens.push(imgData);
          novo.value.imagem_url = novo.value.imagens[0];
        }
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });

  event.target.value = '';
};

const removerImagemPorIndice = (idx) => {
  novo.value.imagens.splice(idx, 1);
  novo.value.imagem_url = novo.value.imagens[0] || '';
};

const definirComoCapa = (idx) => {
  if (idx <= 0 || idx >= novo.value.imagens.length) return;
  const item = novo.value.imagens.splice(idx, 1)[0];
  novo.value.imagens.unshift(item);
  novo.value.imagem_url = novo.value.imagens[0];
};

const proximaImagem = (item) => {
  if (!item || !item.imagens || item.imagens.length <= 1) return;
  item.fotoAtivaIndex = ((item.fotoAtivaIndex || 0) + 1) % item.imagens.length;
};

const imagemAnterior = (item) => {
  if (!item || !item.imagens || item.imagens.length <= 1) return;
  item.fotoAtivaIndex = ((item.fotoAtivaIndex || 0) - 1 + item.imagens.length) % item.imagens.length;
};

const enviarProjeto = () => {
  if (novo.value.imagens.length === 0 && novo.value.imagem_url) {
    novo.value.imagens = [novo.value.imagem_url];
  }
  const projetoFinal = {
    ...novo.value,
    imagem_url: novo.value.imagens[0] || novo.value.imagem_url || '',
    usuario_id: props.user?.id,
    status: 'pendente'
  };
  salvarVisibilidadeProjetoLocal(projetoFinal);
  emit('salvar', projetoFinal);
  novo.value = {
    empresa: '',
    estado: '',
    cidade: '',
    nicho: '',
    imagem_url: '',
    imagens: [],
    descricao: '',
    valor: '',
    porcentagem: '',
    email_contato: '',
    telefone: '',
    visibilidade: 'todos'
  };
  cidades.value = [];
};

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

// Funções de Chat
const ehMensagemMinha = (m) => {
  if (!m) return false;

  const usuarioLogadoId = props.user?.id;
  if (usuarioLogadoId) {
    if (m.remetente_id && Number(m.remetente_id) === Number(usuarioLogadoId)) return true;
    if (m.usuario_id && Number(m.usuario_id) === Number(usuarioLogadoId)) return true;
  }

  const meunome = (props.user?.nome || '').trim().toLowerCase();
  const nomeRemetente = (m.remetente_nome || m.remetente || m.autor_nome || '').trim().toLowerCase();

  if (meunome && nomeRemetente) {
    if (meunome === nomeRemetente) return true;
    if (meunome.split(' ')[0] === nomeRemetente.split(' ')[0]) return true;
  }

  return false;
};

const abrirChat = async (projeto) => {
  const token = localStorage.getItem('token');
  if (!token) {
    alert("Você precisa estar conectado para conversar com o autor do projeto.");
    return;
  }

  projetoSelecionado.value = projeto;
  chatAtivo.value = true;
  await carregarMensagens(projeto.id);
};

const carregarMensagens = async (projetoId) => {
  const token = localStorage.getItem('token');
  try {
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await axios.get(`${API_URL}/mensagens/${projetoId}`, { headers });
    mensagens.value = res.data;
    scrollToBottom();
  } catch (err) {
    console.error("Erro detalhado ao carregar mensagens:", err.response?.data || err.message);
  }
};

const enviarMensagem = async () => {
  if (!novaMensagem.value.trim() || !projetoSelecionado.value) return;

  const token = localStorage.getItem('token');
  if (!token) {
    alert("Sua sessão expirou. Faça login novamente para enviar mensagens.");
    return;
  }

  try {
    const payload = {
      projeto_id: parseInt(projetoSelecionado.value.id, 10),
      destinatario_id: projetoSelecionado.value.usuario_id ? parseInt(projetoSelecionado.value.usuario_id, 10) : 1,
      mensagem: novaMensagem.value.trim()
    };

    await axios.post(
      `${API_URL}/mensagens`,
      payload,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    novaMensagem.value = '';
    await carregarMensagens(projetoSelecionado.value.id);
  } catch (err) {
    const erroAPI = err.response?.data?.error || err.response?.data?.details || err.message;
    console.error("Erro detalhado ao enviar mensagem:", erroAPI, err.response?.data);
    alert(`Erro ao enviar mensagem: ${erroAPI}`);
  }
};

const scrollToBottom = () => {
  nextTick(() => {
    if (chatBodyRef.value) {
      chatBodyRef.value.scrollTop = chatBodyRef.value.scrollHeight;
    }
  });
};

const fecharChat = () => {
  chatAtivo.value = false;
  projetoSelecionado.value = null;
  mensagens.value = [];
};
</script>

<style scoped>
.page-shell { background: var(--cx-bg); min-height: calc(100vh - var(--cx-navbar-h)); }
.page-inner { max-width: var(--cx-container); margin: 0 auto; padding: var(--cx-space-12) var(--cx-space-8); }
.page-header { margin-bottom: var(--cx-space-10); border-bottom: 1px solid var(--cx-border-soft); padding-bottom: var(--cx-space-6); }
.page-header__title { font-size: var(--cx-text-3xl); font-weight: 800; color: var(--cx-text); letter-spacing: -0.03em; margin-bottom: var(--cx-space-2); }
.page-header__sub { font-size: var(--cx-text-base); color: var(--cx-text-muted); }
.page-layout { display: flex; gap: var(--cx-space-20); align-items: flex-start; }
.page-form-col { flex: 0 0 380px; position: sticky; top: calc(var(--cx-navbar-h) + var(--cx-space-6)); }
.page-list-col { flex: 1; min-width: 0; }
.cx-card { background: var(--cx-surface); border: 1px solid var(--cx-border); border-radius: var(--cx-radius-xl); padding: var(--cx-space-8); }
.cx-card__title { font-size: var(--cx-text-xl); font-weight: 700; color: var(--cx-text); margin-bottom: var(--cx-space-2); }
.cx-card__sub { font-size: var(--cx-text-sm); color: var(--cx-text-muted); margin-bottom: var(--cx-space-6); line-height: 1.6; }
.cx-form { display: flex; flex-direction: column; gap: var(--cx-space-4); }
.cx-field { display: flex; flex-direction: column; gap: var(--cx-space-2); }
.cx-field--grow { flex: 1; }
.cx-field > label { font-size: var(--cx-text-xs); font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: var(--cx-text-2); }
.cx-field input, .cx-field textarea, .cx-field select { width: 100%; padding: 10px 12px; border: 1px solid var(--cx-border); border-radius: var(--cx-radius-md); font-size: var(--cx-text-sm); font-family: var(--cx-font-sans); color: var(--cx-text); background: var(--cx-bg); box-sizing: border-box; }
.cx-file-input { padding: 8px !important; font-size: var(--cx-text-xs) !important; cursor: pointer; }
.cx-img-preview { margin-top: 8px; position: relative; border-radius: 6px; overflow: hidden; border: 1px solid var(--cx-border); }
.cx-img-preview img { width: 100%; height: 130px; object-fit: cover; display: block; }
.cx-btn-remove-img { width: 100%; background: #fef2f2; color: #b91c1c; border: none; padding: 6px; font-size: var(--cx-text-xs); font-weight: 600; cursor: pointer; }
.cx-field textarea { resize: vertical; min-height: 96px; }
.cx-field-row { display: grid; grid-template-columns: 80px 1fr; gap: var(--cx-space-3); }
.cx-field-row--equal { grid-template-columns: 1fr 1fr; }
.cx-divider { display: flex; align-items: center; gap: var(--cx-space-3); margin: var(--cx-space-2) 0; }
.cx-divider span { font-size: var(--cx-text-xs); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--cx-text-faint); white-space: nowrap; }
.cx-divider::before, .cx-divider::after { content: ''; flex: 1; height: 1px; background: var(--cx-border-soft); }
.cx-submit { width: 100%; padding: 11px; background: var(--cx-primary); color: #fff; border: none; border-radius: var(--cx-radius-md); font-size: var(--cx-text-sm); font-weight: 600; font-family: var(--cx-font-sans); cursor: pointer; margin-top: var(--cx-space-2); }
.cx-submit:hover { background: var(--cx-primary-dark); }

/* ─── Campo Visibilidade do Projeto ─────────────────────────────────────────── */
.cx-visibility-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cx-visibility-option {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-md);
  background: var(--cx-bg);
  cursor: pointer;
  text-transform: none;
  letter-spacing: normal;
  transition: border-color var(--cx-transition-fast), background var(--cx-transition-fast), box-shadow var(--cx-transition-fast);
}

.cx-visibility-option:hover {
  border-color: rgba(13, 156, 110, 0.45);
}

.cx-visibility-option--active {
  border-color: var(--cx-primary);
  background: var(--cx-primary-light);
  box-shadow: 0 0 0 2px var(--cx-primary-alpha);
}

.cx-visibility-radio {
  width: 16px !important;
  height: 16px !important;
  margin-top: 2px;
  accent-color: var(--cx-primary);
  flex-shrink: 0;
  cursor: pointer;
}

.cx-visibility-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.cx-visibility-title {
  font-size: var(--cx-text-sm);
  font-weight: 600;
  color: var(--cx-text);
  line-height: 1.3;
  text-transform: none;
}

.cx-visibility-sub {
  font-size: var(--cx-text-xs);
  font-weight: 400;
  color: var(--cx-text-muted);
  line-height: 1.4;
  text-transform: none;
}

.cx-field-hint {
  font-size: var(--cx-text-xs);
  color: var(--cx-text-muted);
  line-height: 1.5;
  margin-top: 2px;
}

/* ─── Cabeçalho da Lista & Barra Demo ───────────────────────────────────────── */
.page-list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--cx-space-4);
  flex-wrap: wrap;
  margin-bottom: var(--cx-space-6);
}

.page-list-header .page-list-title {
  margin-bottom: 0;
}

.demo-access-bar {
  display: inline-flex;
  align-items: center;
  gap: var(--cx-space-3);
  background: var(--cx-surface);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-full);
  padding: 5px 6px 5px 14px;
  flex-wrap: wrap;
}

.demo-access-bar__status {
  font-size: var(--cx-text-xs);
  color: var(--cx-text-muted);
}

.demo-access-bar__status strong {
  color: var(--cx-text);
  font-weight: 700;
}

.demo-access-bar__btn {
  background: var(--cx-primary-light);
  color: var(--cx-primary-dark);
  border: 1px solid rgba(13, 156, 110, 0.25);
  padding: 5px 12px;
  border-radius: var(--cx-radius-full);
  font-family: var(--cx-font-sans);
  font-size: var(--cx-text-xs);
  font-weight: 700;
  cursor: pointer;
  transition: background var(--cx-transition-fast), color var(--cx-transition-fast);
}

.demo-access-bar__btn:hover,
.demo-access-bar__btn--active {
  background: var(--cx-primary);
  color: #ffffff;
  border-color: var(--cx-primary);
}

.project-item__badges {
  display: flex;
  align-items: center;
  gap: var(--cx-space-2);
  flex-wrap: wrap;
}

.project-item__exclusive-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: var(--cx-text-xs);
  font-weight: 700;
  color: var(--cx-primary-dark);
  background: var(--cx-primary-light);
  border: 1px solid rgba(13, 156, 110, 0.3);
  padding: 3px 10px;
  border-radius: var(--cx-radius-full);
}

.project-item__restricted {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--cx-space-4);
  flex-wrap: wrap;
  background: var(--cx-bg);
  border: 1px solid rgba(13, 156, 110, 0.25);
  border-left: 3px solid var(--cx-primary);
  border-radius: var(--cx-radius-lg);
  padding: var(--cx-space-3) var(--cx-space-4);
  margin-bottom: var(--cx-space-5);
}

.project-item__restricted-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 200px;
}

.project-item__restricted-info strong {
  font-size: var(--cx-text-xs);
  font-weight: 700;
  color: var(--cx-primary-dark);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.project-item__restricted-info span {
  font-size: var(--cx-text-xs);
  color: var(--cx-text-2);
  line-height: 1.45;
}

.project-item__restricted-actions {
  display: flex;
  align-items: center;
  gap: var(--cx-space-2);
  flex-wrap: wrap;
}

.project-item__restricted-btn {
  padding: 6px 12px;
  border-radius: var(--cx-radius-md);
  font-family: var(--cx-font-sans);
  font-size: var(--cx-text-xs);
  font-weight: 700;
  cursor: pointer;
  background: var(--cx-primary);
  color: #ffffff;
  border: 1px solid var(--cx-primary);
  transition: background var(--cx-transition-fast), color var(--cx-transition-fast);
}

.project-item__restricted-btn:hover {
  background: var(--cx-primary-dark);
  border-color: var(--cx-primary-dark);
}

.project-item__restricted-btn--ghost {
  background: var(--cx-surface);
  color: var(--cx-primary-dark);
  border-color: rgba(13, 156, 110, 0.35);
}

.project-item__restricted-btn--ghost:hover {
  background: var(--cx-primary-light);
}

.cx-btn-action--locked {
  border-color: rgba(13, 156, 110, 0.35);
  color: var(--cx-primary-dark);
  background: var(--cx-primary-light);
}

.cx-btn-action--locked:hover {
  background: var(--cx-primary);
  color: #ffffff;
}

.page-list-title { font-size: var(--cx-text-xl); font-weight: 700; color: var(--cx-text); margin-bottom: var(--cx-space-6); }
.project-list { display: flex; flex-direction: column; gap: var(--cx-space-4); }
.project-item { background: var(--cx-surface); border: 1px solid var(--cx-border); border-radius: var(--cx-radius-xl); padding: var(--cx-space-6); overflow: hidden; }
.project-item__img-container { width: calc(100% + var(--cx-space-12)); margin: calc(-1 * var(--cx-space-6)) calc(-1 * var(--cx-space-6)) var(--cx-space-4) calc(-1 * var(--cx-space-6)); max-height: 220px; overflow: hidden; background: var(--cx-bg-alt); }
.project-item__img { width: 100%; height: 220px; object-fit: cover; display: block; }
.project-item__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--cx-space-4); }
.project-item__badge { font-size: var(--cx-text-xs); font-weight: 700; text-transform: uppercase; color: var(--cx-primary); background: var(--cx-primary-light); padding: 3px 10px; border-radius: var(--cx-radius-full); }
.project-item__loc { font-size: var(--cx-text-xs); color: var(--cx-text-muted); }
.project-item__title { font-size: var(--cx-text-xl); font-weight: 700; color: var(--cx-text); margin-bottom: var(--cx-space-3); }
.project-item__desc { font-size: var(--cx-text-sm); color: var(--cx-text-2); line-height: 1.7; margin-bottom: var(--cx-space-6); }
.project-item__foot { display: flex; align-items: center; justify-content: space-between; gap: var(--cx-space-4); border-top: 1px solid var(--cx-border-soft); padding-top: var(--cx-space-4); flex-wrap: wrap; }
.project-item__financials { display: flex; align-items: center; gap: var(--cx-space-6); }
.project-item__fin-item span { font-size: var(--cx-text-xs); text-transform: uppercase; color: var(--cx-text-muted); font-weight: 600; display: block; }
.project-item__fin-item strong { font-size: var(--cx-text-xl); font-weight: 800; color: var(--cx-text); }
.project-item__fin-divider { width: 1px; height: 28px; background: var(--cx-border-soft); }
.project-item__actions { display: flex; align-items: center; gap: var(--cx-space-3); flex-wrap: wrap; }
.vote-group { display: flex; align-items: center; gap: var(--cx-space-2); }
.vote-btn { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: var(--cx-radius-md); font-size: var(--cx-text-xs); font-weight: 600; font-family: var(--cx-font-sans); border: 1px solid var(--cx-border); background: var(--cx-bg); color: var(--cx-text-2); cursor: pointer; transition: border-color var(--cx-transition-fast), color var(--cx-transition-fast), background var(--cx-transition-fast); }
.vote-btn svg { flex-shrink: 0; }
.vote-btn--like:hover, .vote-btn--active-like { border-color: var(--cx-primary); color: var(--cx-primary-dark); background: var(--cx-primary-light); }
.vote-btn--dislike:hover, .vote-btn--active-dislike { border-color: #fecaca; color: #b91c1c; background: #fef2f2; }
.cx-btn-action { padding: 7px 16px; border-radius: var(--cx-radius-md); font-size: var(--cx-text-sm); font-weight: 600; cursor: pointer; border: 1px solid var(--cx-border); color: var(--cx-text-2); background: transparent; }
.cx-btn-action:hover { border-color: var(--cx-primary); color: var(--cx-primary); background: var(--cx-primary-alpha); }
.cx-btn-action--danger { color: #b91c1c; border-color: #fecaca; }

/* ESTILOS DO MODAL DE CHAT */
.chat-modal-overlay {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(2px);
}

.chat-modal {
  background: #ffffff;
  width: 100%;
  max-width: 500px;
  height: 600px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

.chat-header {
  padding: 16px 20px;
  background: #0f172a;
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat-header h3 { font-size: 1rem; font-weight: 700; margin: 0; }
.chat-sub { font-size: 0.75rem; color: #94a3b8; }
.chat-close { background: none; border: none; color: #fff; font-size: 1.2rem; cursor: pointer; }

.chat-body {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background: #f8fafc;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chat-empty { text-align: center; color: #94a3b8; font-size: 0.85rem; margin-top: 40px; }

.chat-bubble {
  max-width: 80%;
  padding: 10px 14px;
  border-radius: 12px;
  background: #e2e8f0;
  color: #0f172a;
  align-self: flex-start;
  position: relative;
}

.chat-bubble--mine {
  background: var(--cx-primary);
  color: #fff;
  align-self: flex-end;
}

.bubble-autor {
  display: block;
  font-size: 0.7rem;
  font-weight: 700;
  margin-bottom: 2px;
  opacity: 0.8;
}

.chat-bubble p { margin: 0; font-size: 0.9rem; line-height: 1.4; word-break: break-word; }
.bubble-time { display: block; font-size: 0.65rem; text-align: right; margin-top: 4px; opacity: 0.7; }

.chat-footer {
  padding: 16px;
  background: #fff;
  border-top: 1px solid #e2e8f0;
  display: flex;
  gap: 8px;
}

.chat-footer input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.9rem;
}

.cx-btn-primary {
  background: var(--cx-primary);
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}
.cx-btn-primary:hover { background: var(--cx-primary-dark); }

/* ESTILOS DA BARRA DE FILTROS DE PROJETOS */
.filter-bar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--cx-space-4);
  background: var(--cx-surface);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-xl);
  padding: 1.25rem 1.5rem;
  margin-bottom: var(--cx-space-6);
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  align-items: flex-start;
  gap: var(--cx-space-4);
  flex: 1;
  flex-wrap: wrap;
}

.filter-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  flex: 1;
  min-width: 140px;
  position: relative;
}

.filter-item label {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--cx-text-muted);
  letter-spacing: 0.08em;
  margin: 0 0 4px 0;
  padding: 0;
  line-height: 1.2;
  text-align: left;
  align-self: flex-start;
  position: static;
  transform: none;
  background: transparent;
  pointer-events: auto;
}

.filter-item select {
  width: 100%;
  height: 44px;
  padding: 0 12px;
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-md);
  font-size: var(--cx-text-sm);
  font-family: var(--cx-font-sans);
  color: var(--cx-text);
  background: var(--cx-bg);
  box-sizing: border-box;
  margin: 0;
  outline: none;
  transition: border-color var(--cx-transition-fast), box-shadow var(--cx-transition-fast);
}

.filter-item select:focus {
  border-color: var(--cx-primary);
  box-shadow: 0 0 0 3px var(--cx-primary-alpha);
}

.filter-reset-btn {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecaca;
  padding: 0 16px;
  border-radius: var(--cx-radius-md);
  font-size: var(--cx-text-xs);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: all var(--cx-transition-fast);
  margin-top: 24px;
}

.filter-reset-btn:hover {
  background: #fee2e2;
}

/* ─── RESPONSIVIDADE MOBILE ─────────────────────────────────────────────────── */
@media (max-width: 1024px) {
  .page-layout {
    flex-direction: column;
    gap: var(--cx-space-8);
  }

  .page-form-col {
    flex: 1 1 100%;
    width: 100%;
    position: static;
  }
}

@media (max-width: 640px) {
  .page-inner {
    padding: var(--cx-space-6) var(--cx-space-4);
  }

  .filter-bar {
    flex-direction: column;
    align-items: stretch;
    padding: 1rem;
    gap: 1rem;
  }

  .filter-group {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    gap: 1rem;
  }

  .filter-item {
    width: 100%;
    min-width: 100%;
  }

  .filter-reset-btn {
    width: 100%;
    height: 44px;
    text-align: center;
    margin-top: 4px;
  }

  .project-item {
    padding: var(--cx-space-4);
  }

  .project-item__foot {
    flex-direction: column;
    align-items: stretch;
    gap: var(--cx-space-4);
  }

  .project-item__financials {
    justify-content: space-between;
    width: 100%;
  }

  .project-item__actions {
    width: 100%;
  }

  .cx-btn-action {
    width: 100%;
    text-align: center;
    padding: 12px;
  }

  .chat-modal {
    width: 95%;
    max-width: 100%;
    height: 90vh;
    border-radius: 12px;
  }
}

.cx-upload-box {
  background: rgba(255, 255, 255, 0.02);
  border: 1px dashed rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  padding: 12px;
  text-align: center;
  transition: all 0.2s ease;
}

.cx-upload-box:hover {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.03);
}

.cx-upload-help {
  font-size: 0.78rem;
  color: var(--cx-text-muted, #94a3b8);
  margin-top: 6px;
}

.cx-multi-img-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 10px;
  margin-top: 12px;
}

.cx-thumb-card {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #0f172a;
  aspect-ratio: 1;
}

.cx-thumb-card--capa {
  border-color: #10b981;
  box-shadow: 0 0 8px rgba(16, 185, 129, 0.4);
}

.cx-thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.cx-thumb-badge {
  position: absolute;
  top: 4px;
  left: 4px;
  background: rgba(15, 23, 42, 0.85);
  color: #ffffff;
  font-size: 0.65rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  backdrop-filter: blur(4px);
}

.cx-thumb-card--capa .cx-thumb-badge {
  background: #10b981;
  color: #0f172a;
}

.cx-thumb-actions {
  position: absolute;
  bottom: 4px;
  right: 4px;
  display: flex;
  gap: 4px;
}

.cx-thumb-btn {
  background: rgba(15, 23, 42, 0.85);
  border: none;
  color: #ffffff;
  font-size: 0.65rem;
  padding: 3px 6px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.cx-thumb-btn--del:hover {
  background: #ef4444;
  color: #ffffff;
}

.cx-thumb-btn--star:hover {
  background: #f59e0b;
  color: #0f172a;
}

.text-emerald {
  color: #10b981 !important;
}

/* ─── CARD MULTI-IMAGE CAROUSEL & BADGE STYLES (PROJETOS PAGE) ───────── */
.project-item__img-container {
  position: relative;
}

.proj-card-img-badge {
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

.proj-card-thumbs-nav {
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

.proj-card-thumb-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  border: none;
  padding: 0;
  cursor: pointer;
  transition: all 0.2s ease;
}

.proj-card-thumb-dot:hover {
  background: rgba(255, 255, 255, 0.8);
}

.proj-card-thumb-dot--active {
  background: #10b981;
  transform: scale(1.25);
  box-shadow: 0 0 6px rgba(16, 185, 129, 0.8);
}

/* Setas flutuantes de navegação nos cards da lista de projetos */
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