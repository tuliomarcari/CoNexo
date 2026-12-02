<template>
  <section class="checkout-page" aria-labelledby="checkout-title">
    <div class="checkout-container">

      <!-- Barra superior de retorno -->
      <div class="checkout-topbar">
        <button type="button" class="checkout-back" @click="$emit('voltar-planos')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>Voltar para planos</span>
        </button>

        <span class="checkout-demo-pill">Ambiente de Demonstração</span>
      </div>

      <!-- Estado de Confirmação após simular pagamento -->
      <div v-if="pagamentoConfirmado" class="checkout-success" role="status" aria-live="polite">
        <div class="checkout-success__icon" aria-hidden="true">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>

        <span class="checkout-success__tag">Simulação Concluída</span>
        <h1 class="checkout-success__title">Assinatura ativada com sucesso!</h1>
        <p class="checkout-success__desc">
          O acesso demonstrativo ao <strong>{{ planoAtual.nome }}</strong> foi confirmado para
          <strong>{{ user?.nome || 'sua conta' }}</strong>. Nenhuma cobrança real foi realizada.
        </p>

        <div class="checkout-success__summary">
          <div class="checkout-success__row">
            <span>Plano selecionado</span>
            <strong>{{ planoAtual.nome }}</strong>
          </div>
          <div class="checkout-success__row">
            <span>Valor ilustrativo</span>
            <strong>{{ planoAtual.preco }}/mês</strong>
          </div>
          <div class="checkout-success__row">
            <span>Método utilizado</span>
            <strong>Pix (Simulação)</strong>
          </div>
        </div>

        <div class="checkout-success__actions">
          <button type="button" class="checkout-btn-primary" @click="$emit('voltar-home')">
            Voltar para a página inicial
          </button>
          <button
            type="button"
            class="checkout-btn-secondary"
            @click="$emit('navegar', planoAtual.acaoPosCompraRota)"
          >
            {{ planoAtual.acaoPosCompraTexto }}
          </button>
        </div>
      </div>

      <!-- Fluxo de Checkout Direto -->
      <div v-else class="checkout-layout">

        <!-- Coluna Esquerda: Resumo do Plano -->
        <aside class="checkout-summary" aria-label="Resumo do plano selecionado">
          <span class="checkout-summary__eyebrow">{{ planoAtual.segmento }}</span>
          <h1 id="checkout-title" class="checkout-summary__title">{{ planoAtual.nome }}</h1>
          <p class="checkout-summary__target">
            Público-alvo: <strong>{{ planoAtual.publicoAlvo }}</strong>
          </p>

          <div class="checkout-summary__price-box">
            <div class="checkout-summary__price">
              <span class="checkout-summary__currency">R$</span>
              <strong class="checkout-summary__amount">{{ planoAtual.precoNumero }}</strong>
              <span class="checkout-summary__period">/mês</span>
            </div>
            <span class="checkout-summary__note">Valor simbólico ilustrativo (sem cobrança real)</span>
          </div>

          <div class="checkout-summary__divider"></div>

          <div class="checkout-summary__section">
            <h2>Benefícios principais incluídos</h2>
            <ul class="checkout-summary__benefits">
              <li v-for="(beneficio, idx) in planoAtual.beneficios" :key="idx">
                <svg class="checkout-summary__check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{{ beneficio }}</span>
              </li>
            </ul>
          </div>

          <div v-if="user" class="checkout-subscriber">
            <span class="checkout-subscriber__label">Conta autenticada</span>
            <strong class="checkout-subscriber__name">{{ user.nome }}</strong>
            <span v-if="user.email" class="checkout-subscriber__email">{{ user.email }}</span>
          </div>
        </aside>

        <!-- Coluna Direita: Pagamento via Pix -->
        <div class="checkout-payment">
          <div class="checkout-payment__head">
            <h2>Pagamento Direto</h2>
            <p>Finalize a ativação do plano escolhido utilizando o Pix abaixo.</p>
          </div>

          <!-- Método Ativo: Pix -->
          <div class="payment-method payment-method--active">
            <div class="payment-method__header">
              <div class="payment-method__title-group">
                <span class="payment-method__radio" aria-hidden="true">
                  <span class="payment-method__radio-dot"></span>
                </span>
                <div>
                  <h3>Pix</h3>
                  <p>Liberação imediata · Único método habilitado nesta demonstração</p>
                </div>
              </div>
              <span class="payment-method__badge payment-method__badge--active">Ativo</span>
            </div>

            <div class="pix-box">
              <!-- QR Code Ilustrativo em SVG -->
              <div class="pix-qr-wrapper" aria-label="QR Code Pix ilustrativo">
                <svg class="pix-qr-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR Code ilustrativo para pagamento Pix">
                  <rect width="120" height="120" rx="8" fill="#ffffff" />
                  <!-- Cantos padrão QR -->
                  <rect x="10" y="10" width="28" height="28" rx="3" stroke="#1a2332" stroke-width="4" />
                  <rect x="18" y="18" width="12" height="12" rx="1.5" fill="#0d9c6e" />

                  <rect x="82" y="10" width="28" height="28" rx="3" stroke="#1a2332" stroke-width="4" />
                  <rect x="90" y="18" width="12" height="12" rx="1.5" fill="#0d9c6e" />

                  <rect x="10" y="82" width="28" height="28" rx="3" stroke="#1a2332" stroke-width="4" />
                  <rect x="18" y="90" width="12" height="12" rx="1.5" fill="#0d9c6e" />

                  <!-- Módulos centrais ilustrativos -->
                  <rect x="46" y="12" width="6" height="6" fill="#1a2332" />
                  <rect x="58" y="12" width="6" height="6" fill="#1a2332" />
                  <rect x="70" y="18" width="6" height="6" fill="#1a2332" />
                  <rect x="46" y="24" width="12" height="6" fill="#1a2332" />
                  <rect x="64" y="30" width="12" height="6" fill="#1a2332" />

                  <rect x="12" y="46" width="6" height="12" fill="#1a2332" />
                  <rect x="24" y="46" width="12" height="6" fill="#1a2332" />
                  <rect x="18" y="58" width="6" height="12" fill="#1a2332" />
                  <rect x="30" y="64" width="6" height="12" fill="#1a2332" />

                  <!-- Centro com destaque verde CoNexo -->
                  <rect x="46" y="46" width="28" height="28" rx="4" fill="#e6f7f2" stroke="#0d9c6e" stroke-width="2" />
                  <path d="M60 52L67 56V64L60 68L53 64V56L60 52Z" fill="#0d9c6e" />

                  <rect x="82" y="46" width="12" height="6" fill="#1a2332" />
                  <rect x="100" y="46" width="8" height="6" fill="#1a2332" />
                  <rect x="82" y="58" width="6" height="12" fill="#1a2332" />
                  <rect x="94" y="58" width="14" height="6" fill="#1a2332" />
                  <rect x="88" y="70" width="12" height="6" fill="#1a2332" />

                  <rect x="46" y="82" width="12" height="6" fill="#1a2332" />
                  <rect x="64" y="82" width="6" height="12" fill="#1a2332" />
                  <rect x="46" y="94" width="6" height="14" fill="#1a2332" />
                  <rect x="58" y="102" width="12" height="6" fill="#1a2332" />
                  <rect x="76" y="90" width="12" height="6" fill="#1a2332" />
                  <rect x="94" y="84" width="14" height="6" fill="#1a2332" />
                  <rect x="82" y="102" width="12" height="6" fill="#1a2332" />
                  <rect x="100" y="96" width="8" height="12" fill="#1a2332" />
                </svg>
                <span class="pix-qr-caption">QR Code ilustrativo</span>
              </div>

              <!-- Copia e Cola -->
              <div class="pix-copy-area">
                <label for="pix-code-input" class="pix-copy-label">Código Pix Copia e Cola</label>
                <div class="pix-code-box">
                  <input
                    id="pix-code-input"
                    type="text"
                    readonly
                    :value="planoAtual.pixCopiaCola"
                    class="pix-code-input"
                    @focus="$event.target.select()"
                  />
                </div>

                <div class="pix-copy-actions">
                  <button
                    type="button"
                    class="pix-copy-btn"
                    :class="{ 'pix-copy-btn--copied': codigoCopiado }"
                    @click="copiarCodigoPix"
                  >
                    <svg v-if="codigoCopiado" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <span>{{ codigoCopiado ? 'Código copiado!' : 'Copiar código Pix' }}</span>
                  </button>
                </div>

                <p class="pix-copy-hint">
                  Este código é apenas ilustrativo para validação do fluxo de pagamento no CoNexo.
                </p>
              </div>
            </div>
          </div>

          <!-- Métodos Desabilitados -->
          <div class="payment-methods-disabled" aria-label="Outros métodos de pagamento indisponíveis">
            <div class="payment-method payment-method--disabled" aria-disabled="true">
              <div class="payment-method__header">
                <div class="payment-method__title-group">
                  <span class="payment-method__radio payment-method__radio--disabled" aria-hidden="true"></span>
                  <div>
                    <h3>Cartão de Crédito</h3>
                    <p>Cobrança recorrente automática no cartão</p>
                  </div>
                </div>
                <span class="payment-method__badge payment-method__badge--soon">Indisponível no momento</span>
              </div>
            </div>

            <div class="payment-method payment-method--disabled" aria-disabled="true">
              <div class="payment-method__header">
                <div class="payment-method__title-group">
                  <span class="payment-method__radio payment-method__radio--disabled" aria-hidden="true"></span>
                  <div>
                    <h3>Boleto Bancário</h3>
                    <p>Compensação em até 2 dias úteis</p>
                  </div>
                </div>
                <span class="payment-method__badge payment-method__badge--soon">Em breve</span>
              </div>
            </div>
          </div>

          <!-- Ação de Confirmação -->
          <div class="checkout-submit-area">
            <button
              type="button"
              class="checkout-btn-primary checkout-btn-primary--full"
              @click="confirmarPagamento"
            >
              Confirmar Pagamento (Simulação)
            </button>
            <p class="checkout-submit-disclaimer">
              Ambiente demonstrativo: nenhuma transação financeira real será processada ou registrada no banco de dados.
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue';

