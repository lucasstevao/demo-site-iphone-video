<!DOCTYPE html>
<html lang="pt-BR" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <!-- Camada de privacidade: impede que o painel apareça no Google -->
  <meta name="robots" content="noindex, nofollow" />
  <title>Painel AURA — Gestão de Estoque</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif']
          }
        }
      }
    };
  </script>

  <style>
    :root { color-scheme: dark; }
    body {
      background-color: #050507;
      color: #F5F5F7;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .panel-card {
      background: linear-gradient(180deg, #131317 0%, #0D0D10 100%);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
  </style>
</head>
<body class="min-h-screen bg-[#050507] text-[#F5F5F7] selection:bg-emerald-500/30">

  <!-- ========================================================================
       TELA DE CARREGAMENTO INICIAL
       ======================================================================== -->
  <div id="loading-screen" class="min-h-screen flex flex-col items-center justify-center p-6 text-center">
    <div class="w-11 h-11 rounded-full bg-white text-black font-bold text-base flex items-center justify-center mb-4 animate-pulse">A</div>
    <p class="text-sm text-zinc-400">Verificando conexão segura...</p>
  </div>

  <!-- ========================================================================
       TELA 1: PRIMEIRO ACESSO (CRIAR SENHA DA LOJA)
       ======================================================================== -->
  <section id="setup-screen" class="hidden min-h-screen flex items-center justify-center p-4 sm:p-6">
    <div class="w-full max-w-md panel-card rounded-3xl p-6 sm:p-8 shadow-2xl">
      <div class="flex items-center gap-3 mb-6">
        <span class="w-9 h-9 rounded-full bg-white text-black font-bold text-sm flex items-center justify-center">A</span>
        <div>
          <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">Primeiro Acesso</span>
          <h1 class="text-lg font-bold text-white leading-tight">Crie a senha da sua loja</h1>
        </div>
      </div>

      <p class="text-xs text-zinc-400 leading-relaxed mb-6">
        Esta senha será criptografada (SHA-256) direto no servidor da sua planilha. Apenas você terá acesso ao estoque da loja.
      </p>

      <form id="setup-form" class="space-y-4">
        <div>
          <label for="setup-pass" class="block text-xs font-medium text-zinc-300 mb-1.5">Nova senha (mín. 6 caracteres)</label>
          <input id="setup-pass" type="password" required minlength="6" autocomplete="new-password" placeholder="••••••••" class="w-full bg-[#18181D] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400" />
        </div>
        <div>
          <label for="setup-pass-confirm" class="block text-xs font-medium text-zinc-300 mb-1.5">Confirmar senha</label>
          <input id="setup-pass-confirm" type="password" required minlength="6" autocomplete="new-password" placeholder="••••••••" class="w-full bg-[#18181D] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400" />
        </div>

        <div id="setup-error" class="hidden p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-200"></div>

        <button id="setup-submit-btn" type="submit" class="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-sm transition-all shadow-lg shadow-emerald-500/20">
          Salvar Senha e Entrar
        </button>
      </form>
    </div>
  </section>

  <!-- ========================================================================
       TELA 2: LOGIN SEGURO
       ======================================================================== -->
  <section id="login-screen" class="hidden min-h-screen flex items-center justify-center p-4 sm:p-6">
    <div class="w-full max-w-md panel-card rounded-3xl p-6 sm:p-8 shadow-2xl">
      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center gap-3">
          <span class="w-9 h-9 rounded-full bg-white text-black font-bold text-sm flex items-center justify-center">A</span>
          <div>
            <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Área Restrita</span>
            <h1 class="text-lg font-bold text-white leading-tight">Painel AURA</h1>
          </div>
        </div>
        <span id="demo-badge-login" class="hidden px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-semibold text-amber-300">Modo Demo</span>
      </div>

      <form id="login-form" class="space-y-4">
        <div>
          <label for="login-pass" class="block text-xs font-medium text-zinc-300 mb-1.5">Senha de administrador</label>
          <input id="login-pass" type="password" required autocomplete="current-password" placeholder="Digite sua senha" class="w-full bg-[#18181D] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/30" />
        </div>

        <div id="login-error" class="hidden p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-200"></div>

        <button id="login-submit-btn" type="submit" class="w-full py-3.5 rounded-2xl bg-white hover:bg-zinc-200 text-black font-bold text-sm transition-all">
          Entrar no Painel
        </button>
      </form>

      <p class="mt-5 text-[11px] text-zinc-500 text-center leading-relaxed">
        Protegido contra força bruta (bloqueio automático após 5 tentativas). Esqueceu a senha? Use o menu <strong class="text-zinc-400">🔐 AURA Estoque</strong> na sua planilha.
      </p>
    </div>
  </section>

  <!-- ========================================================================
       TELA 3: DASHBOARD DE GESTÃO DE ESTOQUE
       ======================================================================== -->
  <div id="dashboard-screen" class="hidden min-h-screen flex flex-col">
    <!-- Barra Superior -->
    <header class="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/[0.08]">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-full bg-white text-black font-bold text-xs flex items-center justify-center">A</span>
          <div>
            <span class="text-xs sm:text-sm font-bold tracking-[0.18em] text-white">AURA ADMIN</span>
            <span id="connection-pill" class="ml-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Ao Vivo</span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <a href="./index.html" target="_blank" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-zinc-200 transition-colors">
            Ver Loja ↗
          </a>
          <button id="open-pass-modal-btn" type="button" class="px-3 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-zinc-200 transition-colors">
            Senha
          </button>
          <button id="logout-btn" type="button" class="px-3 py-2 rounded-full bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-xs font-medium text-rose-200 transition-colors">
            Sair
          </button>
        </div>
      </div>
    </header>

    <!-- Conteúdo Principal -->
    <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <!-- Banner informativo quando rodando em Modo Demo (sem URL configurada ainda) -->
      <div id="demo-banner" class="hidden mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="text-xs text-amber-200 leading-relaxed">
          <strong class="text-amber-100">Modo Demonstração Local:</strong> a constante <code class="px-1.5 py-0.5 rounded bg-black/40">INVENTORY_API_URL</code> ainda está vazia. Suas alterações funcionam agora para teste neste navegador; cole a URL do Google Apps Script para sincronizar com a planilha real.
        </div>
      </div>

      <!-- KPIs Rápidos -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <div class="panel-card rounded-2xl p-4">
          <span class="text-[11px] text-zinc-400 uppercase tracking-wider">Disponíveis</span>
          <div id="kpi-available" class="mt-1 text-2xl sm:text-3xl font-bold text-emerald-400">0</div>
        </div>
        <div class="panel-card rounded-2xl p-4">
          <span class="text-[11px] text-zinc-400 uppercase tracking-wider">Vendidos</span>
          <div id="kpi-sold" class="mt-1 text-2xl sm:text-3xl font-bold text-zinc-400">0</div>
        </div>
        <div class="panel-card rounded-2xl p-4 col-span-2">
          <span class="text-[11px] text-zinc-400 uppercase tracking-wider">Valor em Estoque Disponível (Pix)</span>
          <div id="kpi-total-value" class="mt-1 text-2xl sm:text-3xl font-bold text-white">R$ 0</div>
        </div>
      </div>

      <!-- Barra de Ações: Filtros + Botão Novo Aparelho -->
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
        <div class="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <button type="button" data-tab="all" class="tab-btn px-4 py-2 rounded-full text-xs font-semibold bg-white text-black transition-all">Todos</button>
          <button type="button" data-tab="Disponível" class="tab-btn px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.06] text-zinc-300 border border-white/10 transition-all">Disponíveis</button>
          <button type="button" data-tab="Vendido" class="tab-btn px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.06] text-zinc-300 border border-white/10 transition-all">Vendidos</button>
        </div>

        <div class="flex items-center gap-2">
          <input id="search-input" type="search" placeholder="Buscar modelo, cor ou SKU..." class="flex-1 sm:w-56 bg-[#131317] border border-white/10 rounded-full px-4 py-2.5 text-xs text-white focus:outline-none focus:border-white/30" />
          <button id="add-item-btn" type="button" class="shrink-0 px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold transition-all shadow-lg shadow-emerald-500/20">
            + Novo iPhone
          </button>
        </div>
      </div>

      <!-- Lista de Aparelhos -->
      <div id="inventory-list" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <!-- Renderizado via JS -->
      </div>
    </main>
  </div>

  <!-- ========================================================================
       MODAL: CADASTRAR / EDITAR SEMINOVO
       ======================================================================== -->
  <div id="item-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-md">
    <div class="w-full max-w-lg max-h-[90vh] overflow-y-auto panel-card rounded-3xl p-6 shadow-2xl">
      <div class="flex items-center justify-between mb-5">
        <h2 id="item-modal-title" class="text-lg font-bold text-white">Novo Seminovo</h2>
        <button id="close-item-modal-btn" type="button" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs flex items-center justify-center">✕</button>
      </div>

      <form id="item-form" class="space-y-4">
        <input type="hidden" id="f-id" />

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label for="f-model" class="block text-[11px] text-zinc-400 mb-1">Modelo</label>
            <select id="f-model" required class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white">
              <option value="16 Pro Max">iPhone 16 Pro Max</option>
              <option value="16 Pro">iPhone 16 Pro</option>
              <option value="16">iPhone 16</option>
              <option value="15 Pro Max">iPhone 15 Pro Max</option>
              <option value="15 Pro">iPhone 15 Pro</option>
              <option value="15">iPhone 15</option>
              <option value="14 Pro Max">iPhone 14 Pro Max</option>
              <option value="14 Pro">iPhone 14 Pro</option>
              <option value="13">iPhone 13</option>
              <option value="12">iPhone 12</option>
            </select>
          </div>
          <div>
            <label for="f-storage" class="block text-[11px] text-zinc-400 mb-1">Armazenamento</label>
            <select id="f-storage" required class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white">
              <option value="128 GB">128 GB</option>
              <option value="256 GB" selected>256 GB</option>
              <option value="512 GB">512 GB</option>
              <option value="1 TB">1 TB</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label for="f-color" class="block text-[11px] text-zinc-400 mb-1">Cor</label>
            <input id="f-color" type="text" required placeholder="Ex: Titânio Deserto" class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white" />
          </div>
          <div>
            <label for="f-color-hex" class="block text-[11px] text-zinc-400 mb-1">Tom visual do aparelho</label>
            <div class="flex items-center gap-2">
              <input id="f-color-hex" type="color" value="#C6A78C" class="w-11 h-10 rounded-lg bg-transparent border border-white/15 cursor-pointer" />
              <div class="flex gap-1.5 flex-wrap">
                <button type="button" onclick="setColorPreset('Titânio Deserto','#C6A78C')" class="w-6 h-6 rounded-full border border-white/25" style="background:#C6A78C" title="Titânio Deserto"></button>
                <button type="button" onclick="setColorPreset('Titânio Natural','#A8A49B')" class="w-6 h-6 rounded-full border border-white/25" style="background:#A8A49B" title="Titânio Natural"></button>
                <button type="button" onclick="setColorPreset('Titânio Preto','#222226')" class="w-6 h-6 rounded-full border border-white/25" style="background:#222226" title="Titânio Preto"></button>
                <button type="button" onclick="setColorPreset('Titânio Branco','#E5E5E7')" class="w-6 h-6 rounded-full border border-white/25" style="background:#E5E5E7" title="Titânio Branco"></button>
                <button type="button" onclick="setColorPreset('Titânio Vinho','#6E2634')" class="w-6 h-6 rounded-full border border-white/25" style="background:#6E2634" title="Titânio Vinho"></button>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          <div>
            <label for="f-battery" class="block text-[11px] text-zinc-400 mb-1">Bateria (%)</label>
            <input id="f-battery" type="number" min="70" max="100" required value="95" class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white" />
          </div>
          <div>
            <label for="f-condition" class="block text-[11px] text-zinc-400 mb-1">Estado Estético</label>
            <select id="f-condition" required class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white">
              <option value="Como Novo">Como Novo</option>
              <option value="Excelente">Excelente</option>
              <option value="Bom">Bom</option>
            </select>
          </div>
          <div class="col-span-2 sm:col-span-1">
            <label for="f-status" class="block text-[11px] text-zinc-400 mb-1">Status</label>
            <select id="f-status" required class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white">
              <option value="Disponível">Disponível</option>
              <option value="Vendido">Vendido</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3.5">
          <div>
            <label for="f-pix" class="block text-[11px] text-zinc-400 mb-1">Preço Pix (R$)</label>
            <input id="f-pix" type="number" min="500" step="10" required placeholder="6490" class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white" />
          </div>
          <div>
            <label for="f-card" class="block text-[11px] text-zinc-400 mb-1">Total 12x Cartão (R$)</label>
            <input id="f-card" type="number" min="500" step="10" required placeholder="7190" class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white" />
          </div>
        </div>

        <div>
          <label for="f-sku" class="block text-[11px] text-zinc-400 mb-1">Código Interno / SKU (opcional)</label>
          <input id="f-sku" type="text" placeholder="Ex: AUR-16PM-256-07" class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white" />
        </div>

        <div>
          <label for="f-details" class="block text-[11px] text-zinc-400 mb-1">Detalhes & Avarias (exibido no card)</label>
          <textarea id="f-details" rows="3" required placeholder="Sem detalhes de uso, tela e carcaça impecáveis..." class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white"></textarea>
        </div>

        <button id="save-item-btn" type="submit" class="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-sm transition-all">
          Salvar no Estoque
        </button>
      </form>
    </div>
  </div>

  <!-- ========================================================================
       MODAL: ALTERAR SENHA
       ======================================================================== -->
  <div id="pass-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-md">
    <div class="w-full max-w-sm panel-card rounded-3xl p-6 shadow-2xl">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-base font-bold text-white">Alterar Senha</h2>
        <button id="close-pass-modal-btn" type="button" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs flex items-center justify-center">✕</button>
      </div>
      <form id="pass-form" class="space-y-3.5">
        <div>
          <label for="p-current" class="block text-[11px] text-zinc-400 mb-1">Senha atual</label>
          <input id="p-current" type="password" required class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white" />
        </div>
        <div>
          <label for="p-new" class="block text-[11px] text-zinc-400 mb-1">Nova senha (mín. 6 caracteres)</label>
          <input id="p-new" type="password" required minlength="6" class="w-full bg-[#18181D] border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white" />
        </div>
        <div id="pass-error" class="hidden p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-200"></div>
        <button id="save-pass-btn" type="submit" class="w-full py-3 rounded-xl bg-white hover:bg-zinc-200 text-black font-bold text-xs transition-all">
          Atualizar Senha
        </button>
      </form>
    </div>
  </div>

  <!-- ========================================================================
       MODAL DE CONFIRMAÇÃO DE EXCLUSÃO (SEM confirm() NATIVO)
       ======================================================================== -->
  <div id="delete-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/80 backdrop-blur-md">
    <div class="w-full max-w-sm panel-card rounded-3xl p-6 text-center shadow-2xl">
      <h3 class="text-base font-bold text-white">Remover aparelho?</h3>
      <p id="delete-modal-text" class="mt-2 text-xs text-zinc-400">Esta ação removerá o registro da planilha permanentemente.</p>
      <div class="mt-5 grid grid-cols-2 gap-2.5">
        <button id="cancel-delete-btn" type="button" class="py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-white">Cancelar</button>
        <button id="confirm-delete-btn" type="button" class="py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-xs font-bold text-white">Remover</button>
      </div>
    </div>
  </div>

  <!-- TOAST -->
  <div id="toast" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] px-5 py-3 rounded-full bg-white text-black text-xs font-semibold shadow-2xl opacity-0 pointer-events-none transition-all duration-300 translate-y-4">
    Aviso
  </div>

  <script>
    /* ========================================================================
       CONFIGURAÇÃO DA API (COLE AQUI A URL DO GOOGLE APPS SCRIPT /exec)
       Enquanto ficar vazia (''), o painel roda em Modo Demonstração Local.
       ======================================================================== */
    const INVENTORY_API_URL = '';

    const IS_DEMO_MODE = !INVENTORY_API_URL;
    let sessionToken = sessionStorage.getItem('aura_admin_token') || '';
    let allItems = [];
    let currentTab = 'all';
    let pendingDeleteId = null;

    const DEMO_DEFAULT_ITEMS = [
      {
        id: 'sem-1', sku: 'AUR-16PM-256-01', model: '16 Pro Max', name: 'iPhone 16 Pro Max',
        storage: '256 GB', color: 'Titânio Deserto', colorHex: '#C6A78C', battery: 98,
        condition: 'Como Novo', details: 'Sem detalhes de uso, caixa original e cabo USB-C.',
        pixPrice: 7490, cardPrice: 8290, status: 'Disponível'
      },
      {
        id: 'sem-2', sku: 'AUR-15PM-256-02', model: '15 Pro Max', name: 'iPhone 15 Pro Max',
        storage: '256 GB', color: 'Titânio Natural', colorHex: '#A8A49B', battery: 94,
        condition: 'Como Novo', details: 'Sem riscos na tela ou aro em titânio.',
        pixPrice: 6190, cardPrice: 6850, status: 'Disponível'
      },
      {
        id: 'sem-3', sku: 'AUR-14P-256-04', model: '14 Pro', name: 'iPhone 14 Pro',
        storage: '256 GB', color: 'Roxo Profundo', colorHex: '#4E3E59', battery: 88,
        condition: 'Excelente', details: 'Micro risco imperceptível na lateral inferior.',
        pixPrice: 4190, cardPrice: 4650, status: 'Vendido'
      }
    ];

    const formatBRL = (v) =>
      Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-4');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-4');
        el.classList.remove('opacity-100', 'translate-y-0');
      }, 2800);
    }

    function showScreen(id) {
      ['loading-screen', 'setup-screen', 'login-screen', 'dashboard-screen'].forEach((s) => {
        document.getElementById(s).classList.add('hidden');
      });
      document.getElementById(id).classList.remove('hidden');
    }

    /* ========================================================================
       COMUNICAÇÃO COM GOOGLE APPS SCRIPT (text/plain evita preflight CORS)
       ======================================================================== */
    async function apiGet(action) {
      const url = `${INVENTORY_API_URL}?action=${encodeURIComponent(action)}&_=${Date.now()}`;
      const res = await fetch(url, { method: 'GET' });
      return res.json();
    }

    async function apiPost(payload) {
      const res = await fetch(INVENTORY_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return res.json();
    }

    /* ========================================================================
       MODO DEMONSTRAÇÃO LOCAL (PARA TESTAR ANTES DE COLAR A URL DA PLANILHA)
       ======================================================================== */
    function loadDemoItems() {
      try {
        const saved = localStorage.getItem('aura_demo_inventory');
        return saved ? JSON.parse(saved) : [...DEMO_DEFAULT_ITEMS];
      } catch (_) {
        return [...DEMO_DEFAULT_ITEMS];
      }
    }

    function saveDemoItems(items) {
      try { localStorage.setItem('aura_demo_inventory', JSON.stringify(items)); } catch (_) {}
    }

    /* ========================================================================
       FLUXO DE INICIALIZAÇÃO E AUTENTICAÇÃO
       ======================================================================== */
    async function bootAdmin() {
      if (IS_DEMO_MODE) {
        document.getElementById('demo-badge-login').classList.remove('hidden');
        document.getElementById('demo-banner').classList.remove('hidden');
        document.getElementById('connection-pill').textContent = 'Demo Local';
        document.getElementById('connection-pill').className =
          'ml-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30';

        const demoPass = localStorage.getItem('aura_demo_pass');
        if (!demoPass) {
          showScreen('setup-screen');
          return;
        }
        if (sessionToken === 'demo-ok') {
          allItems = loadDemoItems();
          renderDashboard();
          showScreen('dashboard-screen');
          return;
        }
        showScreen('login-screen');
        return;
      }

      try {
        const status = await apiGet('check_status');
        if (status.needsSetup) {
          showScreen('setup-screen');
          return;
        }

        if (sessionToken) {
          const res = await apiPost({ action: 'list_all', token: sessionToken });
          if (res.ok) {
            allItems = res.items || [];
            renderDashboard();
            showScreen('dashboard-screen');
            return;
          }
          sessionStorage.removeItem('aura_admin_token');
          sessionToken = '';
        }

        showScreen('login-screen');
      } catch (err) {
        showScreen('login-screen');
        const errBox = document.getElementById('login-error');
        errBox.textContent = 'Não foi possível conectar à API da planilha. Verifique a URL configurada.';
        errBox.classList.remove('hidden');
      }
    }

    // 1. Formulário de Primeiro Acesso (Criar Senha)
    document.getElementById('setup-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const p1 = document.getElementById('setup-pass').value.trim();
      const p2 = document.getElementById('setup-pass-confirm').value.trim();
      const errBox = document.getElementById('setup-error');
      const btn = document.getElementById('setup-submit-btn');

      if (p1 !== p2) {
        errBox.textContent = 'As senhas não coincidem.';
        errBox.classList.remove('hidden');
        return;
      }

      errBox.classList.add('hidden');
      btn.disabled = true;
      btn.textContent = 'Configurando...';

      try {
        if (IS_DEMO_MODE) {
          localStorage.setItem('aura_demo_pass', p1);
          sessionToken = 'demo-ok';
          sessionStorage.setItem('aura_admin_token', sessionToken);
          allItems = loadDemoItems();
          renderDashboard();
          showScreen('dashboard-screen');
          showToast('Senha criada! Bem-vindo ao Painel AURA.');
          return;
        }

        const res = await apiPost({ action: 'setup_password', password: p1 });
        if (!res.ok) {
          errBox.textContent = res.error || 'Erro ao criar senha.';
          errBox.classList.remove('hidden');
          return;
        }

        sessionToken = res.token;
        sessionStorage.setItem('aura_admin_token', sessionToken);
        allItems = res.items || [];
        renderDashboard();
        showScreen('dashboard-screen');
        showToast('Senha criptografada no servidor! Painel liberado.');
      } catch (_) {
        errBox.textContent = 'Falha de conexão com o servidor.';
        errBox.classList.remove('hidden');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Salvar Senha e Entrar';
      }
    });

    // 2. Formulário de Login
    document.getElementById('login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const pass = document.getElementById('login-pass').value.trim();
      const errBox = document.getElementById('login-error');
      const btn = document.getElementById('login-submit-btn');

      errBox.classList.add('hidden');
      btn.disabled = true;
      btn.textContent = 'Verificando...';

      try {
        if (IS_DEMO_MODE) {
          if (pass !== localStorage.getItem('aura_demo_pass')) {
            errBox.textContent = 'Senha incorreta.';
            errBox.classList.remove('hidden');
            return;
          }
          sessionToken = 'demo-ok';
          sessionStorage.setItem('aura_admin_token', sessionToken);
          allItems = loadDemoItems();
          renderDashboard();
          showScreen('dashboard-screen');
          return;
        }

        const res = await apiPost({ action: 'login', password: pass });
        if (!res.ok) {
          errBox.textContent = res.error || 'Acesso negado.';
          errBox.classList.remove('hidden');
          return;
        }

        sessionToken = res.token;
        sessionStorage.setItem('aura_admin_token', sessionToken);
        allItems = res.items || [];
        document.getElementById('login-pass').value = '';
        renderDashboard();
        showScreen('dashboard-screen');
      } catch (_) {
        errBox.textContent = 'Erro de conexão com o servidor.';
        errBox.classList.remove('hidden');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Entrar no Painel';
      }
    });

    // Logout
    document.getElementById('logout-btn').addEventListener('click', async () => {
      if (!IS_DEMO_MODE && sessionToken) {
        try { await apiPost({ action: 'logout', token: sessionToken }); } catch (_) {}
      }
      sessionToken = '';
      sessionStorage.removeItem('aura_admin_token');
      showScreen('login-screen');
      showToast('Sessão encerrada com segurança.');
    });

    /* ========================================================================
       RENDERIZAÇÃO DO DASHBOARD
       ======================================================================== */
    function renderDashboard() {
      const available = allItems.filter((x) => x.status !== 'Vendido');
      const sold = allItems.filter((x) => x.status === 'Vendido');
      const totalVal = available.reduce((s, x) => s + Number(x.pixPrice || 0), 0);

      document.getElementById('kpi-available').textContent = available.length;
      document.getElementById('kpi-sold').textContent = sold.length;
      document.getElementById('kpi-total-value').textContent = formatBRL(totalVal);

      const q = (document.getElementById('search-input').value || '').toLowerCase().trim();
      const filtered = allItems.filter((item) => {
        if (currentTab !== 'all' && item.status !== currentTab) return false;
        if (q) {
          const hay = `${item.name} ${item.color} ${item.storage} ${item.sku}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const list = document.getElementById('inventory-list');
      if (filtered.length === 0) {
        list.innerHTML = `
          <div class="col-span-full panel-card rounded-3xl p-10 text-center text-zinc-400 text-sm">
            Nenhum aparelho encontrado nesta lista.
          </div>
        `;
        return;
      }

      list.innerHTML = filtered.map((item) => {
        const isSold = item.status === 'Vendido';
        return `
          <article class="panel-card rounded-3xl p-5 flex flex-col justify-between ${isSold ? 'opacity-65' : ''}">
            <div>
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-center gap-2.5">
                  <span class="w-4 h-4 rounded-full border border-white/25 shrink-0" style="background:${item.colorHex || '#252529'}"></span>
                  <div>
                    <h3 class="text-sm font-bold text-white leading-tight">${item.name} ${item.storage}</h3>
                    <p class="text-[11px] text-zinc-400">${item.color} • Bateria ${item.battery}% • ${item.condition}</p>
                  </div>
                </div>
                <span class="px-2.5 py-1 rounded-full text-[10px] font-semibold border ${isSold ? 'bg-zinc-800 text-zinc-400 border-white/10' : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'}">
                  ${item.status}
                </span>
              </div>

              <p class="mt-3 text-xs text-zinc-400 line-clamp-2">${item.details}</p>

              <div class="mt-4 pt-3 border-t border-white/[0.07] flex items-baseline justify-between">
                <div>
                  <span class="text-[10px] text-emerald-400 uppercase font-semibold">Pix</span>
                  <div class="text-lg font-bold text-white">${formatBRL(item.pixPrice)}</div>
                </div>
                <div class="text-right text-[11px] text-zinc-500">
                  <div>12x ${formatBRL(Math.round((item.cardPrice || item.pixPrice) / 12))}</div>
                  <div class="text-[10px] text-zinc-600">${item.sku || ''}</div>
                </div>
              </div>
            </div>

            <div class="mt-4 flex flex-col gap-2">
              <button type="button" onclick="toggleStatus('${item.id}', '${isSold ? 'Disponível' : 'Vendido'}')" class="w-full py-2.5 rounded-xl text-xs font-bold transition-all ${isSold ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30' : 'bg-white text-black hover:bg-zinc-200'}">
                ${isSold ? '↩ Voltar para Disponível' : '✓ Marcar como Vendido'}
              </button>
              <div class="grid grid-cols-2 gap-2">
                <button type="button" onclick="openEditModal('${item.id}')" class="py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs text-zinc-200">Editar</button>
                <button type="button" onclick="askDelete('${item.id}')" class="py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-xs text-rose-300">Remover</button>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    // Tabs & Busca
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentTab = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach((b) => {
          b.className = 'tab-btn px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.06] text-zinc-300 border border-white/10 transition-all';
        });
        btn.className = 'tab-btn px-4 py-2 rounded-full text-xs font-semibold bg-white text-black transition-all';
        renderDashboard();
      });
    });

    document.getElementById('search-input').addEventListener('input', renderDashboard);

    /* ========================================================================
       AÇÕES CRUD (DAR BAIXA, CADASTRAR, EDITAR, REMOVER)
       ======================================================================== */
    async function toggleStatus(id, newStatus) {
      if (IS_DEMO_MODE) {
        allItems = allItems.map((x) => (x.id === id ? { ...x, status: newStatus } : x));
        saveDemoItems(allItems);
        renderDashboard();
        showToast(newStatus === 'Vendido' ? 'Marcado como Vendido (saiu da vitrine).' : 'Voltou para Disponível.');
        return;
      }

      showToast('Atualizando estoque...');
      try {
        const res = await apiPost({ action: 'toggle_status', token: sessionToken, id, status: newStatus });
        if (res.unauthorized) { showScreen('login-screen'); return; }
        if (res.ok) {
          allItems = res.items || allItems;
          renderDashboard();
          showToast(newStatus === 'Vendido' ? 'Vendido! Removido da vitrine.' : 'Disponível novamente no site.');
        }
      } catch (_) {
        showToast('Erro ao atualizar status.');
      }
    }

    function setColorPreset(name, hex) {
      document.getElementById('f-color').value = name;
      document.getElementById('f-color-hex').value = hex;
    }

    function openItemModal() {
      document.getElementById('item-modal').classList.remove('hidden');
      document.getElementById('item-modal').classList.add('flex');
    }

    function closeItemModal() {
      document.getElementById('item-modal').classList.add('hidden');
      document.getElementById('item-modal').classList.remove('flex');
    }

    document.getElementById('add-item-btn').addEventListener('click', () => {
      document.getElementById('item-modal-title').textContent = 'Novo Seminovo';
      document.getElementById('item-form').reset();
      document.getElementById('f-id').value = '';
      document.getElementById('f-color-hex').value = '#C6A78C';
      document.getElementById('f-battery').value = 95;
      openItemModal();
    });

    function openEditModal(id) {
      const item = allItems.find((x) => x.id === id);
      if (!item) return;
      document.getElementById('item-modal-title').textContent = 'Editar Seminovo';
      document.getElementById('f-id').value = item.id;
      document.getElementById('f-model').value = item.model;
      document.getElementById('f-storage').value = item.storage;
      document.getElementById('f-color').value = item.color;
      document.getElementById('f-color-hex').value = item.colorHex || '#252529';
      document.getElementById('f-battery').value = item.battery;
      document.getElementById('f-condition').value = item.condition;
      document.getElementById('f-status').value = item.status;
      document.getElementById('f-pix').value = item.pixPrice;
      document.getElementById('f-card').value = item.cardPrice;
      document.getElementById('f-sku').value = item.sku || '';
      document.getElementById('f-details').value = item.details || '';
      openItemModal();
    }

    document.getElementById('close-item-modal-btn').addEventListener('click', closeItemModal);

    // Preenche sugestão de preço cartão (+11%) ao digitar Pix
    document.getElementById('f-pix').addEventListener('input', (e) => {
      const pix = Number(e.target.value);
      const cardEl = document.getElementById('f-card');
      if (pix > 0 && !cardEl.dataset.edited) {
        cardEl.value = Math.round((pix * 1.11) / 10) * 10;
      }
    });

    document.getElementById('item-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('save-item-btn');
      btn.disabled = true;
      btn.textContent = 'Salvando...';

      const model = document.getElementById('f-model').value;
      const item = {
        id: document.getElementById('f-id').value || ('sem-' + Date.now()),
        sku: document.getElementById('f-sku').value.trim() || ('AUR-' + Date.now().toString().slice(-5)),
        model,
        name: 'iPhone ' + model,
        storage: document.getElementById('f-storage').value,
        color: document.getElementById('f-color').value.trim(),
        colorHex: document.getElementById('f-color-hex').value,
        battery: Number(document.getElementById('f-battery').value),
        condition: document.getElementById('f-condition').value,
        status: document.getElementById('f-status').value,
        pixPrice: Number(document.getElementById('f-pix').value),
        cardPrice: Number(document.getElementById('f-card').value),
        details: document.getElementById('f-details').value.trim()
      };

      try {
        if (IS_DEMO_MODE) {
          const exists = allItems.some((x) => x.id === item.id);
          allItems = exists ? allItems.map((x) => (x.id === item.id ? item : x)) : [item, ...allItems];
          saveDemoItems(allItems);
          renderDashboard();
          closeItemModal();
          showToast('Aparelho salvo no estoque!');
          return;
        }

        const res = await apiPost({ action: 'save_item', token: sessionToken, item });
        if (res.unauthorized) { closeItemModal(); showScreen('login-screen'); return; }
        if (res.ok) {
          allItems = res.items || allItems;
          renderDashboard();
          closeItemModal();
          showToast('Estoque atualizado na planilha!');
        }
      } catch (_) {
        showToast('Erro ao salvar aparelho.');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Salvar no Estoque';
      }
    });

    // Remoção com modal customizado
    function askDelete(id) {
      const item = allItems.find((x) => x.id === id);
      if (!item) return;
      pendingDeleteId = id;
      document.getElementById('delete-modal-text').textContent =
        `Deseja remover "${item.name} ${item.storage} (${item.color})" permanentemente?`;
      document.getElementById('delete-modal').classList.remove('hidden');
      document.getElementById('delete-modal').classList.add('flex');
    }

    function closeDeleteModal() {
      pendingDeleteId = null;
      document.getElementById('delete-modal').classList.add('hidden');
      document.getElementById('delete-modal').classList.remove('flex');
    }

    document.getElementById('cancel-delete-btn').addEventListener('click', closeDeleteModal);
    document.getElementById('confirm-delete-btn').addEventListener('click', async () => {
      if (!pendingDeleteId) return;
      const id = pendingDeleteId;
      closeDeleteModal();

      if (IS_DEMO_MODE) {
        allItems = allItems.filter((x) => x.id !== id);
        saveDemoItems(allItems);
        renderDashboard();
        showToast('Aparelho removido.');
        return;
      }

      try {
        const res = await apiPost({ action: 'delete_item', token: sessionToken, id });
        if (res.unauthorized) { showScreen('login-screen'); return; }
        if (res.ok) {
          allItems = res.items || allItems;
          renderDashboard();
          showToast('Removido da planilha.');
        }
      } catch (_) {
        showToast('Erro ao remover aparelho.');
      }
    });

    // Modal Alterar Senha
    const passModal = document.getElementById('pass-modal');
    document.getElementById('open-pass-modal-btn').addEventListener('click', () => {
      document.getElementById('pass-form').reset();
      document.getElementById('pass-error').classList.add('hidden');
      passModal.classList.remove('hidden');
      passModal.classList.add('flex');
    });
    document.getElementById('close-pass-modal-btn').addEventListener('click', () => {
      passModal.classList.add('hidden');
      passModal.classList.remove('flex');
    });

    document.getElementById('pass-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const currentPassword = document.getElementById('p-current').value.trim();
      const newPassword = document.getElementById('p-new').value.trim();
      const errBox = document.getElementById('pass-error');
      errBox.classList.add('hidden');

      if (IS_DEMO_MODE) {
        if (currentPassword !== localStorage.getItem('aura_demo_pass')) {
          errBox.textContent = 'Senha atual incorreta.';
          errBox.classList.remove('hidden');
          return;
        }
        localStorage.setItem('aura_demo_pass', newPassword);
        passModal.classList.add('hidden');
        passModal.classList.remove('flex');
        showToast('Senha alterada com sucesso!');
        return;
      }

      try {
        const res = await apiPost({
          action: 'change_password',
          token: sessionToken,
          currentPassword,
          newPassword
        });
        if (!res.ok) {
          errBox.textContent = res.error || 'Erro ao alterar senha.';
          errBox.classList.remove('hidden');
          return;
        }
        passModal.classList.add('hidden');
        passModal.classList.remove('flex');
        showToast('Senha alterada com segurança!');
      } catch (_) {
        errBox.textContent = 'Erro de conexão.';
        errBox.classList.remove('hidden');
      }
    });

    window.onload = bootAdmin;
  </script>
</body>
</html>
