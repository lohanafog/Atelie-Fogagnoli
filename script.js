/**
 * MINHA LISTA — Clean & Minimalista
 * Aplicação de Lista de Compras Vanilla JS
 * Sem frameworks. 100% puro, acessível, seguro e responsivo.
 */

'use strict';

// ==========================================================================
// CONSTANTES & CONFIGURAÇÕES
// ==========================================================================

const STORAGE_KEY = 'minha_lista_app_v1';

const CATEGORIES = [
  { id: 'Frutas e verduras', label: 'Frutas e verduras', icon: 'apple' },
  { id: 'Carnes e peixes', label: 'Carnes e peixes', icon: 'beef' },
  { id: 'Padaria', label: 'Padaria', icon: 'croissant' },
  { id: 'Laticínios', label: 'Laticínios', icon: 'milk' },
  { id: 'Bebidas', label: 'Bebidas', icon: 'coffee' },
  { id: 'Mercearia', label: 'Mercearia', icon: 'package' },
  { id: 'Limpeza', label: 'Limpeza', icon: 'sparkles' },
  { id: 'Higiene pessoal', label: 'Higiene pessoal', icon: 'smile' },
  { id: 'Congelados', label: 'Congelados', icon: 'snowflake' },
  { id: 'Outros', label: 'Outros', icon: 'tag' }
];

// Ícones SVG Inline Minimalistas (100% independentes de CDN, estética Lucide)
const SVG_ICONS = {
  apple: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/></svg>',
  beef: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12.5" cy="8.5" r="2.5"/><path d="M14 14a2 2 0 0 1-2 2H6a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h6a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h2a4 4 0 0 1 4 4v1a4 4 0 0 1-4 4h-2a2 2 0 0 0-2 2v0"/></svg>',
  croissant: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4.6 13.4 2.8 2.8a3 3 0 0 0 4.2 0l7-7a3 3 0 0 0 0-4.2l-2.8-2.8a3 3 0 0 0-4.2 0l-7 7a3 3 0 0 0 0 4.2Z"/><path d="m7.4 7.4 9.2 9.2"/></svg>',
  milk: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8"/><path d="M9 2v3h6V2"/><path d="m8 8 2-3h4l2 3v12a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2Z"/><line x1="8" x2="16" y1="13" y2="13"/></svg>',
  coffee: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>',
  package: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
  smile: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>',
  snowflake: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>',
  tag: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><circle cx="7" cy="7" r=".5" fill="currentColor"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  edit: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>',
  trash: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>'
};

// Formatadores BRL
const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const numberFormatter = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 3
});

// ==========================================================================
// ESTADO DA APLICAÇÃO
// ==========================================================================

const state = {
  lists: [],
  activeListId: null,
  filters: {
    search: '',
    status: 'all', // 'all', 'pending', 'bought'
    category: 'all',
    sortBy: 'name-asc', // 'name-asc', 'name-desc', 'category', 'price-asc', 'price-desc', 'created-desc', 'created-asc'
    groupBy: false
  }
};

// Variável para ação de confirmação pendente
let pendingConfirmAction = null;

// ==========================================================================
// INICIALIZAÇÃO E PERSISTÊNCIA
// ==========================================================================

function initApp() {
  loadData();
  setupDateDisplay();
  setupEventListeners();
  renderApp();

  // Inicializa Lucide se disponível
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    try {
      window.lucide.createIcons();
    } catch (e) {
      console.warn('Lucide icons CDN notice:', e);
    }
  }
}

/**
 * Carrega os dados do localStorage ou inicializa um estado padrão limpo
 */
function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.lists) && parsed.lists.length > 0) {
        state.lists = parsed.lists;
        state.activeListId = parsed.activeListId || parsed.lists[0].id;
        if (parsed.filters) {
          state.filters = { ...state.filters, ...parsed.filters };
        }
        return;
      }
    }
  } catch (err) {
    console.error('Erro ao ler localStorage:', err);
    showToast('Aviso: Recuperando dados padrão da lista.', 'warning');
  }

  // Se não houver dados válidos, inicializa com uma lista limpa
  const defaultList = createNewListObject('Compra do mês');
  state.lists = [defaultList];
  state.activeListId = defaultList.id;
  saveData();
}

/**
 * Salva o estado atual no localStorage com tratamento de erro
 */
function saveData() {
  try {
    const payload = {
      version: 1,
      lists: state.lists,
      activeListId: state.activeListId,
      filters: {
        sortBy: state.filters.sortBy,
        category: state.filters.category,
        status: state.filters.status,
        groupBy: state.filters.groupBy
      }
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.error('Falha ao gravar no localStorage:', err);
    showToast('Não foi possível salvar no armazenamento local do navegador.', 'danger');
  }
}

/**
 * Cria um objeto de lista no formato padronizado
 */
function createNewListObject(name, budget = null) {
  return {
    id: 'list_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
    name: name.trim() || 'Minha Lista',
    createdAt: new Date().toISOString(),
    completed: false,
    budget: typeof budget === 'number' && !isNaN(budget) && budget > 0 ? budget : null,
    items: []
  };
}

/**
 * Retorna a lista atualmente ativa
 */
function getActiveList() {
  let list = state.lists.find(l => l.id === state.activeListId);
  if (!list) {
    if (state.lists.length > 0) {
      list = state.lists[0];
      state.activeListId = list.id;
    } else {
      list = createNewListObject('Minha Lista');
      state.lists.push(list);
      state.activeListId = list.id;
      saveData();
    }
  }
  return list;
}

// ==========================================================================
// FORMATAÇÃO E UTILITÁRIOS
// ==========================================================================

function setupDateDisplay() {
  const dateEl = document.getElementById('formattedDateText');
  if (!dateEl) return;

  const now = new Date();
  const options = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  };

  try {
    let formatted = new Intl.DateTimeFormat('pt-BR', options).format(now);
    // Capitaliza a primeira letra (ex: Segunda-feira...)
    formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
    dateEl.textContent = formatted;
  } catch (e) {
    dateEl.textContent = now.toLocaleDateString('pt-BR');
  }
}

/**
 * Converte string de preço (ex: "12,50", "12.50", "R$ 12,50") em número flutuante
 */
function parsePriceInput(val) {
  if (val === null || val === undefined) return null;
  if (typeof val === 'number') return isNaN(val) || val <= 0 ? null : val;

  const cleaned = val.toString().replace(/R\$/g, '').trim().replace(/\./g, '').replace(',', '.');
  const num = parseFloat(cleaned);
  return isNaN(num) || num <= 0 ? null : Math.round(num * 100) / 100;
}

