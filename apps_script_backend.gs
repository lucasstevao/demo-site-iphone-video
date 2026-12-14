/**
 * AURA — Google Apps Script Backend Completo (v2)
 * Suporta: Seminovos + Lacrados (Novos) + Tabela Trade-In por Loja + Autenticação SHA-256
 *
 * Como publicar:
 * 1. Abra sua Planilha Google → Extensões → Apps Script
 * 2. Cole este código, salve e clique em Implantar → Nova implantação → App da Web
 * 3. Executar como: Eu | Quem pode acessar: Qualquer pessoa
 * 4. Cole a URL gerada na constante INVENTORY_API_URL em index.html e admin.html
 */

const SHEET_SEMINOVOS = 'Seminovos';
const SHEET_LACRADOS = 'Lacrados';
const PROP_PASS_HASH = 'AURA_ADMIN_PASS_HASH';
const PROP_TOKENS = 'AURA_ADMIN_TOKENS';
const PROP_TRADEIN = 'AURA_TRADEIN_CONFIG_JSON';
const PROP_RESET_OTP = 'AURA_RESET_OTP_JSON';

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('AURA Admin')
    .addItem('Resetar Senha do Painel Admin', 'resetAdminPasswordFromSheet')
    .addToUi();
}

function resetAdminPasswordFromSheet() {
  const props = PropertiesService.getScriptProperties();
  props.deleteProperty(PROP_PASS_HASH);
  props.deleteProperty(PROP_TOKENS);
  props.deleteProperty(PROP_RESET_OTP);
  const all = props.getProperties();
  Object.keys(all).forEach(k => {
    if (/pass|hash|salt|token|otp/i.test(k)) props.deleteProperty(k);
  });
  try {
    SpreadsheetApp.getUi().alert('Senha resetada com sucesso! Recarregue a página /admin para criar uma nova senha.');
  } catch (_) {
    Logger.log('Senha resetada com sucesso!');
  }
}

function maskEmail(email) {
  const parts = String(email || '').split('@');
  if (parts.length !== 2) return '***';
  const name = parts[0];
  const visible = name.length <= 2 ? name[0] : name.slice(0, 2);
  return visible + '***@' + parts[1];
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function sha256(str) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, str, Utilities.Charset.UTF_8);
  return bytes.map(b => ('0' + ((b < 0 ? b + 256 : b)).toString(16)).slice(-2)).join('');
}

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
  }
  return sh;
}

function readSheetObjects(name, headers) {
  const sh = getOrCreateSheet(name, headers);
  const values = sh.getDataRange().getValues();
  if (values.length <= 1) return [];
  const cols = values[0];
  return values.slice(1).filter(r => r[0]).map(row => {
    const obj = {};
    cols.forEach((c, idx) => {
      let v = row[idx];
      if (typeof v === 'string' && (v.startsWith('[') || v.startsWith('{'))) {
        try { v = JSON.parse(v); } catch (_) {}
      }
      obj[c] = v;
    });
    return obj;
  });
}

function upsertSheetObject(name, headers, item) {
  const sh = getOrCreateSheet(name, headers);
  const values = sh.getDataRange().getValues();
  const cols = values[0];
  const rowData = cols.map(c => {
    const v = item[c];
    if (v === undefined || v === null) return '';
    return (typeof v === 'object') ? JSON.stringify(v) : v;
  });
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(item.id)) {
      sh.getRange(i + 1, 1, 1, cols.length).setValues([rowData]);
      return item;
    }
  }
  sh.appendRow(rowData);
  return item;
}

function deleteSheetObject(name, headers, id) {
  const sh = getOrCreateSheet(name, headers);
  const values = sh.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(id)) {
      sh.deleteRow(i + 1);
      return true;
    }
  }
  return false;
}

const SEMINOVO_HEADERS = [
  'id', 'sku', 'model', 'storage', 'color', 'colorHex', 'battery',
  'condition', 'pixPrice', 'cardPrice', 'status', 'photos', 'laudo', 'notes', 'updatedAt'
];

const LACRADO_HEADERS = [
  'id', 'sku', 'name', 'spec', 'pixPrice', 'cardPrice', 'colors', 'icon', 'photo', 'status', 'updatedAt'
];

function getTradeInConfig() {
  const raw = PropertiesService.getScriptProperties().getProperty(PROP_TRADEIN);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (_) { return null; }
}

function saveTradeInConfig(cfg) {
  PropertiesService.getScriptProperties().setProperty(PROP_TRADEIN, JSON.stringify(cfg));
  return cfg;
}