const props = defineProps({
  planoId: {
    type: String,
    default: 'mensal'
  },
  user: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['voltar-planos', 'voltar-home', 'navegar', 'assinatura-ativada']);

const PLANOS_CHECKOUT = {
  mensal: {
    id: 'mensal',
    segmento: 'B2B · Captação',
    nome: 'Plano Mensal — Empresas e Empreendedores',
    publicoAlvo: 'Empresas e Empreendedores em fase de captação',
    preco: 'R$ 49,90',
    precoNumero: '49,90',
    beneficios: [
      'Divulgação estruturada de projetos e metas de captação',
      'Destaque estratégico para oportunidades na vitrine',
      'Alcance direto a investidores qualificados',
      'Acompanhamento de validação e interesse da comunidade'
    ],
    pixCopiaCola: '00020126580014BR.GOV.BCB.PIX0136conexo-demo-plano-mensal-04990520400005303986540549.905802BR5913CONEXO DEMO6009SAO PAULO62070503***6304A1B2',
    acaoPosCompraRota: 'publicar',
    acaoPosCompraTexto: 'Ir para Projetos'
  },
  premium: {
    id: 'premium',
    segmento: 'B2C · Capital',
    nome: 'Plano Premium — Investidores',
    publicoAlvo: 'Investidores em busca de inteligência e deal flow exclusivo',
    preco: 'R$ 99,90',
    precoNumero: '99,90',
    beneficios: [
      'Acesso a relatórios completos de projetos e métricas',
      'Filtros avançados por segmento, ticket e localização',
      'Contato direto ilimitado com empreendedores',
      'Acesso prioritário a oportunidades exclusivas'
    ],
    pixCopiaCola: '00020126580014BR.GOV.BCB.PIX0136conexo-demo-plano-premium-09990520400005303986540599.905802BR5913CONEXO DEMO6009SAO PAULO62070503***6304C3D4',
    acaoPosCompraRota: 'publicar',
    acaoPosCompraTexto: 'Explorar oportunidades'
  }
};

const planoAtual = computed(() => {
  return PLANOS_CHECKOUT[props.planoId] || PLANOS_CHECKOUT.mensal;
});

const codigoCopiado = ref(false);
const pagamentoConfirmado = ref(false);
let copyTimer = null;

watch(
  () => props.planoId,
  () => {
    codigoCopiado.value = false;
    pagamentoConfirmado.value = false;
  }
);

const copiarCodigoPix = async () => {
  const codigo = planoAtual.value.pixCopiaCola;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(codigo);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = codigo;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    codigoCopiado.value = true;
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      codigoCopiado.value = false;
    }, 3000);
  } catch (err) {
    console.error('Erro ao copiar código Pix:', err);
  }
};