/**
 * Formata um número como valor monetário brasileiro BRL
 */
function formatCurrency(val) {
  if (val === null || val === undefined || isNaN(val)) {
    return 'R$ 0,00';
  }
  return currencyFormatter.format(val);
}

/**
 * Formata quantidade com unidade
 */
function formatQuantityWithUnit(qty, unit) {
  const formattedQty = numberFormatter.format(qty);
  return `${formattedQty} ${unit}`;
}

/**
 * Formata data curta
 */
function formatDateShort(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

// ==========================================================================
// RENDERIZAÇÃO DA INTERFACE
// ==========================================================================

/**
 * Função principal de renderização que sincroniza todos os componentes
 */
function renderApp() {
  const activeList = getActiveList();

  renderActiveListHeader(activeList);
  renderSummaryDashboard(activeList);
  renderFinancialControl(activeList);
  renderControlsToolbar(activeList);
  renderProductsList(activeList);

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/**
 * Renderiza o cabeçalho e seletor da lista ativa
 */
function renderActiveListHeader(activeList) {
  const selectEl = document.getElementById('listSelectDropdown');
  const countEl = document.getElementById('activeListCount');
  const dateEl = document.getElementById('activeListDate');
  const badgeEl = document.getElementById('listStatusBadge');
  const btnToggleCompletionLabel = document.getElementById('btnToggleCompletionLabel');
  const btnBudgetLabel = document.getElementById('btnBudgetLabel');

  if (selectEl) {
    selectEl.innerHTML = '';
    state.lists.forEach(l => {
      const opt = document.createElement('option');
      opt.value = l.id;
      opt.textContent = l.name + (l.completed ? ' (Concluída)' : '');
      if (l.id === activeList.id) {
        opt.selected = true;
      }
      selectEl.appendChild(opt);
    });
  }

  if (countEl) {
    const total = activeList.items.length;
    countEl.textContent = `${total} ${total === 1 ? 'item' : 'itens'}`;
  }

  if (dateEl) {
    dateEl.textContent = `Criada em ${formatDateShort(activeList.createdAt)}`;
  }

  if (badgeEl) {
    if (activeList.completed) {
      badgeEl.textContent = 'Concluída';
      badgeEl.className = 'list-status-badge completed';
    } else {
      badgeEl.textContent = 'Ativa';
      badgeEl.className = 'list-status-badge';
    }
  }

  if (btnToggleCompletionLabel) {
    btnToggleCompletionLabel.textContent = activeList.completed ? 'Reabrir' : 'Concluir';
  }

  if (btnBudgetLabel) {
    btnBudgetLabel.textContent = activeList.budget ? 'Editar Orçamento' : 'Orçamento';
  }
}

/**
 * Renderiza o painel de resumo de 4 cartões e a barra de progresso de itens
 */
function renderSummaryDashboard(activeList) {
  const totalItems = activeList.items.length;
  const boughtItems = activeList.items.filter(i => i.bought).length;
  const pendingItems = totalItems - boughtItems;

  // Cálculos financeiros
  let estimatedTotal = 0;
  let itemsWithoutPrice = 0;

  activeList.items.forEach(item => {
    if (item.price !== null && item.price !== undefined && item.price > 0) {
      estimatedTotal += (item.quantity * item.price);
    } else {
      itemsWithoutPrice++;
    }
  });

  // Atualiza cartões de resumo
  const elTotal = document.getElementById('summaryTotalItems');
  const elBought = document.getElementById('summaryBoughtItems');
  const elPending = document.getElementById('summaryPendingItems');
  const elEstimated = document.getElementById('summaryEstimatedTotal');
  const elPriceDisclaimer = document.getElementById('summaryPriceDisclaimer');
  const elBoughtPercentage = document.getElementById('summaryBoughtPercentage');
  const elPendingFooter = document.getElementById('summaryPendingFooter');
  const elItemsFooter = document.getElementById('summaryItemsFooter');

  if (elTotal) elTotal.textContent = totalItems;
  if (elBought) elBought.textContent = boughtItems;
  if (elPending) elPending.textContent = pendingItems;
  if (elEstimated) elEstimated.textContent = formatCurrency(estimatedTotal);

  const percentBought = totalItems > 0 ? Math.round((boughtItems / totalItems) * 100) : 0;
  if (elBoughtPercentage) {
    elBoughtPercentage.textContent = totalItems === 0 ? 'Nenhum item' : `${percentBought}% concluído`;
  }

  if (elItemsFooter) {
    elItemsFooter.textContent = totalItems === 0 ? 'Nenhum item na lista' : `${totalItems} ${totalItems === 1 ? 'produto cadastrado' : 'produtos cadastrados'}`;
  }

  if (elPendingFooter) {
    elPendingFooter.textContent = pendingItems === 0 ? (totalItems > 0 ? 'Todos comprados!' : 'Nenhum pendente') : `${pendingItems} no carrinho`;
  }

  if (elPriceDisclaimer) {
    if (totalItems === 0) {
      elPriceDisclaimer.textContent = 'Sem produtos';
    } else if (itemsWithoutPrice > 0) {
      elPriceDisclaimer.textContent = `* ${itemsWithoutPrice} ${itemsWithoutPrice === 1 ? 'item sem preço' : 'itens sem preço'}`;
    } else {
      elPriceDisclaimer.textContent = 'Todos com preço informado';
    }
  }

  // Barra de progresso dos itens
  const elProgressText = document.getElementById('progressItemsCountText');
  const elProgressPercent = document.getElementById('progressItemsPercentText');
  const elProgressFill = document.getElementById('itemsProgressFill');
  const elProgressBar = document.getElementById('itemsProgressBar');

  if (elProgressText) {
    elProgressText.textContent = `Progresso dos itens: ${boughtItems} de ${totalItems} comprados`;
  }
  if (elProgressPercent) {
    elProgressPercent.textContent = `${percentBought}%`;
  }
  if (elProgressFill) {
    elProgressFill.style.width = `${percentBought}%`;
  }
  if (elProgressBar) {
    elProgressBar.setAttribute('aria-valuenow', percentBought);
  }
}

/**
 * Renderiza a seção de controle financeiro e orçamento
 */
function renderFinancialControl(activeList) {
  let spentTotal = 0;
  let spentCount = 0;
  let pendingTotal = 0;
  let pendingCount = 0;
  let grandTotal = 0;
  let itemsWithoutPrice = 0;

  activeList.items.forEach(item => {
    const hasPrice = item.price !== null && item.price !== undefined && item.price > 0;
    const subtotal = hasPrice ? (item.quantity * item.price) : 0;

    if (hasPrice) {
      grandTotal += subtotal;
      if (item.bought) {
        spentTotal += subtotal;
        spentCount++;
      } else {
        pendingTotal += subtotal;
        pendingCount++;
      }
    } else {
      itemsWithoutPrice++;
    }
  });

  const elSpent = document.getElementById('financialSpentTotal');
  const elSpentSub = document.getElementById('financialSpentCount');
  const elPending = document.getElementById('financialPendingTotal');
  const elPendingSub = document.getElementById('financialPendingCount');
  const elGrand = document.getElementById('financialGrandTotal');
  const elPartial = document.getElementById('financialPartialNote');
  const elBudgetVal = document.getElementById('financialBudgetValue');
  const elBudgetBal = document.getElementById('financialBudgetBalance');
  const btnBudgetText = document.getElementById('financialBudgetBtnText');

  if (elSpent) elSpent.textContent = formatCurrency(spentTotal);
  if (elSpentSub) elSpentSub.textContent = `${spentCount} ${spentCount === 1 ? 'item comprado c/ preço' : 'itens comprados c/ preço'}`;

  if (elPending) elPending.textContent = formatCurrency(pendingTotal);
  if (elPendingSub) elPendingSub.textContent = `${pendingCount} ${pendingCount === 1 ? 'item pendente c/ preço' : 'itens pendentes c/ preço'}`;

  if (elGrand) elGrand.textContent = formatCurrency(grandTotal);
  if (elPartial) {
    if (itemsWithoutPrice > 0) {
      elPartial.textContent = `* Estimativa parcial (${itemsWithoutPrice} sem preço)`;
    } else {
      elPartial.textContent = 'Cálculo exato com preços';
    }
  }

  // Seção de Orçamento
  const budgetContainer = document.getElementById('budgetProgressContainer');
  const budgetAlertBox = document.getElementById('budgetAlertBox');
  const budgetAlertMsg = document.getElementById('budgetAlertMessage');
  const budgetProgressFill = document.getElementById('budgetProgressFill');
  const budgetProgressLabel = document.getElementById('budgetProgressLabel');
  const budgetProgressPercent = document.getElementById('budgetProgressPercent');

  if (activeList.budget && activeList.budget > 0) {
    if (btnBudgetText) btnBudgetText.textContent = 'Editar Orçamento';
    if (elBudgetVal) elBudgetVal.textContent = formatCurrency(activeList.budget);

    const balance = activeList.budget - spentTotal;
    if (elBudgetBal) {
      if (balance >= 0) {
        elBudgetBal.textContent = `Saldo restante: ${formatCurrency(balance)}`;
      } else {
        elBudgetBal.textContent = `Excedido em: ${formatCurrency(Math.abs(balance))}`;
      }
    }

    if (budgetContainer) budgetContainer.style.display = 'flex';

    const spentPercent = Math.min(Math.round((spentTotal / activeList.budget) * 100), 100);
    const estimatedPercent = Math.round((grandTotal / activeList.budget) * 100);

    if (budgetProgressLabel) {
      budgetProgressLabel.textContent = `Gasto: ${formatCurrency(spentTotal)} de ${formatCurrency(activeList.budget)} (${spentPercent}%)`;
    }
    if (budgetProgressPercent) {
      budgetProgressPercent.textContent = `${estimatedPercent}% total est.`;
    }

    if (budgetProgressFill) {
      budgetProgressFill.style.width = `${Math.min(spentPercent, 100)}%`;
      budgetProgressFill.className = 'progress-fill budget-fill';
      if (spentTotal > activeList.budget) {
        budgetProgressFill.classList.add('danger');
      } else if (spentPercent >= 80) {
        budgetProgressFill.classList.add('warning');
      }
    }

    // Alerta de estouro de orçamento
    if (grandTotal > activeList.budget) {
      const over = grandTotal - activeList.budget;
      if (budgetAlertBox) budgetAlertBox.style.display = 'flex';
      if (budgetAlertMsg) {
        budgetAlertMsg.textContent = `Atenção: O total estimado (${formatCurrency(grandTotal)}) ultrapassa o orçamento estipulado em ${formatCurrency(over)}.`;
      }
    } else {
      if (budgetAlertBox) budgetAlertBox.style.display = 'none';
    }
  } else {
    if (btnBudgetText) btnBudgetText.textContent = 'Definir Orçamento';
    if (elBudgetVal) elBudgetVal.textContent = 'Não definido';
    if (elBudgetBal) elBudgetBal.textContent = 'Defina um teto de gastos';
    if (budgetContainer) budgetContainer.style.display = 'none';
    if (budgetAlertBox) budgetAlertBox.style.display = 'none';
  }
}

/**
 * Atualiza os contadores da barra de filtros e ordenação
 */
function renderControlsToolbar(activeList) {
  const total = activeList.items.length;
  const bought = activeList.items.filter(i => i.bought).length;
  const pending = total - bought;

  const pillAll = document.getElementById('countPillAll');
  const pillPending = document.getElementById('countPillPending');
  const pillBought = document.getElementById('countPillBought');

  if (pillAll) pillAll.textContent = total;
  if (pillPending) pillPending.textContent = pending;
  if (pillBought) pillBought.textContent = bought;

  // Botão Limpar Filtros
  const btnReset = document.getElementById('btnResetFilters');
  const hasActiveFilters = state.filters.search.trim() !== '' ||
                           state.filters.status !== 'all' ||
                           state.filters.category !== 'all';

  if (btnReset) {
    btnReset.style.display = hasActiveFilters ? 'inline-block' : 'none';
  }

  // Botão limpar pesquisa
  const btnClearSearch = document.getElementById('btnClearSearch');
  if (btnClearSearch) {
    btnClearSearch.style.display = state.filters.search.trim() !== '' ? 'flex' : 'none';
  }

  // Toggle agrupar categoria
  const btnToggleGroup = document.getElementById('btnToggleGroupCategory');
  if (btnToggleGroup) {
    if (state.filters.groupBy) {
      btnToggleGroup.classList.add('active');
    } else {
      btnToggleGroup.classList.remove('active');
    }
  }

  // Sincroniza selects
  const catSelect = document.getElementById('categoryFilterSelect');
  if (catSelect && catSelect.value !== state.filters.category) {
    catSelect.value = state.filters.category;
  }

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect && sortSelect.value !== state.filters.sortBy) {
    sortSelect.value = state.filters.sortBy;
  }
}

/**
 * Filtra e ordena os produtos conforme as preferências do usuário
 */
function getFilteredAndSortedProducts(items) {
  let result = [...items];

  // 1. Filtro por status
  if (state.filters.status === 'pending') {
    result = result.filter(item => !item.bought);
  } else if (state.filters.status === 'bought') {
    result = result.filter(item => item.bought);
  }

  // 2. Filtro por categoria
  if (state.filters.category !== 'all') {
    result = result.filter(item => item.category === state.filters.category);
  }

  // 3. Filtro por pesquisa (busca no nome ou na categoria)
  if (state.filters.search.trim() !== '') {
    const query = state.filters.search.trim().toLowerCase();
    result = result.filter(item => {
      const nameMatch = item.name.toLowerCase().includes(query);
      const catMatch = item.category.toLowerCase().includes(query);
      return nameMatch || catMatch;
    });
  }

  // 4. Ordenação
  result.sort((a, b) => {
    switch (state.filters.sortBy) {
      case 'name-asc':
        return a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' });
      case 'name-desc':
        return b.name.localeCompare(a.name, 'pt-BR', { sensitivity: 'base' });
      case 'category':
        return a.category.localeCompare(b.category, 'pt-BR') || a.name.localeCompare(b.name, 'pt-BR');
      case 'price-asc': {
        const pa = a.price || 0;
        const pb = b.price || 0;
        return pa - pb;
      }
      case 'price-desc': {
        const pa = a.price || 0;
        const pb = b.price || 0;
        return pb - pa;
      }
      case 'created-asc':
        return new Date(a.createdAt) - new Date(b.createdAt);
      case 'created-desc':
      default:
        return new Date(b.createdAt) - new Date(a.createdAt);
    }
  });

  return result;
}

/**
 * Renderiza a lista de produtos na tela
 */
function renderProductsList(activeList) {
  const container = document.getElementById('productsListContainer');
  if (!container) return;

  container.innerHTML = '';

  // Se a lista estiver totalmente vazia
  if (activeList.items.length === 0) {
    container.appendChild(createEmptyStateElement(
      'Sua lista está vazia',
      'Adicione produtos pelo formulário acima para começar a organizar suas compras de forma prática e tranquila.'
    ));
    return;
  }

  const filteredItems = getFilteredAndSortedProducts(activeList.items);

  // Se nenhum produto corresponder ao filtro ou busca
  if (filteredItems.length === 0) {
    container.appendChild(createEmptyStateElement(
      'Nenhum produto encontrado',
      'Não encontramos itens correspondentes à sua busca ou filtro selecionado. Tente alterar ou limpar os filtros.'
    ));
    return;
  }

  // Renderização agrupada por categoria OU renderização plana
  if (state.filters.groupBy) {
    renderGroupedProducts(container, filteredItems);
  } else {
    filteredItems.forEach(item => {
      container.appendChild(createProductCardElement(item));
    });
  }
}

/**
 * Renderiza os produtos agrupados por categoria
 */
function renderGroupedProducts(container, items) {
  // Agrupa os itens por categoria
  const groups = {};
  items.forEach(item => {
    if (!groups[item.category]) {
      groups[item.category] = [];
    }
    groups[item.category].push(item);
  });

  // Itera pelas categorias que possuem itens
  Object.keys(groups).sort().forEach(catName => {
    const groupItems = groups[catName];
    const catMeta = CATEGORIES.find(c => c.id === catName) || { icon: 'tag' };

    const groupWrapper = document.createElement('div');
    groupWrapper.className = 'category-group';

    const header = document.createElement('div');
    header.className = 'category-group-header';

    const title = document.createElement('div');
    title.className = 'category-group-title';
    title.innerHTML = `${SVG_ICONS[catMeta.icon] || SVG_ICONS.tag} <span>${escapeHtml(catName)}</span>`;

    const count = document.createElement('span');
    count.className = 'category-group-count';
    count.textContent = `${groupItems.length} ${groupItems.length === 1 ? 'item' : 'itens'}`;

    header.appendChild(title);
    header.appendChild(count);
    groupWrapper.appendChild(header);

    groupItems.forEach(item => {
      groupWrapper.appendChild(createProductCardElement(item));
    });

    container.appendChild(groupWrapper);
  });
}

/**
 * Cria o elemento DOM seguro do cartão de produto
 */
function createProductCardElement(item) {
  const card = document.createElement('article');
  card.className = `product-card ${item.bought ? 'bought' : ''}`;
  card.dataset.id = item.id;

  // Lado Esquerdo: Checkbox + Informações
  const leftGroup = document.createElement('div');
  leftGroup.className = 'product-left-group';

  // Checkbox
  const checkboxWrap = document.createElement('div');
  checkboxWrap.className = 'custom-checkbox-wrap';

  const checkbox = document.createElement('button');
  checkbox.type = 'button';
  checkbox.className = `custom-checkbox ${item.bought ? 'checked' : ''}`;
  checkbox.setAttribute('aria-label', item.bought ? `Desmarcar ${item.name}` : `Marcar ${item.name} como comprado`);
  checkbox.innerHTML = item.bought ? SVG_ICONS.check : '';

  checkbox.addEventListener('click', () => {
    toggleItemBought(item.id);
  });
  checkboxWrap.appendChild(checkbox);

  // Informações do produto
  const info = document.createElement('div');
  info.className = 'product-info';

  const nameRow = document.createElement('div');
  nameRow.className = 'product-name-row';

  const nameEl = document.createElement('span');
  nameEl.className = 'product-name';
  nameEl.textContent = item.name; // Seguro contra injeção de HTML
  nameRow.appendChild(nameEl);

  const badgesRow = document.createElement('div');
  badgesRow.className = 'product-badges-row';

  // Badge de Quantidade
  const badgeQty = document.createElement('span');
  badgeQty.className = 'badge badge-qty';
  badgeQty.textContent = formatQuantityWithUnit(item.quantity, item.unit);
  badgesRow.appendChild(badgeQty);

  // Badge de Categoria com Ícone
  const catMeta = CATEGORIES.find(c => c.id === item.category) || { icon: 'tag' };
  const badgeCat = document.createElement('span');
  badgeCat.className = 'badge badge-category';
  badgeCat.innerHTML = `${SVG_ICONS[catMeta.icon] || SVG_ICONS.tag} <span>${escapeHtml(item.category)}</span>`;
  badgesRow.appendChild(badgeCat);

  info.appendChild(nameRow);
  info.appendChild(badgesRow);

  leftGroup.appendChild(checkboxWrap);
  leftGroup.appendChild(info);

  // Lado Direito: Preço e Ações
  const rightGroup = document.createElement('div');
  rightGroup.className = 'product-right-group';

  // Preço e Subtotal
  const pricing = document.createElement('div');
  pricing.className = 'product-pricing';

  if (item.price !== null && item.price !== undefined && item.price > 0) {
    const subtotalVal = item.quantity * item.price;
    const subtotalEl = document.createElement('span');
    subtotalEl.className = 'product-subtotal';
    subtotalEl.textContent = formatCurrency(subtotalVal);

    const unitPriceEl = document.createElement('span');
    unitPriceEl.className = 'product-unit-price';
    unitPriceEl.textContent = `${formatCurrency(item.price)} / ${item.unit}`;

    pricing.appendChild(subtotalEl);
    pricing.appendChild(unitPriceEl);
  } else {
    const noPrice = document.createElement('span');
    noPrice.className = 'no-price-tag';
    noPrice.textContent = 'Sem preço';
    pricing.appendChild(noPrice);
  }

  // Ações: Editar e Excluir
  const actions = document.createElement('div');
  actions.className = 'product-actions';

  const btnEdit = document.createElement('button');
  btnEdit.type = 'button';
  btnEdit.className = 'btn-item-action edit';
  btnEdit.title = `Editar ${item.name}`;
  btnEdit.setAttribute('aria-label', `Editar ${item.name}`);
  btnEdit.innerHTML = SVG_ICONS.edit;
  btnEdit.addEventListener('click', () => {
    openEditProductModal(item.id);
  });

  const btnDelete = document.createElement('button');
  btnDelete.type = 'button';
  btnDelete.className = 'btn-item-action delete';
  btnDelete.title = `Excluir ${item.name}`;
  btnDelete.setAttribute('aria-label', `Excluir ${item.name}`);
  btnDelete.innerHTML = SVG_ICONS.trash;
  btnDelete.addEventListener('click', () => {
    requestDeleteItem(item.id);
  });

  actions.appendChild(btnEdit);
  actions.appendChild(btnDelete);

  rightGroup.appendChild(pricing);
  rightGroup.appendChild(actions);

  card.appendChild(leftGroup);
  card.appendChild(rightGroup);

  return card;
}

/**
 * Cria o elemento de estado vazio elegante
 */
function createEmptyStateElement(title, desc) {
  const wrap = document.createElement('div');
  wrap.className = 'empty-state';

  wrap.innerHTML = `
    <div class="empty-state-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
        <path d="M3 6h18"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    </div>
    <h3 class="empty-state-title">${escapeHtml(title)}</h3>
    <p class="empty-state-desc">${escapeHtml(desc)}</p>
  `;

  return wrap;
}

// ==========================================================================
// AÇÕES COM PRODUTOS (ADICIONAR, EDITAR, EXCLUIR, CONCLUIR)
// ==========================================================================

function addProductFromForm(event) {
  event.preventDefault();

  const nameInput = document.getElementById('productNameInput');
  const qtyInput = document.getElementById('productQtyInput');
  const unitSelect = document.getElementById('productUnitSelect');
  const catSelect = document.getElementById('productCategorySelect');
  const priceInput = document.getElementById('productPriceInput');

  const name = nameInput ? nameInput.value.trim() : '';
  const qty = qtyInput ? parseFloat(qtyInput.value) : 1;
  const unit = unitSelect ? unitSelect.value : 'un';
  const category = catSelect ? catSelect.value : 'Mercearia';
  const price = priceInput ? parsePriceInput(priceInput.value) : null;

  // Validação simples e amigável
  if (!name) {
    showToast('Por favor, informe o nome do produto.', 'warning');
    if (nameInput) nameInput.focus();
    return;
  }

  if (isNaN(qty) || qty <= 0) {
    showToast('Informe uma quantidade válida superior a zero.', 'warning');
    if (qtyInput) qtyInput.focus();
    return;
  }

  const activeList = getActiveList();
  const newItem = {
    id: 'prod_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
    name: name,
    quantity: Math.round(qty * 1000) / 1000,
    unit: unit,
    category: category,
    price: price,
    bought: false,
    createdAt: new Date().toISOString()
  };

  activeList.items.push(newItem);
  saveData();
  renderApp();

  showToast(`"${name}" adicionado à lista!`, 'success');

  // Limpa o formulário e mantém o foco no campo de nome
  if (nameInput) {
    nameInput.value = '';
    nameInput.focus();
  }
  if (qtyInput) qtyInput.value = '1';
  if (priceInput) priceInput.value = '';
}

function toggleItemBought(itemId) {
  const activeList = getActiveList();
  const item = activeList.items.find(i => i.id === itemId);
  if (!item) return;

  item.bought = !item.bought;
  saveData();
  renderApp();

  if (item.bought) {
    showToast(`"${item.name}" marcado como comprado!`, 'success');
  }
}

function requestDeleteItem(itemId) {
  const activeList = getActiveList();
  const item = activeList.items.find(i => i.id === itemId);
  if (!item) return;

  confirmDialog(`Deseja remover "${item.name}" da lista de compras?`, () => {
    activeList.items = activeList.items.filter(i => i.id !== itemId);
    saveData();
    renderApp();
    showToast(`"${item.name}" foi removido.`, 'info');
  });
}

function openEditProductModal(itemId) {
  const activeList = getActiveList();
  const item = activeList.items.find(i => i.id === itemId);
  if (!item) return;

  const idInput = document.getElementById('editProductId');
  const nameInput = document.getElementById('editProductName');
  const qtyInput = document.getElementById('editProductQty');
  const unitSelect = document.getElementById('editProductUnit');
  const catSelect = document.getElementById('editProductCategory');
  const priceInput = document.getElementById('editProductPrice');

  if (idInput) idInput.value = item.id;
  if (nameInput) nameInput.value = item.name;
  if (qtyInput) qtyInput.value = item.quantity;
  if (unitSelect) unitSelect.value = item.unit;
  if (catSelect) catSelect.value = item.category;
  if (priceInput) priceInput.value = item.price !== null && item.price !== undefined ? item.price.toFixed(2).replace('.', ',') : '';

  openModal('modalEditProduct');
}

function saveEditedProduct(event) {
  event.preventDefault();

  const idInput = document.getElementById('editProductId');
  const nameInput = document.getElementById('editProductName');
  const qtyInput = document.getElementById('editProductQty');
  const unitSelect = document.getElementById('editProductUnit');
  const catSelect = document.getElementById('editProductCategory');
  const priceInput = document.getElementById('editProductPrice');

  const itemId = idInput ? idInput.value : null;
  const activeList = getActiveList();
  const item = activeList.items.find(i => i.id === itemId);

  if (!item) {
    closeModal('modalEditProduct');
    return;
  }

  const name = nameInput ? nameInput.value.trim() : '';
  const qty = qtyInput ? parseFloat(qtyInput.value) : 1;
  const unit = unitSelect ? unitSelect.value : 'un';
  const category = catSelect ? catSelect.value : 'Mercearia';
  const price = priceInput ? parsePriceInput(priceInput.value) : null;

  if (!name) {
    showToast('O nome do produto não pode ficar em branco.', 'warning');
    return;
  }

  if (isNaN(qty) || qty <= 0) {
    showToast('Informe uma quantidade válida.', 'warning');
    return;
  }

  item.name = name;
  item.quantity = Math.round(qty * 1000) / 1000;
  item.unit = unit;
  item.category = category;
  item.price = price;

  saveData();
  closeModal('modalEditProduct');
  renderApp();

  showToast(`Produto "${name}" atualizado!`, 'success');
}

// ==========================================================================
// GESTÃO DE MÚLTIPLAS LISTAS
// ==========================================================================

function handleCreateNewListSubmit(event) {
  event.preventDefault();
  const nameInput = document.getElementById('newListNameInput');
  const budgetInput = document.getElementById('newListBudgetInput');

  const name = nameInput ? nameInput.value.trim() : '';
  const budget = budgetInput ? parsePriceInput(budgetInput.value) : null;

  if (!name) {
    showToast('Por favor, informe um nome para a lista.', 'warning');
    return;
  }

  const newList = createNewListObject(name, budget);
  state.lists.push(newList);
  state.activeListId = newList.id;

  saveData();
  closeModal('modalNewList');
  if (nameInput) nameInput.value = '';
  if (budgetInput) budgetInput.value = '';

  renderApp();
  showToast(`Lista "${name}" criada com sucesso!`, 'success');
}

function handleRenameListSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('renameListNameInput');
  const newName = input ? input.value.trim() : '';

  if (!newName) {
    showToast('O nome da lista não pode ficar vazio.', 'warning');
    return;
  }

  const activeList = getActiveList();
  activeList.name = newName;

  saveData();
  closeModal('modalRenameList');
  renderApp();
  showToast('Nome da lista atualizado com sucesso!', 'success');
}

function handleBudgetSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('budgetModalInput');
  const budgetVal = input ? parsePriceInput(input.value) : null;

  const activeList = getActiveList();
  activeList.budget = budgetVal;

  saveData();
  closeModal('modalBudget');
  renderApp();

  if (budgetVal && budgetVal > 0) {
    showToast(`Orçamento definido para ${formatCurrency(budgetVal)}.`, 'success');
  } else {
    showToast('Orçamento removido desta lista.', 'info');
  }
}

function duplicateCurrentList() {
  const activeList = getActiveList();
  const copyName = `${activeList.name} (Cópia)`;

  const duplicatedList = {
    id: 'list_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
    name: copyName,
    createdAt: new Date().toISOString(),
    completed: false,
    budget: activeList.budget,
    items: activeList.items.map(item => ({
      ...item,
      id: 'prod_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
      bought: false, // Inicia a cópia com itens pendentes
      createdAt: new Date().toISOString()
    }))
  };

  state.lists.push(duplicatedList);
  state.activeListId = duplicatedList.id;

  saveData();
  renderApp();
  showToast(`Lista duplicada como "${copyName}"!`, 'success');
}

function toggleListCompletion() {
  const activeList = getActiveList();
  activeList.completed = !activeList.completed;

  saveData();
  renderApp();

  if (activeList.completed) {
    showToast(`Lista "${activeList.name}" marcada como concluída!`, 'success');
  } else {
    showToast(`Lista "${activeList.name}" reaberta como ativa.`, 'info');
  }
}

