const TutorialSystem = {
  currentStep: 0,
  lang: 'en',

  translations: {
    ar: {
      title: "دليل القائد",
      next: "التالي ◀",
      finish: "ابدأ المعركة ⚔️",
      skip: "تخطي",
      steps: [
        { icon: "📍", head: "1. تأسيس الإمبراطورية", text: "اضغط على أي مكان في الخريطة لاختيار نقطة البداية وبناء عاصمتك." },
        { icon: "⚔️", head: "2. الهجوم والتوسع", text: "اضغط على الأراضي المجاورة أو أراضي الأعداء لإرسال جيوشك واحتلالها." },
        { icon: "📊", head: "3. نسبة القوات", text: "استخدم شريط النسبة بالأسفل لتحديد حجم الجيش المهاجم ولا تترك عاصمتك فارغة." },
        { icon: "🚢", head: "4. السفن والتحالفات", text: "اضغط على البحر لإرسال سفن إنزال، واضغط على اللاعبين لعقد تحالفات." }
      ]
    },
    tr: {
      title: "Komutan Rehberi",
      next: "İleri ▶",
      finish: "Savaşa Başla ⚔️",
      skip: "Atla",
      steps: [
        { icon: "📍", head: "1. İmparatorluk Kur", text: "Başlangıç noktanı seçmek ve başkentini kurmak için haritada bir yere dokun." },
        { icon: "⚔️", head: "2. Saldır ve Genişle", text: "Ordu göndermek ve fethetmek için komşu topraklara veya düşmanlara dokun." },
        { icon: "📊", head: "3. Birlik Oranı", text: "Saldırı gücünü ayarlamak için alttaki oran çubuğunu kullan, merkezini savunmasız bırakma." },
        { icon: "🚢", head: "4. Gemiler ve İttifak", text: "Denizi geçmek için suya dokun, ittifak kurmak için diğer oyunculara dokun." }
      ]
    },
    en: {
      title: "Commander Guide",
      next: "Next ▶",
      finish: "Start Battle ⚔️",
      skip: "Skip",
      steps: [
        { icon: "📍", head: "1. Found Your Empire", text: "Tap anywhere on the map to choose your starting spot and build your capital." },
        { icon: "⚔️", head: "2. Attack & Expand", text: "Tap neighboring lands or enemy territories to send troops and conquer them." },
        { icon: "📊", head: "3. Troop Ratio", text: "Use the bottom slider to control attack size. Never leave your capital empty!" },
        { icon: "🚢", head: "4. Ships & Alliances", text: "Tap the sea to send naval ships, and tap players to form alliances." }
      ]
    },
    fr: {
      title: "Guide du Commandant",
      next: "Suivant ▶",
      finish: "Combattre ⚔️",
      skip: "Passer",
      steps: [
        { icon: "📍", head: "1. Fonder l'Empire", text: "Touchez la carte pour choisir votre point de départ et bâtir votre capitale." },
        { icon: "⚔️", head: "2. Attaquer et Étendre", text: "Touchez les terres voisines ou ennemies pour envoyer vos troupes." },
        { icon: "📊", head: "3. Ratio de Troupes", text: "Utilisez la barre du bas pour doser vos attaques sans vider votre capitale." },
        { icon: "🚢", head: "4. Navires et Alliances", text: "Touchez la mer pour envoyer un navire, et touchez un joueur pour vous allier." }
      ]
    },
    es: {
      title: "Guía del Comandante",
      next: "Siguiente ▶",
      finish: "¡A la Batalla! ⚔️",
      skip: "Saltar",
      steps: [
        { icon: "📍", head: "1. Funda tu Imperio", text: "Toca cualquier lugar del mapa para elegir tu inicio y construir tu capital." },
        { icon: "⚔️", head: "2. Ataca y Expande", text: "Toca tierras vecinas o enemigas para enviar tropas y conquistarlas." },
        { icon: "📊", head: "3. Proporción de Tropas", text: "Usa la barra inferior para medir tu ataque y no dejar tu capital indefensa." },
        { icon: "🚢", head: "4. Barcos y Alianzas", text: "Toca el mar para enviar barcos y toca a otros jugadores para hacer alianzas." }
      ]
    },
    ru: {
      title: "Гид Командира",
      next: "Далее ▶",
      finish: "В бой ⚔️",
      skip: "Пропустить",
      steps: [
        { icon: "📍", head: "1. Основание империи", text: "Нажмите на карту, чтобы выбрать стартовую точку и построить столицу." },
        { icon: "⚔️", head: "2. Атака и захват", text: "Нажимайте на соседние или вражеские земли, чтобы отправить войска." },
        { icon: "📊", head: "3. Доля войск", text: "Используйте ползунок внизу для выбора размера армии. Берегите столицу!" },
        { icon: "🚢", head: "4. Флот и союзы", text: "Нажмите на море для отправки корабля, на игрока — для создания союза." }
      ]
    },
    de: {
      title: "Kommandanten-Guide",
      next: "Weiter ▶",
      finish: "Schlacht starten ⚔️",
      skip: "Überspringen",
      steps: [
        { icon: "📍", head: "1. Reich gründen", text: "Tippe auf die Karte, um deinen Startpunkt und deine Hauptstadt zu wählen." },
        { icon: "⚔️", head: "2. Angreifen & Erobern", text: "Tippe auf Nachbar- oder Feindgebiete, um Truppen zu senden." },
        { icon: "📊", head: "3. Truppenanteil", text: "Nutze den Regler unten für die Angriffsgröße. Schütze deine Hauptstadt!" },
        { icon: "🚢", head: "4. Schiffe & Allianzen", text: "Tippe aufs Meer für Schiffe und auf Spieler für Bündnisse." }
      ]
    }
  },
    injectStyles() {
      if (document.getElementById('ew-tutorial-style')) return;
      const style = document.createElement('style');
      style.id = 'ew-tutorial-style';
      style.innerHTML = `
      #ew-tut-fab {
        position: fixed; bottom: 18px; left: 18px; width: 42px; height: 42px;
        border-radius: 50%; background: linear-gradient(145deg, #00a8ff, #0077b6);
        border: 2px solid #fff; color: #fff; font-size: 20px; font-weight: bold;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 4px 15px rgba(0, 168, 255, 0.45); cursor: pointer; z-index: 9000;
      }
      #ew-tut-overlay {
        position: fixed; inset: 0; background: rgba(6, 12, 20, 0.85);
        display: flex; align-items: center; justify-content: center;
        z-index: 99999; backdrop-filter: blur(4px); font-family: sans-serif;
      }
      #ew-tut-box {
        position: relative; background: linear-gradient(145deg, #0f1c2e, #162942);
        border: 2px solid #00a8ff; border-radius: 16px; width: 88%; max-width: 360px;
        padding: 22px 20px 20px; color: #fff; text-align: center;
        box-shadow: 0 10px 30px rgba(0, 168, 255, 0.25);
      }
      #ew-tut-x {
        position: absolute; top: 10px; right: 12px; width: 30px; height: 30px;
        border-radius: 50%; border: 1px solid #3c4d63; background: #1e2f47;
        color: #ff6b6b; font-size: 16px; font-weight: bold; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
      }
      .ew-tut-header { font-size: 13px; color: #00a8ff; letter-spacing: 1px; margin-bottom: 10px; font-weight: bold; }
      .ew-tut-icon { font-size: 44px; margin: 6px 0; }
      .ew-tut-title { font-size: 18px; font-weight: bold; margin-bottom: 8px; color: #ffd32a; }
      .ew-tut-desc { font-size: 14px; line-height: 1.5; color: #d2dae2; margin-bottom: 16px; min-height: 58px; }
      .ew-tut-dots { display: flex; justify-content: center; gap: 6px; margin-bottom: 16px; }
      .ew-tut-dot { width: 8px; height: 8px; border-radius: 50%; background: #3c4d63; transition: 0.3s; }
      .ew-tut-dot.active { background: #00a8ff; width: 20px; border-radius: 4px; }
      .ew-tut-btns { display: flex; gap: 10px; }
      .ew-tut-btn { flex: 1; padding: 11px; border: none; border-radius: 10px; font-size: 15px; font-weight: bold; cursor: pointer; }
      #ew-tut-skip { background: #24364d; color: #a4b0be; flex: 0.5; }
      #ew-tut-next { background: #0097e6; color: #fff; }
    `;
      document.head.appendChild(style);
    },
    
    detectLang() {
      const code = (typeof getLangCode === 'function') ? getLangCode() : (localStorage.getItem('ew_pref_lang') || 'en');
      return this.translations[code] ? code : 'en';
    },
    
    initButton() {
      this.injectStyles();
      if (!document.getElementById('ew-tut-fab')) {
        const btn = document.createElement('button');
        btn.id = 'ew-tut-fab';
        btn.type = 'button';
        btn.textContent = '?';
        btn.onclick = () => this.open();
        document.body.appendChild(btn);
      }
      setInterval(() => {
        const lobby = document.getElementById('lobby-screen');
        const fab = document.getElementById('ew-tut-fab');
        if (fab && lobby) fab.style.display = lobby.classList.contains('hidden') ? 'none' : 'flex';
      }, 300);
    },
    
    open() {
      this.lang = this.detectLang();
      this.currentStep = 0;
      this.render();
    },
    
    render() {
      let overlay = document.getElementById('ew-tut-overlay');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'ew-tut-overlay';
        document.body.appendChild(overlay);
      }
      const t = this.translations[this.lang];
      const step = t.steps[this.currentStep];
      const isLast = this.currentStep === t.steps.length - 1;
      overlay.dir = this.lang === 'ar' ? 'rtl' : 'ltr';
      
      let dotsHtml = '';
      for (let i = 0; i < t.steps.length; i++) {
        dotsHtml += `<div class="ew-tut-dot ${i === this.currentStep ? 'active' : ''}"></div>`;
      }
      
      overlay.innerHTML = `
      <div id="ew-tut-box">
        <button id="ew-tut-x" type="button">✕</button>
        <div class="ew-tut-header">${t.title}</div>
        <div class="ew-tut-icon">${step.icon}</div>
        <div class="ew-tut-title">${step.head}</div>
        <div class="ew-tut-desc">${step.text}</div>
        <div class="ew-tut-dots">${dotsHtml}</div>
        <div class="ew-tut-btns">
          <button id="ew-tut-skip" class="ew-tut-btn">${t.skip}</button>
          <button id="ew-tut-next" class="ew-tut-btn">${isLast ? t.finish : t.next}</button>
        </div>
      </div>
    `;
      
      document.getElementById('ew-tut-x').onclick = () => this.close();
      document.getElementById('ew-tut-skip').onclick = () => this.close();
      document.getElementById('ew-tut-next').onclick = () => {
        if (isLast) this.close();
        else { this.currentStep++;
          this.render(); }
      };
    },
    
    close() {
      const overlay = document.getElementById('ew-tut-overlay');
      if (overlay) overlay.remove();
    }
  };
  
  TutorialSystem.initButton();