const STORAGE_KEY_VISIBILIDADE = 'conexo_visibilidade_projetos';
const STORAGE_KEY_ASSINANTE_DEMO = 'conexo_demo_assinante';

function lerMapaVisibilidade() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_VISIBILIDADE);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function salvarMapaVisibilidade(mapa) {
  try {
    localStorage.setItem(STORAGE_KEY_VISIBILIDADE, JSON.stringify(mapa));
  } catch {
    // Ignora erros de armazenamento local em ambientes restritos
  }
}

export function getProjetoVisibilidadeKey(projeto) {
  if (!projeto) return '';
  const empresa = String(projeto.empresa || '').trim().toLowerCase();
  const estado = String(projeto.estado || '').trim().toUpperCase();
  const cidade = String(projeto.cidade || '').trim().toLowerCase();
  const nicho = String(projeto.nicho || '').trim().toLowerCase();
  return `${empresa}|${estado}|${cidade}|${nicho}`;
}

export function salvarVisibilidadeProjetoLocal(projeto) {
  if (!projeto) return;
  const visibilidade = projeto.visibilidade === 'pagantes' ? 'pagantes' : 'todos';
  const mapa = lerMapaVisibilidade();

  if (projeto.id !== undefined && projeto.id !== null) {
    mapa[`id:${projeto.id}`] = visibilidade;
  }

  const assinatura = getProjetoVisibilidadeKey(projeto);
  if (assinatura && assinatura !== '|||') {
    mapa[`sig:${assinatura}`] = visibilidade;
  }

  salvarMapaVisibilidade(mapa);
}

export function getVisibilidadeProjeto(projeto) {
  if (!projeto) return 'todos';
  if (projeto.visibilidade === 'pagantes') return 'pagantes';

  const mapa = lerMapaVisibilidade();
  if (projeto.id !== undefined && projeto.id !== null && mapa[`id:${projeto.id}`]) {
    return mapa[`id:${projeto.id}`];
  }

  const assinatura = getProjetoVisibilidadeKey(projeto);
  if (assinatura && mapa[`sig:${assinatura}`]) {
    return mapa[`sig:${assinatura}`];
  }

  return 'todos';
}

export function ehProjetoExclusivo(projeto) {
  return getVisibilidadeProjeto(projeto) === 'pagantes';
}

export function lerAssinaturaDemoLocal() {
  try {
    return localStorage.getItem(STORAGE_KEY_ASSINANTE_DEMO) === 'true';
  } catch {
    return false;
  }
}

export function salvarAssinaturaDemoLocal(ativo) {
  try {
    localStorage.setItem(STORAGE_KEY_ASSINANTE_DEMO, ativo ? 'true' : 'false');
  } catch {
    // Ignora erros de armazenamento local
  }
}