const confirmarPagamento = () => {
  pagamentoConfirmado.value = true;
  emit('assinatura-ativada', planoAtual.value.id);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

onUnmounted(() => {
  if (copyTimer) clearTimeout(copyTimer);
});
</script>

<style scoped>
.checkout-page {
  min-height: calc(100vh - var(--cx-navbar-h));
  background: var(--cx-bg);
  padding: var(--cx-space-12) 0 var(--cx-space-20);
}

.checkout-container {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 var(--cx-space-8);
}

/* Barra superior */
.checkout-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--cx-space-4);
  flex-wrap: wrap;
  margin-bottom: var(--cx-space-8);
}

.checkout-back {
  display: inline-flex;
  align-items: center;
  gap: var(--cx-space-2);
  background: var(--cx-surface);
  border: 1px solid var(--cx-border);
  color: var(--cx-text-2);
  padding: 8px 14px;
  border-radius: var(--cx-radius-md);
  font-family: var(--cx-font-sans);
  font-size: var(--cx-text-sm);
  font-weight: 600;
  cursor: pointer;
  transition: border-color var(--cx-transition-fast), color var(--cx-transition-fast), background var(--cx-transition-fast);
}

.checkout-back:hover {
  border-color: var(--cx-primary);
  color: var(--cx-primary-dark);
  background: var(--cx-primary-light);
}

