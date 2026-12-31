// غرف الأصدقاء: إنشاء غرفة برمز، مشاركتها، والانضمام إليها
(function () {
  const TEXT = {
    ar: { create: '👥 إنشاء غرفة أصدقاء', join: '🔑 انضمام برمز', share: '🔗 مشاركة', copied: '✅ تم النسخ', start: '▶ ابدأ الآن', again: '🔁 العب مجدداً مع المجموعة', gone: 'الغرفة غير موجودة أو بدأت أو اكتملت', wait: 'بانتظار أصدقائك، اضغط ابدأ عند وصولهم', ask: 'أدخل رمز الغرفة', code: 'رمز الغرفة', ok: 'دخول', no: 'إلغاء', msg: 'العب معي في EMPIRE WARS! رمز الغرفة:' },
    en: { create: '👥 Create friends room', join: '🔑 Join with code', share: '🔗 Share', copied: '✅ Copied', start: '▶ Start now', again: '🔁 Play again together', gone: 'Room not found, already started or full', wait: 'Waiting for friends, press Start when ready', ask: 'Enter room code', code: 'Room code', ok: 'Join', no: 'Cancel', msg: 'Play EMPIRE WARS with me! Room code:' },
    tr: { create: '👥 Arkadaş odası kur', join: '🔑 Kodla katıl', share: '🔗 Paylaş', copied: '✅ Kopyalandı', start: '▶ Şimdi başlat', again: '🔁 Grupla tekrar oyna', gone: 'Oda yok, başladı veya dolu', wait: 'Arkadaşlar bekleniyor, hazır olunca başlat', ask: 'Oda kodunu girin', code: 'Oda kodu', ok: 'Katıl', no: 'İptal', msg: 'EMPIRE WARS oynayalım! Oda kodu:' },
    fr: { create: '👥 Créer un salon privé', join: '🔑 Rejoindre avec code', share: '🔗 Partager', copied: '✅ Copié', start: '▶ Démarrer', again: '🔁 Rejouer ensemble', gone: 'Salon introuvable, lancé ou complet', wait: 'En attente des amis, lancez quand prêt', ask: 'Entrez le code', code: 'Code du salon', ok: 'Rejoindre', no: 'Annuler', msg: 'Joue à EMPIRE WARS avec moi ! Code :' },
    es: { create: '👥 Crear sala de amigos', join: '🔑 Unirse con código', share: '🔗 Compartir', copied: '✅ Copiado', start: '▶ Empezar ya', again: '🔁 Jugar otra vez juntos', gone: 'Sala no encontrada, iniciada o llena', wait: 'Esperando amigos, pulsa empezar', ask: 'Escribe el código', code: 'Código de sala', ok: 'Entrar', no: 'Cancelar', msg: '¡Juega EMPIRE WARS conmigo! Código:' },
    ru: { create: '👥 Комната для друзей', join: '🔑 Войти по коду', share: '🔗 Поделиться', copied: '✅ Скопировано', start: '▶ Начать', again: '🔁 Играть снова вместе', gone: 'Комната не найдена, занята или уже играет', wait: 'Ждём друзей, нажмите «Начать»', ask: 'Введите код', code: 'Код комнаты', ok: 'Войти', no: 'Отмена', msg: 'Сыграем в EMPIRE WARS! Код:' },
    de: { create: '👥 Freunde-Raum erstellen', join: '🔑 Mit Code beitreten', share: '🔗 Teilen', copied: '✅ Kopiert', start: '▶ Jetzt starten', again: '🔁 Nochmal zusammen', gone: 'Raum fehlt, läuft schon oder ist voll', wait: 'Warte auf Freunde, dann starten', ask: 'Raumcode eingeben', code: 'Raumcode', ok: 'Beitreten', no: 'Abbrechen', msg: 'Spiel EMPIRE WARS mit mir! Code:' }
  };
  const tx = (k) => (TEXT[typeof getLangCode === 'function' ? getLangCode() : 'ar'] || TEXT.en)[k];
  const MODES = ['br', 'teams2', 'teams3', 'teams4', 'zombie', '1v1'];
  const ID = /^R_[A-Za-z0-9_]+$/;
  let rematching = false, panel = null, lang = '';

  const style = document.createElement('style');
  style.textContent = `
    #ew-party{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(160px + env(safe-area-inset-bottom,0px));z-index:120;display:none;flex-direction:column;align-items:center;gap:6px;width:min(88vw,330px)}
    #ew-code{background:#061420;border:1px dashed #38bdf8;border-radius:10px;color:#fff;padding:6px 16px;font:800 16px system-ui,sans-serif;user-select:text;text-align:center}
    .ew-party-row{display:flex;gap:8px;justify-content:center;width:100%}
    .ew-party-btn{flex:1;border:1px solid #38bdf8;border-radius:12px;padding:10px 14px;font:800 14px system-ui,sans-serif;color:#fff;cursor:pointer;background:linear-gradient(135deg,#0284c7,#075985);box-shadow:0 4px 14px rgba(2,132,199,.45)}
    .ew-party-go{border-color:#4ade80;background:linear-gradient(135deg,#16a34a,#166534)}
    #ew-lobby-row{margin-top:8px}
    #ew-rematch{margin-top:8px;width:100%}
    #ew-toast{position:fixed;top:110px;left:50%;transform:translateX(-50%);z-index:10001;background:#0b2233;color:#fff;border:1px solid #38bdf8;border-radius:10px;padding:8px 14px;font:700 13px system-ui,sans-serif;text-align:center;width:max-content;max-width:88vw}
    #ew-ask{position:fixed;inset:0;z-index:10000;display:none;align-items:center;justify-content:center;background:rgba(2,8,16,.8)}
    #ew-ask>div{background:#0b2233;border:1px solid #38bdf8;border-radius:16px;padding:18px;width:min(86vw,300px);display:flex;flex-direction:column;gap:12px;color:#fff;font:800 15px system-ui,sans-serif;text-align:center}
    #ew-ask input{border-radius:10px;border:1px solid #38bdf8;background:#061420;color:#fff;padding:10px;font-size:22px;text-align:center;text-transform:uppercase;direction:ltr;letter-spacing:4px}`;
  document.head.appendChild(style);

  const el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };
  window.ewWaitText = () => tx('wait');
  window.ewToast = () => {
    const t = el('<div id="ew-toast"></div>');
    t.textContent = tx('gone');
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4000);
  };

  function store(v) {
    try { v ? localStorage.setItem('ew_party', JSON.stringify(v)) : localStorage.removeItem('ew_party'); } catch (e) {}
  }

  function enterRoom(plan) {
    if (gameState !== 'MENU') window.returnToMenuCleanly();
    isOnlineMode = true;
    if (MODES.includes(plan.mode)) gameMode = plan.mode;
    syncDualModeUI();
    ewPlan = plan;
    document.getElementById('btn-play').click();
  }

  function newCode() {
    const abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
    return Array.from({ length: 6 }, () => abc[Math.floor(Math.random() * abc.length)]).join('');
  }

  // يبحث عن الغرفة في كل الأنماط
  async function findAndJoin(roomId, modes) {
    if (!ID.test(roomId) || !initFirebaseCore()) return false;
    for (const mode of modes) {
      try {
        const r = (await netDb.ref(`rooms/${mode}_lobby2/${roomId}`).once('value')).val();
        if (r && r.status === 'waiting') { enterRoom({ type: 'join', roomId, mode }); return true; }
      } catch (e) {}
    }
    return false;
  }

  const codeOf = (id) => String(id || '').replace(/^R_/, '');

  async function share(btn) {
    // الضغط على مشاركة يوقف العد التنازلي حتى يصل الأصدقاء
    if (roomRef && !matchStartedFlag && !ewRoomPrivate) {
      roomRef.update({ private: true, owner: MY_DEVICE_ID, startAt: getServerNow() + EW_HOLD_MS }).catch(() => {});
    }
    const code = codeOf(currentRoomId);
    let text = `${tx('msg')} ${code}`;
    if (/^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname)) {
      text += `\n${location.origin}${location.pathname}?room=${code}`;
    }
    if (navigator.share) {
      try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = document.createElement('textarea');
    a.value = text; document.body.appendChild(a); a.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    a.remove();
    if (ok) btn.textContent = tx('copied');
  }

  function buildUI() {
    panel = el('<div id="ew-party"><div id="ew-code"></div><div class="ew-party-row"><button type="button" class="ew-party-btn" id="ew-invite"></button><button type="button" class="ew-party-btn ew-party-go" id="ew-go"></button></div></div>');
    document.body.appendChild(panel);
    const row = el('<div id="ew-lobby-row" class="ew-party-row"><button type="button" class="ew-party-btn" id="ew-create"></button><button type="button" class="ew-party-btn" id="ew-join"></button></div>');
    document.getElementById('btn-play').after(row);
    const ask = el('<div id="ew-ask"><div><span></span><input maxlength="6" autocomplete="off"><div class="ew-party-row"><button type="button" class="ew-party-btn ew-party-go"></button><button type="button" class="ew-party-btn"></button></div></div></div>');
    document.body.appendChild(ask);
    const [okBtn, noBtn] = ask.querySelectorAll('button');
    const input = ask.querySelector('input');

    panel.querySelector('#ew-invite').onclick = (e) => share(e.currentTarget);
    panel.querySelector('#ew-go').onclick = () => {
      if (roomRef && !matchStartedFlag) roomRef.update({ status: 'playing', startAt: getServerNow() + 800 }).catch(() => {});
    };
    row.querySelector('#ew-create').onclick = () => enterRoom({ type: 'create', roomId: `R_${newCode()}`, mode: gameMode });
    row.querySelector('#ew-join').onclick = () => {
      ask.querySelector('span').textContent = tx('ask');
      okBtn.textContent = tx('ok'); noBtn.textContent = tx('no');
      input.value = ''; ask.style.display = 'flex'; input.focus();
    };
    noBtn.onclick = () => { ask.style.display = 'none'; };
    okBtn.onclick = async () => {
      const code = input.value.trim().toUpperCase();
      ask.style.display = 'none';
      if (!(await findAndJoin(`R_${code}`, MODES))) window.ewToast();
    };
  }

  // على الهاتف قد ينقطع الاتصال أثناء المشاركة، فنعيد اللاعب إلى غرفته
  async function rejoinIfDropped() {
    if (!roomRef || matchStartedFlag || !ewRoomPrivate || !spawnPoint) return;
    const me = roomRef.child(`players/${MY_DEVICE_ID}`);
    try {
      if ((await me.once('value')).val() || matchStartedFlag) return;
      await me.set({ uid: MY_DEVICE_ID, name: playerName, color: playerColor, flag: playerFlag, spawn: spawnPoint, joinedAt: getServerNow() });
      me.onDisconnect().remove().catch(() => {});
    } catch (e) {}
  }

  function sync() {
    const current = typeof getLangCode === 'function' ? getLangCode() : 'ar';
    if (current !== lang) {
      lang = current;
      document.getElementById('ew-create').textContent = tx('create');
      document.getElementById('ew-join').textContent = tx('join');
    }
    const waiting = netActive && currentRoomId && roomRef && !matchStartedFlag && gameState === 'SPAWN';
    if (waiting) {
      rejoinIfDropped();
      if (ewRoomPrivate) store({ roomId: currentRoomId, mode: gameMode, at: Date.now() });
    } else if (matchStartedFlag) store(null);

    const share_ = panel.querySelector('#ew-invite'), go = panel.querySelector('#ew-go'), code = panel.querySelector('#ew-code');
    if (waiting && panel.style.display !== 'flex') share_.textContent = tx('share');
    panel.style.display = waiting && (ewRoomPrivate || activeLobbyPlayers.length < getRoomCap()) ? 'flex' : 'none';
    share_.style.display = activeLobbyPlayers.length < getRoomCap() ? '' : 'none';
    code.style.display = ewRoomPrivate ? '' : 'none';
    code.textContent = `${tx('code')}: ${codeOf(currentRoomId)}`;
    go.textContent = tx('start');
    const boss = activeLobbyPlayers.some(p => p.uid === ewRoomOwner) ? ewRoomOwner : activeLobbyPlayers[0]?.uid;
    go.style.display = ewRoomPrivate && boss === MY_DEVICE_ID ? '' : 'none';
  }

  function addRematch() {
    const btnLobby = document.getElementById('btn-go-lobby-pro');
    if (!netActive || !currentRoomId || !btnLobby || document.getElementById('ew-rematch')) return;
    const room = currentRoomId, mode = gameMode;
    const b = el('<button type="button" id="ew-rematch" class="ew-party-btn ew-party-go"></button>');
    b.textContent = tx('again');
    b.onclick = () => {
      const m = room.match(/^(.*?)(?:_n(\d+))?$/);
      rematching = true;
      window.returnToMenuCleanly();
      rematching = false;
      enterRoom({ type: 'rematch', roomId: `${m[1]}_n${Number(m[2] || 0) + 1}`, mode });
    };
    btnLobby.before(b);
  }

  const origEnd = window.endGame;
  window.endGame = function (...a) { const r = origEnd.apply(this, a); addRematch(); return r; };
  const origMenu = window.returnToMenuCleanly;
  window.returnToMenuCleanly = function (...a) {
    if (!rematching) store(null);
    return origMenu.apply(this, a);
  };

  buildUI();
  sync();
  setInterval(sync, 500);

  // فتح رابط دعوة، أو العودة إلى الغرفة بعد إعادة تحميل اللعبة
  (async () => {
    const linked = new URLSearchParams(location.search).get('room');
    if (linked) {
      history.replaceState(null, '', location.pathname);
      if (!(await findAndJoin(`R_${linked.toUpperCase()}`, MODES))) window.ewToast();
      return;
    }
    let v = null;
    try { v = JSON.parse(localStorage.getItem('ew_party')); } catch (e) {}
    if (v && Date.now() - v.at < EW_HOLD_MS && MODES.includes(v.mode) && !(await findAndJoin(v.roomId, [v.mode]))) store(null);
  })();
})();