function clearCompletedItems() {
  const activeList = getActiveList();
  const completedCount = activeList.items.filter(i => i.bought).length;

  if (completedCount === 0) {
    showToast('Não há itens marcados como comprados para limpar.', 'info');
    return;
  }

  confirmDialog(`Deseja remover todos os ${completedCount} itens comprados desta lista?`, () => {
    activeList.items = activeList.items.filter(i => !i.bought);
    saveData();
    renderApp();
    showToast(`${completedCount} ${completedCount === 1 ? 'item comprado removido' : 'itens comprados removidos'}.`, 'success');
  });
}

function deleteCurrentList() {
  const activeList = getActiveList();

  confirmDialog(`Tem certeza que deseja excluir a lista "${activeList.name}"? Todos os produtos serão apagados.`, () => {
    state.lists = state.lists.filter(l => l.id !== activeList.id);

    if (state.lists.length === 0) {
      const freshList = createNewListObject('Minha Lista');
      state.lists.push(freshList);
      state.activeListId = freshList.id;
    } else {
      state.activeListId = state.lists[0].id;
    }

    saveData();
    renderApp();
    showToast(`Lista "${activeList.name}" excluída com sucesso.`, 'info');
  });
}

function renderManageListsModal() {
  const container = document.getElementById('manageListsContainer');
  if (!container) return;

  container.innerHTML = '';

  state.lists.forEach(list => {
    const total = list.items.length;
    const bought = list.items.filter(i => i.bought).length;
    const isActive = list.id === state.activeListId;

    let totalVal = 0;
    list.items.forEach(i => {
      if (i.price) totalVal += (i.quantity * i.price);
    });

    const itemEl = document.createElement('div');
    itemEl.className = `manage-list-item ${isActive ? 'is-active' : ''}`;

    const meta = document.createElement('div');
    meta.className = 'manage-list-meta';

    const nameRow = document.createElement('div');
    nameRow.className = 'manage-list-name-row';

    const nameText = document.createElement('span');
    nameText.className = 'manage-list-name';
    nameText.textContent = list.name;
    nameRow.appendChild(nameText);

    if (list.completed) {
      const badge = document.createElement('span');
      badge.className = 'list-status-badge completed';
      badge.textContent = 'Concluída';
      nameRow.appendChild(badge);
    }

    if (isActive) {
      const activeBadge = document.createElement('span');
      activeBadge.className = 'brand-badge';
      activeBadge.textContent = 'Em uso';
      nameRow.appendChild(activeBadge);
    }

    const details = document.createElement('span');
    details.className = 'manage-list-details';
    details.textContent = `${total} itens (${bought} comprados) • Estimado: ${formatCurrency(totalVal)} • Criada em ${formatDateShort(list.createdAt)}`;

    meta.appendChild(nameRow);
    meta.appendChild(details);

    const actions = document.createElement('div');
    actions.className = 'manage-list-actions';

    if (!isActive) {
      const btnOpen = document.createElement('button');
      btnOpen.type = 'button';
      btnOpen.className = 'btn btn-outline btn-sm';
      btnOpen.textContent = 'Abrir lista';
      btnOpen.addEventListener('click', () => {
        state.activeListId = list.id;
        saveData();
        closeModal('modalManageLists');
        renderApp();
        showToast(`Lista "${list.name}" aberta!`, 'info');
      });
      actions.appendChild(btnOpen);
    }

    if (state.lists.length > 1) {
      const btnDel = document.createElement('button');
      btnDel.type = 'button';
      btnDel.className = 'btn-item-action delete';
      btnDel.title = `Excluir lista "${list.name}"`;
      btnDel.setAttribute('aria-label', `Excluir lista "${list.name}"`);
      btnDel.innerHTML = SVG_ICONS.trash;
      btnDel.addEventListener('click', () => {
        confirmDialog(`Tem certeza que deseja excluir permanentemente a lista "${list.name}"?`, () => {
          state.lists = state.lists.filter(l => l.id !== list.id);
          if (state.activeListId === list.id) {
            state.activeListId = state.lists[0].id;
          }
          saveData();
          renderManageListsModal();
          renderApp();
          showToast(`Lista "${list.name}" removida.`, 'info');
        });
      });
      actions.appendChild(btnDel);
    }

    itemEl.appendChild(meta);
    itemEl.appendChild(actions);
    container.appendChild(itemEl);
  });
}