.checkout-demo-pill {
  font-size: var(--cx-text-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--cx-primary-dark);
  background: var(--cx-primary-light);
  border: 1px solid rgba(13, 156, 110, 0.25);
  padding: 5px 12px;
  border-radius: var(--cx-radius-full);
}

/* Grid principal */
.checkout-layout {
  display: grid;
  grid-template-columns: 0.92fr 1.08fr;
  gap: var(--cx-space-8);
  align-items: start;
}

/* Resumo do Plano */
.checkout-summary {
  background: var(--cx-surface);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-xl);
  padding: var(--cx-space-8);
  box-shadow: var(--cx-shadow-sm);
}

.checkout-summary__eyebrow {
  display: inline-block;
  font-size: var(--cx-text-xs);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--cx-primary);
  margin-bottom: var(--cx-space-2);
}

.checkout-summary__title {
  font-size: var(--cx-text-2xl);
  font-weight: 800;
  color: var(--cx-text);
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin-bottom: var(--cx-space-3);
}

.checkout-summary__target {
  font-size: var(--cx-text-sm);
  color: var(--cx-text-muted);
  margin-bottom: var(--cx-space-6);
  line-height: 1.5;
}

.checkout-summary__target strong {
  color: var(--cx-text-2);
  font-weight: 600;
}

.checkout-summary__price-box {
  background: var(--cx-bg);
  border: 1px solid var(--cx-border-soft);
  border-radius: var(--cx-radius-lg);
  padding: var(--cx-space-4) var(--cx-space-6);
}

.checkout-summary__price {
  display: flex;
  align-items: baseline;
  gap: 4px;
  color: var(--cx-text);
}

.checkout-summary__currency {
  font-size: var(--cx-text-base);
  font-weight: 700;
  color: var(--cx-primary-dark);
}

.checkout-summary__amount {
  font-size: var(--cx-text-3xl);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--cx-primary-dark);
}

.checkout-summary__period {
  font-size: var(--cx-text-sm);
  color: var(--cx-text-muted);
  font-weight: 500;
}

.checkout-summary__note {
  display: block;
  font-size: var(--cx-text-xs);
  color: var(--cx-text-muted);
  margin-top: 4px;
}

.checkout-summary__divider {
  height: 1px;
  background: var(--cx-border-soft);
  margin: var(--cx-space-6) 0;
}

.checkout-summary__section h2 {
  font-size: var(--cx-text-sm);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--cx-text-muted);
  margin-bottom: var(--cx-space-4);
}

.checkout-summary__benefits {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--cx-space-3);
}

.checkout-summary__benefits li {
  display: flex;
  align-items: flex-start;
  gap: var(--cx-space-3);
  font-size: var(--cx-text-sm);
  color: var(--cx-text-2);
  line-height: 1.5;
}

.checkout-summary__check {
  color: var(--cx-primary);
  flex-shrink: 0;
  margin-top: 2px;
}

.checkout-subscriber {
  margin-top: var(--cx-space-6);
  padding: var(--cx-space-4);
  background: var(--cx-primary-light);
  border: 1px solid rgba(13, 156, 110, 0.2);
  border-radius: var(--cx-radius-lg);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.checkout-subscriber__label {
  font-size: var(--cx-text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--cx-primary-dark);
}

.checkout-subscriber__name {
  font-size: var(--cx-text-sm);
  font-weight: 700;
  color: var(--cx-text);
}

.checkout-subscriber__email {
  font-size: var(--cx-text-xs);
  color: var(--cx-text-2);
}

/* Painel de Pagamento */
.checkout-payment {
  background: var(--cx-surface);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-xl);
  padding: var(--cx-space-8);
  box-shadow: var(--cx-shadow-sm);
}