function isTokenValid(token) {
  if (!token) return false;
  const raw = PropertiesService.getScriptProperties().getProperty(PROP_TOKENS) || '[]';
  try {
    const list = JSON.parse(raw);
    return list.includes(token);
  } catch (_) { return false; }
}

function issueToken() {
  const token = Utilities.getUuid();
  const props = PropertiesService.getScriptProperties();
  let list = [];
  try { list = JSON.parse(props.getProperty(PROP_TOKENS) || '[]'); } catch (_) {}
  list.push(token);
  if (list.length > 10) list = list.slice(-10);
  props.setProperty(PROP_TOKENS, JSON.stringify(list));
  return token;
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'public_inventory';
  const props = PropertiesService.getScriptProperties();

  if (action === 'auth_status' || action === 'check_status') {
    const hasPassword = !!props.getProperty(PROP_PASS_HASH);
    return jsonOut({ ok: true, hasPassword, needsSetup: !hasPassword });
  }

  if (action === 'public_inventory') {
    const items = readSheetObjects(SHEET_SEMINOVOS, SEMINOVO_HEADERS)
      .filter(x => x.status !== 'Vendido');
    const lacrados = readSheetObjects(SHEET_LACRADOS, LACRADO_HEADERS)
      .filter(x => x.status !== 'Esgotado');
    const tradeIn = getTradeInConfig();
    return jsonOut({ ok: true, items, lacrados, tradeIn });
  }

  return jsonOut({ ok: false, error: 'Ação GET desconhecida' });
}