// ==========================================================================
// MODAIS E NOTIFICAÇÕES (ACESSIBILIDADE & TECLADO)
// ==========================================================================

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  modal.classList.add('open');

  // Foco no primeiro campo interativo do modal
  const focusable = modal.querySelector('input:not([type="hidden"]), select, button:not([data-close-modal])');
  if (focusable) {
    setTimeout(() => focusable.focus(), 50);
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('open');
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay.open').forEach(modal => {
    modal.classList.remove('open');
  });
}

/**
 * Diálogo de confirmação personalizado que substitui confirm() nativo
 */
function confirmDialog(message, onConfirm) {
  const modal = document.getElementById('modalConfirm');
  const msgEl = document.getElementById('modalConfirmMessage');
  const btnOk = document.getElementById('btnConfirmOk');

  if (!modal) {
    // Fallback seguro se modal não existir
    if (window.confirm(message)) onConfirm();
    return;
  }

  if (msgEl) msgEl.textContent = message;
  pendingConfirmAction = onConfirm;

  openModal('modalConfirm');
}

/**
 * Sistema de toasts/notificações integrado ao design
 */
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  let iconSvg = SVG_ICONS.package;
  if (type === 'success') iconSvg = SVG_ICONS.check;
  if (type === 'warning' || type === 'danger') iconSvg = SVG_ICONS.trash;

  toast.innerHTML = `
    <span class="toast-icon" aria-hidden="true">${iconSvg}</span>
    <span class="toast-message">${escapeHtml(message)}</span>
    <button type="button" class="toast-close" aria-label="Fechar notificação">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  `;

  const btnClose = toast.querySelector('.toast-close');
  if (btnClose) {
    btnClose.addEventListener('click', () => {
      dismissToast(toast);
    });
  }

  container.appendChild(toast);

  // Auto-dismiss após 3.2s
  setTimeout(() => {
    dismissToast(toast);
  }, 3200);
}