.checkout-payment__head {
  margin-bottom: var(--cx-space-6);
}

.checkout-payment__head h2 {
  font-size: var(--cx-text-xl);
  font-weight: 800;
  color: var(--cx-text);
  letter-spacing: -0.02em;
  margin-bottom: 4px;
}

.checkout-payment__head p {
  font-size: var(--cx-text-sm);
  color: var(--cx-text-muted);
}

.payment-method {
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-xl);
  padding: var(--cx-space-6);
  background: var(--cx-surface);
}

.payment-method--active {
  border: 2px solid var(--cx-primary);
  background: var(--cx-surface);
}

.payment-method--disabled {
  background: var(--cx-bg);
  opacity: 0.68;
  cursor: not-allowed;
  user-select: none;
  padding: var(--cx-space-4) var(--cx-space-6);
}

.payment-methods-disabled {
  display: flex;
  flex-direction: column;
  gap: var(--cx-space-3);
  margin-top: var(--cx-space-4);
}

.payment-method__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--cx-space-3);
  flex-wrap: wrap;
}

.payment-method__title-group {
  display: flex;
  align-items: center;
  gap: var(--cx-space-3);
}

.payment-method__title-group h3 {
  font-size: var(--cx-text-base);
  font-weight: 700;
  color: var(--cx-text);
  line-height: 1.25;
}

.payment-method__title-group p {
  font-size: var(--cx-text-xs);
  color: var(--cx-text-muted);
  margin-top: 2px;
}

.payment-method__radio {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid var(--cx-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.payment-method__radio-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--cx-primary);
}

.payment-method__radio--disabled {
  border-color: var(--cx-text-faint);
}

.payment-method__badge {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: var(--cx-radius-full);
  white-space: nowrap;
}

.payment-method__badge--active {
  background: var(--cx-primary-light);
  color: var(--cx-primary-dark);
  border: 1px solid rgba(13, 156, 110, 0.25);
}

.payment-method__badge--soon {
  background: var(--cx-bg-alt);
  color: var(--cx-text-muted);
  border: 1px solid var(--cx-border);
}

/* Área Pix */
.pix-box {
  margin-top: var(--cx-space-6);
  padding-top: var(--cx-space-6);
  border-top: 1px solid var(--cx-border-soft);
  display: flex;
  gap: var(--cx-space-6);
  align-items: center;
}

.pix-qr-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--cx-space-2);
  padding: var(--cx-space-3);
  background: var(--cx-bg);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-lg);
  flex-shrink: 0;
}

.pix-qr-svg {
  width: 132px;
  height: 132px;
  display: block;
}

.pix-qr-caption {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--cx-text-muted);
}

.pix-copy-area {
  flex: 1;
  min-width: 0;
}

.pix-copy-label {
  display: block;
  font-size: var(--cx-text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--cx-text-muted);
  margin-bottom: var(--cx-space-2);
}

.pix-code-box {
  margin-bottom: var(--cx-space-3);
}

.pix-code-input {
  width: 100%;
  padding: 10px 12px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.78rem;
  color: var(--cx-text-2);
  background: var(--cx-bg);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-md);
  outline: none;
}

.pix-code-input:focus {
  border-color: var(--cx-primary);
}

.pix-copy-actions {
  margin-bottom: var(--cx-space-3);
}

.pix-copy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--cx-space-2);
  width: 100%;
  padding: 10px 16px;
  background: var(--cx-primary-light);
  color: var(--cx-primary-dark);
  border: 1px solid rgba(13, 156, 110, 0.35);
  border-radius: var(--cx-radius-md);
  font-family: var(--cx-font-sans);
  font-size: var(--cx-text-sm);
  font-weight: 700;
  cursor: pointer;
  transition: background var(--cx-transition-fast), color var(--cx-transition-fast), border-color var(--cx-transition-fast);
}

.pix-copy-btn:hover {
  background: var(--cx-primary);
  color: #ffffff;
  border-color: var(--cx-primary);
}

.pix-copy-btn--copied {
  background: var(--cx-primary);
  color: #ffffff;
  border-color: var(--cx-primary);
}