function doPost(e) {
  let body = {};
  try { body = JSON.parse(e.postData.contents); } catch (_) {}
  const action = body.action;
  const props = PropertiesService.getScriptProperties();

  if (action === 'setup_password') {
    if (props.getProperty(PROP_PASS_HASH)) {
      return jsonOut({ ok: false, error: 'Senha já configurada.' });
    }
    props.setProperty(PROP_PASS_HASH, sha256(String(body.password || '')));
    return jsonOut({ ok: true, token: issueToken() });
  }

  if (action === 'login') {
    const saved = props.getProperty(PROP_PASS_HASH);
    if (!saved || sha256(String(body.password || '')) !== saved) {
      return jsonOut({ ok: false, error: 'Senha incorreta.' });
    }
    return jsonOut({ ok: true, token: issueToken() });
  }

  // === RECUPERAÇÃO SEGURA DE SENHA (OTP 6 DÍGITOS VIA E-MAIL DO PROPRIETÁRIO) ===
  if (action === 'request_password_reset') {
    const ownerEmail = Session.getEffectiveUser().getEmail();
    if (!ownerEmail) {
      return jsonOut({ ok: false, error: 'E-mail do proprietário não disponível no Apps Script.' });
    }
    const existingRaw = props.getProperty(PROP_RESET_OTP);
    if (existingRaw) {
      try {
        const existing = JSON.parse(existingRaw);
        if (existing.createdAt && (Date.now() - existing.createdAt) < 60000) {
          return jsonOut({ ok: false, error: 'Aguarde 1 minuto antes de solicitar outro código.' });
        }
      } catch (_) {}
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const otpRecord = {
      hash: sha256(code),
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutos
      createdAt: Date.now(),
      attempts: 0
    };
    props.setProperty(PROP_RESET_OTP, JSON.stringify(otpRecord));
    MailApp.sendEmail({
      to: ownerEmail,
      subject: 'Código de recuperação — Painel Admin da Loja',
      body: `Você solicitou a redefinição de senha do Painel Admin.\n\nSeu código de verificação (válido por 10 minutos): ${code}\n\nSe não foi você, ignore este e-mail — sua senha atual continua protegida.`
    });
    return jsonOut({ ok: true, maskedEmail: maskEmail(ownerEmail) });
  }

  if (action === 'confirm_password_reset') {
    const raw = props.getProperty(PROP_RESET_OTP);
    if (!raw) {
      return jsonOut({ ok: false, error: 'Nenhum código ativo. Solicite um novo código.' });
    }
    let rec = {};
    try { rec = JSON.parse(raw); } catch (_) {}
    if (!rec.expiresAt || Date.now() > rec.expiresAt) {
      props.deleteProperty(PROP_RESET_OTP);
      return jsonOut({ ok: false, error: 'Código expirado. Solicite um novo código.' });
    }
    if ((rec.attempts || 0) >= 5) {
      props.deleteProperty(PROP_RESET_OTP);
      return jsonOut({ ok: false, error: 'Muitas tentativas incorretas. Solicite um novo código.' });
    }
    const code = String(body.code || '').trim();
    if (sha256(code) !== rec.hash) {
      rec.attempts = (rec.attempts || 0) + 1;
      props.setProperty(PROP_RESET_OTP, JSON.stringify(rec));
      return jsonOut({ ok: false, error: `Código incorreto (${5 - rec.attempts} tentativas restantes).` });
    }
    const newPass = String(body.newPassword || '');
    if (newPass.length < 6) {
      return jsonOut({ ok: false, error: 'A nova senha deve ter pelo menos 6 caracteres.' });
    }
    props.setProperty(PROP_PASS_HASH, sha256(newPass));
    props.deleteProperty(PROP_RESET_OTP);
    props.setProperty(PROP_TOKENS, '[]'); // Revoga sessões antigas
    return jsonOut({ ok: true, token: issueToken() });
  }

  if (!isTokenValid(body.token)) {
    return jsonOut({ ok: false, error: 'Sessão expirada. Faça login novamente.' });
  }

  if (action === 'logout') {
    return jsonOut({ ok: true });
  }

  if (action === 'change_password') {
    const saved = props.getProperty(PROP_PASS_HASH);
    if (sha256(String(body.currentPassword || '')) !== saved) {
      return jsonOut({ ok: false, error: 'Senha atual incorreta.' });
    }
    props.setProperty(PROP_PASS_HASH, sha256(String(body.newPassword || '')));
    return jsonOut({ ok: true });
  }

  if (action === 'list_all') {
    return jsonOut({
      ok: true,
      items: readSheetObjects(SHEET_SEMINOVOS, SEMINOVO_HEADERS),
      lacrados: readSheetObjects(SHEET_LACRADOS, LACRADO_HEADERS),
      tradeIn: getTradeInConfig()
    });
  }

  if (action === 'save_item') {
    const item = body.item || {};
    if (!item.id) item.id = 'sem-' + Date.now();
    item.updatedAt = new Date().toISOString();
    upsertSheetObject(SHEET_SEMINOVOS, SEMINOVO_HEADERS, item);
    return jsonOut({ ok: true, item });
  }

  if (action === 'delete_item') {
    deleteSheetObject(SHEET_SEMINOVOS, SEMINOVO_HEADERS, body.id);
    return jsonOut({ ok: true });
  }

  if (action === 'toggle_status') {
    const list = readSheetObjects(SHEET_SEMINOVOS, SEMINOVO_HEADERS);
    const found = list.find(x => String(x.id) === String(body.id));
    if (found) {
      found.status = body.status;
      found.updatedAt = new Date().toISOString();
      upsertSheetObject(SHEET_SEMINOVOS, SEMINOVO_HEADERS, found);
    }
    return jsonOut({ ok: true });
  }

  // === NOVOS ENDPOINTS: LACRADOS ===
  if (action === 'save_lacrado') {
    const item = body.item || {};
    if (!item.id) item.id = 'lac-' + Date.now();
    if (!item.status) item.status = 'Disponível';
    item.updatedAt = new Date().toISOString();
    upsertSheetObject(SHEET_LACRADOS, LACRADO_HEADERS, item);
    return jsonOut({ ok: true, item });
  }

  if (action === 'delete_lacrado') {
    deleteSheetObject(SHEET_LACRADOS, LACRADO_HEADERS, body.id);
    return jsonOut({ ok: true });
  }

  if (action === 'toggle_lacrado_status') {
    const list = readSheetObjects(SHEET_LACRADOS, LACRADO_HEADERS);
    const found = list.find(x => String(x.id) === String(body.id));
    if (found) {
      found.status = body.status;
      found.updatedAt = new Date().toISOString();
      upsertSheetObject(SHEET_LACRADOS, LACRADO_HEADERS, found);
    }
    return jsonOut({ ok: true });
  }

  // === NOVO ENDPOINT: TABELA TRADE-IN POR LOJA ===
  if (action === 'save_tradein_config') {
    const cfg = saveTradeInConfig(body.config || {});
    return jsonOut({ ok: true, tradeIn: cfg });
  }

  return jsonOut({ ok: false, error: 'Ação POST desconhecida' });
}

function autorizarEmail() {
  Logger.log('Email: ' + Session.getEffectiveUser().getEmail());
  Logger.log('Cota MailApp: ' + MailApp.getRemainingDailyQuota());
}