function dismissToast(toast) {
  if (!toast || !toast.parentNode) return;
  toast.classList.add('hiding');
  setTimeout(() => {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  }, 220);
}

/**
 * Sanitização básica de strings para prevenção contra injeção de HTML
 */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return str.toString()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ==========================================================================
// EVENT LISTENERS GLOBAIS
// ==========================================================================

function setupEventListeners() {
  // Formulário Adicionar Produto
  const addForm = document.getElementById('addProductForm');
  if (addForm) {
    addForm.addEventListener('submit', addProductFromForm);
  }

  // Formulário Editar Produto
  const editForm = document.getElementById('formEditProduct');
  if (editForm) {
    editForm.addEventListener('submit', saveEditedProduct);
  }

  // Formulário Nova Lista
  const newListForm = document.getElementById('formNewList');
  if (newListForm) {
    newListForm.addEventListener('submit', handleCreateNewListSubmit);
  }

  // Formulário Renomear Lista
  const renameForm = document.getElementById('formRenameList');
  if (renameForm) {
    renameForm.addEventListener('submit', handleRenameListSubmit);
  }

  // Formulário Orçamento
  const budgetForm = document.getElementById('formBudget');
  if (budgetForm) {
    budgetForm.addEventListener('submit', handleBudgetSubmit);
  }

  // Botão Remover Orçamento
  const btnRemoveBudget = document.getElementById('btnRemoveBudget');
  if (btnRemoveBudget) {
    btnRemoveBudget.addEventListener('click', () => {
      const activeList = getActiveList();
      activeList.budget = null;
      saveData();
      closeModal('modalBudget');
      renderApp();
      showToast('Orçamento desativado para esta lista.', 'info');
    });
  }

  // Sugestões de nomes no modal Nova Lista
  const suggestionsBox = document.getElementById('newListSuggestions');
  if (suggestionsBox) {
    suggestionsBox.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip-suggestion');
      if (chip) {
        const input = document.getElementById('newListNameInput');
        if (input) {
          input.value = chip.textContent.trim();
          input.focus();
        }
      }
    });
  }

  // Botões de abertura de modal
  const btnNewList = document.getElementById('btnNewList');
  if (btnNewList) {
    btnNewList.addEventListener('click', () => {
      openModal('modalNewList');
    });
  }

  const btnManageLists = document.getElementById('btnManageLists');
  if (btnManageLists) {
    btnManageLists.addEventListener('click', () => {
      renderManageListsModal();
      openModal('modalManageLists');
    });
  }

  const btnManageCreateNew = document.getElementById('btnManageCreateNewList');
  if (btnManageCreateNew) {
    btnManageCreateNew.addEventListener('click', () => {
      closeModal('modalManageLists');
      openModal('modalNewList');
    });
  }

  const btnRenameCurrent = document.getElementById('btnRenameCurrentList');
  if (btnRenameCurrent) {
    btnRenameCurrent.addEventListener('click', () => {
      const activeList = getActiveList();
      const input = document.getElementById('renameListNameInput');
      if (input) input.value = activeList.name;
      openModal('modalRenameList');
    });
  }

  const btnSetBudget = document.getElementById('btnSetBudget');
  const btnOpenBudgetModal = document.getElementById('btnOpenBudgetModal');
  const openBudgetHandler = () => {
    const activeList = getActiveList();
    const input = document.getElementById('budgetModalInput');
    if (input) {
      input.value = activeList.budget ? activeList.budget.toFixed(2).replace('.', ',') : '';
    }
    openModal('modalBudget');
  };

  if (btnSetBudget) btnSetBudget.addEventListener('click', openBudgetHandler);
  if (btnOpenBudgetModal) btnOpenBudgetModal.addEventListener('click', openBudgetHandler);

  // Ações da Lista Ativa
  const btnDuplicate = document.getElementById('btnDuplicateCurrentList');
  if (btnDuplicate) btnDuplicate.addEventListener('click', duplicateCurrentList);

  const btnToggleComplete = document.getElementById('btnToggleListCompletion');
  if (btnToggleComplete) btnToggleComplete.addEventListener('click', toggleListCompletion);

  const btnClearCompleted = document.getElementById('btnClearCompletedItems');
  if (btnClearCompleted) {
    btnClearCompleted.addEventListener('click', () => {
      closeMoreDropdown();
      clearCompletedItems();
    });
  }

  const btnDeleteCurrent = document.getElementById('btnDeleteCurrentList');
  if (btnDeleteCurrent) {
    btnDeleteCurrent.addEventListener('click', () => {
      closeMoreDropdown();
      deleteCurrentList();
    });
  }

  // Dropdown de mais opções
  const btnMoreOptions = document.getElementById('btnMoreListOptions');
  const moreMenu = document.getElementById('moreListDropdownMenu');
  if (btnMoreOptions && moreMenu) {
    btnMoreOptions.addEventListener('click', (e) => {
      e.stopPropagation();
      moreMenu.classList.toggle('show');
    });
  }

  function closeMoreDropdown() {
    if (moreMenu) moreMenu.classList.remove('show');
  }

  document.addEventListener('click', (e) => {
    if (moreMenu && !moreMenu.contains(e.target) && e.target !== btnMoreOptions) {
      closeMoreDropdown();
    }
  });

  // Alternar lista pelo dropdown nativo
  const listSelect = document.getElementById('listSelectDropdown');
  if (listSelect) {
    listSelect.addEventListener('change', (e) => {
      state.activeListId = e.target.value;
      saveData();
      renderApp();
      showToast(`Alternado para a lista "${getActiveList().name}".`, 'info');
    });
  }

  // Pesquisa em tempo real
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      renderApp();
    });
  }

  const btnClearSearch = document.getElementById('btnClearSearch');
  if (btnClearSearch) {
    btnClearSearch.addEventListener('click', () => {
      state.filters.search = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      renderApp();
    });
  }

  // Filtro de Status (Pills)
  const filterPills = document.querySelectorAll('.filter-pill');
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');

      state.filters.status = pill.dataset.status || 'all';
      saveData();
      renderApp();
    });
  });

  // Filtro de Categoria
  const catSelect = document.getElementById('categoryFilterSelect');
  if (catSelect) {
    catSelect.addEventListener('change', (e) => {
      state.filters.category = e.target.value;
      saveData();
      renderApp();
    });
  }

  // Ordenação
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.filters.sortBy = e.target.value;
      saveData();
      renderApp();
    });
  }

  // Agrupar por categoria toggle
  const btnToggleGroup = document.getElementById('btnToggleGroupCategory');
  if (btnToggleGroup) {
    btnToggleGroup.addEventListener('click', () => {
      state.filters.groupBy = !state.filters.groupBy;
      saveData();
      renderApp();
      showToast(state.filters.groupBy ? 'Itens agrupados por categoria.' : 'Modo de lista padrão ativado.', 'info');
    });
  }

  // Botão Limpar Filtros
  const btnReset = document.getElementById('btnResetFilters');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      state.filters.search = '';
      state.filters.status = 'all';
      state.filters.category = 'all';

      if (searchInput) searchInput.value = '';
      filterPills.forEach(p => {
        const isAll = p.dataset.status === 'all';
        p.classList.toggle('active', isAll);
        p.setAttribute('aria-selected', isAll ? 'true' : 'false');
      });

      saveData();
      renderApp();
      showToast('Filtros restaurados para o padrão.', 'info');
    });
  }

  // Fechar modais ao clicar em botões [data-close-modal]
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) modal.classList.remove('open');
    });
  });

  // Fechar modal ao clicar no overlay de fundo
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
      }
    });
  });

  // Botões do Modal de Confirmação
  const btnConfirmCancel = document.getElementById('btnConfirmCancel');
  if (btnConfirmCancel) {
    btnConfirmCancel.addEventListener('click', () => {
      pendingConfirmAction = null;
      closeModal('modalConfirm');
    });
  }

  const btnConfirmOk = document.getElementById('btnConfirmOk');
  if (btnConfirmOk) {
    btnConfirmOk.addEventListener('click', () => {
      if (typeof pendingConfirmAction === 'function') {
        const action = pendingConfirmAction;
        pendingConfirmAction = null;
        closeModal('modalConfirm');
        action();
      } else {
        closeModal('modalConfirm');
      }
    });
  }

  // Navegação por teclado: Tecla Escape fecha modais e menus
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMoreDropdown();
    }
  });

  // Formatação amigável de campos de preço
  const priceInputs = document.querySelectorAll('.price-input');
  priceInputs.forEach(input => {
    input.addEventListener('blur', (e) => {
      const val = parsePriceInput(e.target.value);
      if (val !== null && val > 0) {
        e.target.value = val.toFixed(2).replace('.', ',');
      }
    });
  });
}

// Inicia a aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', initApp);