.pix-copy-hint {
  font-size: var(--cx-text-xs);
  color: var(--cx-text-muted);
  line-height: 1.5;
}

/* Botões principais */
.checkout-submit-area {
  margin-top: var(--cx-space-6);
  padding-top: var(--cx-space-6);
  border-top: 1px solid var(--cx-border-soft);
}

.checkout-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 24px;
  background: var(--cx-primary);
  color: #ffffff;
  border: none;
  border-radius: var(--cx-radius-lg);
  font-family: var(--cx-font-sans);
  font-size: var(--cx-text-base);
  font-weight: 700;
  cursor: pointer;
  transition: background var(--cx-transition-base), box-shadow var(--cx-transition-base);
}

.checkout-btn-primary:hover {
  background: var(--cx-primary-dark);
  box-shadow: var(--cx-shadow-primary);
}

.checkout-btn-primary--full {
  width: 100%;
}

.checkout-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 24px;
  background: var(--cx-surface);
  color: var(--cx-text-2);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-lg);
  font-family: var(--cx-font-sans);
  font-size: var(--cx-text-base);
  font-weight: 600;
  cursor: pointer;
  transition: border-color var(--cx-transition-fast), color var(--cx-transition-fast), background var(--cx-transition-fast);
}

.checkout-btn-secondary:hover {
  border-color: var(--cx-primary);
  color: var(--cx-primary-dark);
  background: var(--cx-primary-light);
}

.checkout-submit-disclaimer {
  margin-top: var(--cx-space-3);
  font-size: var(--cx-text-xs);
  color: var(--cx-text-muted);
  text-align: center;
  line-height: 1.5;
}

/* Estado de Confirmação */
.checkout-success {
  max-width: 620px;
  margin: var(--cx-space-4) auto 0;
  background: var(--cx-surface);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-xl);
  padding: var(--cx-space-12) var(--cx-space-8);
  text-align: center;
  box-shadow: var(--cx-shadow-md);
}

.checkout-success__icon {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--cx-primary-light);
  color: var(--cx-primary-dark);
  border: 1px solid rgba(13, 156, 110, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--cx-space-6);
}

.checkout-success__tag {
  display: inline-block;
  font-size: var(--cx-text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--cx-primary-dark);
  background: var(--cx-primary-light);
  padding: 4px 12px;
  border-radius: var(--cx-radius-full);
  margin-bottom: var(--cx-space-3);
}

.checkout-success__title {
  font-size: var(--cx-text-3xl);
  font-weight: 800;
  color: var(--cx-text);
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin-bottom: var(--cx-space-3);
}

.checkout-success__desc {
  font-size: var(--cx-text-base);
  color: var(--cx-text-2);
  line-height: 1.65;
  margin-bottom: var(--cx-space-8);
}

.checkout-success__summary {
  background: var(--cx-bg);
  border: 1px solid var(--cx-border);
  border-radius: var(--cx-radius-lg);
  padding: var(--cx-space-4) var(--cx-space-6);
  margin-bottom: var(--cx-space-8);
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: var(--cx-space-3);
}

.checkout-success__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--cx-space-4);
  font-size: var(--cx-text-sm);
  padding-bottom: var(--cx-space-2);
  border-bottom: 1px solid var(--cx-border-soft);
}

.checkout-success__row:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.checkout-success__row span {
  color: var(--cx-text-muted);
}

.checkout-success__row strong {
  color: var(--cx-text);
  text-align: right;
}

.checkout-success__actions {
  display: flex;
  gap: var(--cx-space-3);
  justify-content: center;
  flex-wrap: wrap;
}

/* Responsivo */
@media (max-width: 900px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .checkout-page {
    padding: var(--cx-space-6) 0 var(--cx-space-12);
  }
  .checkout-container {
    padding: 0 var(--cx-space-4);
  }
  .checkout-summary,
  .checkout-payment,
  .checkout-success {
    padding: var(--cx-space-6);
  }
  .pix-box {
    flex-direction: column;
    align-items: stretch;
  }
  .pix-qr-wrapper {
    align-self: center;
  }
  .checkout-success__title {
    font-size: 1.65rem;
  }
  .checkout-success__row {
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }
  .checkout-success__row strong {
    text-align: left;
  }
  .checkout-success__actions {
    flex-direction: column;
  }
  .checkout-btn-primary,
  .checkout-btn-secondary {
    width: 100%;
  }
}
</style>
