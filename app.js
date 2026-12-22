(() => {
  'use strict';

  const ASIS_EARLY_STEPS = [
    {
      stepNumber: 1,
      title: 'SMS со ссылкой',
      shortDesc: 'Входящее сообщение со ссылкой на веб-активацию',
      env: 'SMS',
      smsCount: 1,
      smsBadge: { text: 'SMS #1 · Ссылка', tone: 'warn' },
      miniWire: 'sms',
      noteTitle: 'Начало пути в SMS',
      noteText:
        'Клиент получает первую SMS с внешней ссылкой. Требуется переключение из мессенджера в мобильный браузер.',
      noteBadge: { text: 'SMS #1 · ссылка ведёт в браузер', tone: 'warn' },
    },
    {
      stepNumber: 2,
      title: 'Веб: просмотр документов',
      shortDesc: 'Открытие браузера, просмотр PDF и согласие',
      env: 'Браузер',
      smsCount: 1,
      smsBadge: null,
      miniWire: 'docs',
      noteTitle: 'Веб-этап в браузере',
      noteText:
        'Подписание документов происходит на отдельном веб-сайте вне мобильного приложения ДБО.',
      noteBadge: null,
    },
    {
      stepNumber: 3,
      title: 'Веб: ввод OTP',
      shortDesc: 'Подтверждение подписания кодом из SMS',
      env: 'Браузер',
      smsCount: 2,
      smsBadge: { text: 'SMS #2 · OTP веб', tone: 'danger' },
      miniWire: 'otp',
      noteTitle: 'Лишняя SMS для веб-подписания',
      noteText:
        'Отправляется вторая SMS только ради подписания в браузере. Позже при входе в ДБО потребуется ещё одна SMS.',
      noteBadge: { text: 'SMS #2 · Избыточная SMS', tone: 'danger' },
    },
    {
      stepNumber: 4,
      title: 'Веб: переход в App Store',
      shortDesc: 'Карта активна, баннер установки приложения',
      env: 'Браузер',
      smsCount: 2,
      smsBadge: null,
      alertBadge: { text: 'Точка потери конверсии', tone: 'danger' },
      miniWire: 'dropoff',
      noteTitle: 'Критическая точка отвала',
      noteText:
        'Карта уже активирована — у клиента пропадает срочная мотивация переходить в магазин и устанавливать ДБО.',
      noteBadge: { text: 'Точка потери конверсии', tone: 'danger' },
    },
    {
      stepNumber: 5,
      title: 'App Store',
      shortDesc: 'Карточка приложения и загрузка ДБО',
      env: 'App Store',
      smsCount: 2,
      smsBadge: null,
      miniWire: 'store',
      noteTitle: 'Переход в магазин приложений',
      noteText:
        'Третья смена среды (SMS → Браузер → App Store). Клиент загружает и открывает приложение ДБО.',
      noteBadge: null,
    },
    {
      stepNumber: 6,
      title: 'ДБО: ввод телефона',
      shortDesc: 'Экран авторизации в мобильном банке',
      env: 'ДБО',
      smsCount: 2,
      smsBadge: null,
      miniWire: 'phone',
      noteTitle: 'Повторная идентификация в ДБО',
      noteText:
        'После открытия приложения клиент снова проходит идентификацию по номеру телефона.',
      noteBadge: null,
    },
    {
      stepNumber: 7,
      title: 'ДБО: подтверждение входа',
      shortDesc: 'Повторный OTP-код для входа в ДБО',
      env: 'ДБО',
      smsCount: 3,
      smsBadge: { text: 'SMS #3 · OTP вход', tone: 'danger' },
      miniWire: 'otp',
      noteTitle: 'Третья SMS за один сценарий',
      noteText:
        'Отправляется уже третья SMS. Рост расходов на SMS-шлюз и дополнительное трение для клиента.',
      noteBadge: { text: 'SMS #3 · Повторный OTP', tone: 'danger' },
    },
    {
      stepNumber: 8,
      title: 'ДБО: код-пароль входа',
      shortDesc: 'Установка 4-значного код-пароля приложения',
      env: 'ДБО',
      smsCount: 3,
      smsBadge: null,
      miniWire: 'passcode',
      noteTitle: 'Установка код-пароля приложения',
      noteText:
        'После подтверждения входа по OTP клиент задаёт код-пароль для последующего быстрого входа в ДБО (не путать с ПИН-кодом карты).',
      noteBadge: null,
    },
  ];

  const DBO_EARLY_STEPS = [
    {
      stepNumber: 1,
      title: 'SMS со ссылкой на ДБО',
      shortDesc: '«Установите приложение и активируйте карту»',
      env: 'SMS',
      smsCount: 1,
      smsBadge: { text: 'SMS #1 · Ссылка в ДБО', tone: 'success' },
      miniWire: 'sms',
      noteTitle: 'Стартовая SMS ведёт сразу в приложение',
      noteText:
        'Клиент получает SMS «Установите приложение и активируйте карту» со ссылкой сразу на установку ДБО — без веб-страницы в браузере.',
      noteBadge: { text: 'Сразу в App Store · без браузера', tone: 'success' },
    },
    {
      stepNumber: 2,
      title: 'App Store',
      shortDesc: 'Прямой переход из SMS к установке ДБО',
      env: 'App Store',
      smsCount: 1,
      smsBadge: null,
      goodBadge: { text: 'Минуя веб-этап', tone: 'success' },
      miniWire: 'store',
      noteTitle: 'Прямой переход в магазин приложений',
      noteText:
        'Из SMS клиент сразу попадает в App Store. Нет промежуточного веб-сайта и точки отвала.',
      noteBadge: { text: '0 веб-экранов · нет потери конверсии', tone: 'success' },
    },
    {
      stepNumber: 3,
      title: 'ДБО: ввод телефона',
      shortDesc: 'Экран входа в мобильное приложение',
      env: 'ДБО',
      smsCount: 1,
      smsBadge: null,
      miniWire: 'phone',
      noteTitle: 'Авторизация в ДБО',
      noteText:
        'Клиент вводит номер телефона — единый вход сразу для приложения и активации карты.',
      noteBadge: null,
    },
    {
      stepNumber: 4,
      title: 'ДБО: подтверждение входа',
      shortDesc: 'Единственный OTP-код за весь путь',
      env: 'ДБО',
      smsCount: 2,
      smsBadge: { text: 'SMS #2 · Единственный OTP', tone: 'success' },
      miniWire: 'otp',
      noteTitle: 'Единственный OTP за весь путь',
      noteText:
        'Подтверждение входа даёт доверенную сессию ДБО для подписания документов по карте — дополнительная OTP-SMS для веба не нужна.',
      noteBadge: { text: 'Всего 2 SMS вместо 3 (−33%)', tone: 'success' },
    },
    {
      stepNumber: 5,
      title: 'ДБО: код-пароль входа',
      shortDesc: 'Установка 4-значного код-пароля приложения',
      env: 'ДБО',
      smsCount: 2,
      smsBadge: null,
      miniWire: 'passcode',
      noteTitle: 'Установка код-пароля приложения',
      noteText:
        'После подтверждения входа по OTP клиент задаёт код-пароль для быстрого входа в ДБО и переходит к подписанию документов по карте.',
      noteBadge: null,
    },
    {
      stepNumber: 6,
      title: 'ДБО: подписание документов',
      shortDesc: 'Подписание и активация прямо в приложении',
      env: 'ДБО',
      smsCount: 2,
      smsBadge: null,
      goodBadge: { text: 'Внутри ДБО · без доп. SMS', tone: 'success' },
      miniWire: 'docs',
      noteTitle: 'Бесшовная активация в ДБО',
      noteText:
        'Документы подписываются внутри авторизованной сессии ДБО без браузера и без повторного OTP-кода.',
      noteBadge: { text: '0 веб-экранов · без лишней OTP-SMS', tone: 'success' },
    },
  ];

  const SCENARIOS = {
    asis: {
      id: 'asis',
      shortName: 'AS-IS',
      title: 'AS-IS: Как сейчас (Веб + ДБО)',
      subtitle: 'Активация в браузере (3 SMS), на главной ДБО нет подсказки про ПИН-код',
      totalSms: 3,
      hasWebStep: true,
      environments: ['SMS', 'Браузер', 'App Store', 'ДБО'],
      steps: [
        ...ASIS_EARLY_STEPS.map((s) => ({ ...s, id: `asis-${s.stepNumber}` })),
        {
          id: 'asis-9',
          stepNumber: 9,
          title: 'ДБО: главная',
          shortDesc: 'Список карт без подсказки про ПИН-код',
          env: 'ДБО',
          smsCount: 3,
          smsBadge: null,
          alertBadge: { text: 'Боль: поиск ПИН вручную', tone: 'danger' },
          miniWire: 'home-asis',
          noteTitle: 'Незавершённый онбординг карты',
          noteText:
            'На главной «Карты» и на рубашке карты нет подсказки об установке ПИН-кода — клиенту нужно провалиться в карту, открыть «Меню ···» и найти «Установка ПИН-кода» вручную.',
          noteBadge: {
            text: 'Боль: клиенту нужно самому искать установку ПИН-кода в меню',
            tone: 'danger',
          },
        },
      ],
    },

    stage1: {
      id: 'stage1',
      shortName: 'Этап 1',
      title: 'Этап 1: ПИН на главной и рубашке карты (поверх AS-IS)',
      subtitle: 'Веб-активация как в AS-IS, но в ДБО добавлены «Установите ПИН-код» на главной и кнопка на рубашке карты',
      totalSms: 3,
      hasWebStep: true,
      environments: ['SMS', 'Браузер', 'App Store', 'ДБО'],
      steps: [
        ...ASIS_EARLY_STEPS.map((s) => ({ ...s, id: `stage1-${s.stepNumber}` })),
        {
          id: 'stage1-9',
          stepNumber: 9,
          title: 'ДБО: главная («Карты»)',
          shortDesc: 'На карточке продукта написано «Установите ПИН-код»',
          env: 'ДБО',
          smsCount: 3,
          smsBadge: null,
          goodBadge: { text: 'Подсказка «Установите ПИН-код»', tone: 'success' },
          miniWire: 'home-pin-hint',
          noteTitle: 'Этап 1: призыв прямо на главной «Карты»',
          noteText:
            'Путь активации пока как в AS-IS, но на карточке продукта на главной сразу написано «Установите ПИН-код». Клик ведёт на страницу продукта с рубашкой карты.',
          noteBadge: { text: 'Быстрый релиз · решает поиск ПИН', tone: 'success' },
        },
        {
          id: 'stage1-10',
          stepNumber: 10,
          title: 'ДБО: страница продукта',
          shortDesc: 'На рубашке текст и кнопка «Установить ПИН-код»',
          env: 'ДБО',
          smsCount: 3,
          smsBadge: null,
          goodBadge: { text: 'Кнопка на рубашке → ПИН', tone: 'success' },
          miniWire: 'sleeve',
          noteTitle: 'Призыв и кнопка прямо на рубашке карты',
          noteText:
            'На рубашке карты текст «Установите ПИН-код, чтобы пользоваться картой» и кнопка «Установить ПИН-код» — без поиска в меню.',
          noteBadge: { text: '1 клик до установки ПИН-кода', tone: 'success' },
        },
        {
          id: 'stage1-11',
          stepNumber: 11,
          title: 'ДБО: установка ПИН-кода',
          shortDesc: 'Ввод 4 цифр ПИН-кода и готовность карты',
          env: 'ДБО',
          smsCount: 3,
          smsBadge: null,
          goodBadge: { text: 'Этап 1 · ПИН задан', tone: 'success' },
          miniWire: 'pin',
          noteTitle: 'Завершение Этапа 1',
          noteText:
            'Клиент устанавливает ПИН-код. Веб-этап и 3 SMS пока сохраняются — они убираются на Этапе 2.',
          noteBadge: { text: 'Этап 1: снята боль поиска ПИН в меню', tone: 'success' },
        },
      ],
    },

    stage2: {
      id: 'stage2',
      shortName: 'Этап 2',
      title: 'Этап 2: Подписание в ДБО + ПИН с главной и рубашки',
      subtitle: 'Убираем браузер и 1 SMS; подписание в ДБО → главная «Установите ПИН-код» → рубашка → установка ПИН',
      totalSms: 2,
      hasWebStep: false,
      environments: ['SMS', 'App Store', 'ДБО'],
      steps: [
        ...DBO_EARLY_STEPS.map((s) => ({ ...s, id: `stage2-${s.stepNumber}` })),
        {
          id: 'stage2-7',
          stepNumber: 7,
          title: 'ДБО: главная («Карты»)',
          shortDesc: 'На карточке продукта написано «Установите ПИН-код»',
          env: 'ДБО',
          smsCount: 2,
          smsBadge: null,
          goodBadge: { text: 'Подсказка «Установите ПИН-код»', tone: 'success' },
          miniWire: 'home-pin-hint',
          noteTitle: 'После подписания — главная с призывом про ПИН',
          noteText:
            'После подписания документов в ДБО клиент попадает на главную «Карты», где на карточке продукта написано «Установите ПИН-код».',
          noteBadge: { text: '0 веб-экранов · 2 SMS (−33%)', tone: 'success' },
        },
        {
          id: 'stage2-8',
          stepNumber: 8,
          title: 'ДБО: страница продукта',
          shortDesc: 'На рубашке текст и кнопка «Установить ПИН-код»',
          env: 'ДБО',
          smsCount: 2,
          smsBadge: null,
          goodBadge: { text: 'Кнопка на рубашке → ПИН', tone: 'success' },
          miniWire: 'sleeve',
          noteTitle: 'Страница продукта с рубашкой карты',
          noteText:
            'На рубашке карты отображается текст «Установите ПИН-код, чтобы пользоваться картой» и кнопка «Установить ПИН-код».',
          noteBadge: { text: '1 клик до установки ПИН-кода', tone: 'success' },
        },
        {
          id: 'stage2-9',
          stepNumber: 9,
          title: 'ДБО: установка ПИН-кода',
          shortDesc: 'Ввод 4 цифр ПИН-кода и готовность карты',
          env: 'ДБО',
          smsCount: 2,
          smsBadge: null,
          goodBadge: { text: 'Этап 2 · Карта готова', tone: 'success' },
          miniWire: 'pin',
          noteTitle: 'Завершение Этапа 2',
          noteText:
            'Веб-этап и лишняя SMS уже убраны (2 SMS, 3 среды). На Этапе 3 установка ПИН-кода переносится сразу после подписания.',
          noteBadge: { text: 'Этап 2: 2 SMS · 3 среды · 9 шагов', tone: 'success' },
        },
      ],
    },

    stage3: {
      id: 'stage3',
      shortName: 'Этап 3 (Целевой)',
      title: 'Этап 3 (Целевой): Подписание в ДБО + ПИН сразу в потоке',
      subtitle: 'Установка ПИН-кода сразу после подписания; при «Пропустить» — подсказка на главной и кнопка на рубашке',
      totalSms: 2,
      hasWebStep: false,
      environments: ['SMS', 'App Store', 'ДБО'],
      steps: [
        ...DBO_EARLY_STEPS.map((s) => ({ ...s, id: `stage3-${s.stepNumber}` })),
        {
          id: 'stage3-7',
          stepNumber: 7,
          title: 'ДБО: установка ПИН-кода',
          shortDesc: 'Сразу после подписания («Сохранить» или «Пропустить»)',
          env: 'ДБО',
          smsCount: 2,
          smsBadge: null,
          goodBadge: { text: 'ПИН сразу в потоке', tone: 'success' },
          miniWire: 'pin',
          noteTitle: 'Целевой шаг: ПИН сразу после подписания',
          noteText:
            'Клиент может задать ПИН-код сразу в потоке. Если нажать «Пропустить», на главной останется «Установите ПИН-код» → рубашка карты с кнопкой «Установить ПИН-код».',
          noteBadge: { text: 'Максимум конверсии в готовую карту', tone: 'success' },
        },
        {
          id: 'stage3-8',
          stepNumber: 8,
          title: 'ДБО: главная («Карты»)',
          shortDesc: 'Карта готова (или «Установите ПИН-код» при пропуске)',
          env: 'ДБО',
          smsCount: 2,
          smsBadge: null,
          goodBadge: { text: 'Целевой · 8 шагов', tone: 'success' },
          miniWire: 'home-tobe',
          noteTitle: 'Целевой путь завершён',
          noteText:
            'Если ПИН задан — карта сразу готова к оплате. Если пропущен — на карточке «Установите ПИН-код» с провалом на рубашку и кнопкой «Установить ПИН-код».',
          noteBadge: { text: 'Итог: 2 SMS · 3 среды · 8 экранов', tone: 'success' },
        },
      ],
    },
  };

  const state = {
    mode: 'compare', // 'compare' | 'asis' | 'stage1' | 'stage2' | 'stage3'
    steps: { asis: 0, stage1: 0, stage2: 0, stage3: 0 },
    consent: { asis: true, stage1: true, stage2: true, stage3: true },
    docExpanded: { asis: false, stage1: false, stage2: false, stage3: false },
    otpWeb: { asis: '', stage1: '' },
    otpDbo: { asis: '', stage1: '', stage2: '', stage3: '' },
    passcode: { asis: '', stage1: '', stage2: '', stage3: '' },
    phoneInput: '+7 (999) 123-45-67',
    biometricsEnabled: true,

    // AS-IS home subviews
    asisHomeSubview: 'home', // 'home' | 'card' | 'menu' | 'pin'
    asisPinDigits: '',
    asisPinSet: false,

    // Stage 1 PIN state
    stage1PinDigits: '',
    stage1PinSaved: false,

    // Stage 2 PIN state
    stage2PinDigits: '',
    stage2PinSaved: false,

    // Stage 3 PIN & skip fallback state
    stage3PinDigits: '',
    stage3PinStatus: 'saved', // 'saved' | 'skipped'
    stage3HomeSubview: 'home', // 'home' | 'card'

    validationError: '',
  };

  const root = document.getElementById('app-root');
  const modeButtons = Array.from(document.querySelectorAll('.mode-btn'));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getStepIndex(scenarioId) {
    return state.steps[scenarioId] || 0;
  }

  function setStepIndex(scenarioId, idx) {
    state.steps[scenarioId] = idx;
    if (scenarioId === 'asis') state.asisHomeSubview = 'home';
    if (scenarioId === 'stage3') state.stage3HomeSubview = 'home';
  }

  function setMode(newMode, targetStep) {
    state.mode = newMode;
    state.validationError = '';
    if (typeof targetStep === 'number' && SCENARIOS[newMode]) {
      setStepIndex(newMode, targetStep);
    }
    updateHeaderTabs();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHeaderTabs() {
    modeButtons.forEach((btn) => {
      const active = btn.dataset.mode === state.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function resetScenario(scenarioId) {
    state.validationError = '';
    state.steps[scenarioId] = 0;
    state.consent[scenarioId] = true;
    state.docExpanded[scenarioId] = false;
    if (scenarioId in state.otpWeb) state.otpWeb[scenarioId] = '';
    state.otpDbo[scenarioId] = '';
    state.passcode[scenarioId] = '';

    if (scenarioId === 'asis') {
      state.asisHomeSubview = 'home';
      state.asisPinDigits = '';
      state.asisPinSet = false;
    } else if (scenarioId === 'stage1') {
      state.stage1PinDigits = '';
      state.stage1PinSaved = false;
    } else if (scenarioId === 'stage2') {
      state.stage2PinDigits = '';
      state.stage2PinSaved = false;
    } else if (scenarioId === 'stage3') {
      state.stage3PinDigits = '';
      state.stage3PinStatus = 'saved';
      state.stage3HomeSubview = 'home';
    }
    render();
  }

  function goToStep(scenarioId, nextIndex) {
    const scenario = SCENARIOS[scenarioId];
    if (!scenario) return;
    const bounded = Math.max(0, Math.min(scenario.steps.length - 1, nextIndex));
    state.validationError = '';
    setStepIndex(scenarioId, bounded);
    render();
  }

  /* ========================================================================
     Mini Wireframe Thumbnails for Comparison Swimlanes
     ======================================================================== */
  function renderMiniWire(type) {
    switch (type) {
      case 'sms':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar mini-wire__bar--short"></div>
            <div class="mini-wire__box">SMS: ссылка →</div>
            <div class="mini-wire__bar"></div>
          </div>`;
      case 'docs':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar mini-wire__bar--full"></div>
            <div class="mini-wire__box">PDF + [✓]</div>
            <div class="mini-wire__cta"></div>
          </div>`;
      case 'otp':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar"></div>
            <div class="mini-wire__box">• • • •</div>
            <div class="mini-wire__cta"></div>
          </div>`;
      case 'dropoff':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar mini-wire__bar--short"></div>
            <div class="mini-wire__box">Активна! → Store</div>
            <div class="mini-wire__cta"></div>
          </div>`;
      case 'store':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar"></div>
            <div class="mini-wire__box">[App] ДБО 4.8★</div>
            <div class="mini-wire__cta"></div>
          </div>`;
      case 'phone':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar mini-wire__bar--short"></div>
            <div class="mini-wire__box">+7 (999) •••</div>
            <div class="mini-wire__cta"></div>
          </div>`;
      case 'passcode':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar"></div>
            <div class="mini-wire__box">Код [ • • • • ]</div>
            <div class="mini-wire__cta"></div>
          </div>`;
      case 'pin':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar"></div>
            <div class="mini-wire__box">ПИН [ • • • • ]</div>
            <div class="mini-wire__cta"></div>
          </div>`;
      case 'home-asis':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar mini-wire__bar--short"></div>
            <div class="mini-wire__box">Карты · ПИН ?</div>
            <div class="mini-wire__bar mini-wire__bar--full"></div>
          </div>`;
      case 'home-pin-hint':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar mini-wire__bar--short"></div>
            <div class="mini-wire__box">Установите ПИН</div>
            <div class="mini-wire__bar mini-wire__bar--full"></div>
          </div>`;
      case 'sleeve':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar mini-wire__bar--short"></div>
            <div class="mini-wire__box">Рубашка + ПИН</div>
            <div class="mini-wire__cta"></div>
          </div>`;
      case 'home-tobe':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar mini-wire__bar--short"></div>
            <div class="mini-wire__box">Карты · Готова ✓</div>
            <div class="mini-wire__bar mini-wire__bar--full"></div>
          </div>`;
      default:
        return `<div class="mini-wire"><div class="mini-wire__box">Экран</div></div>`;
    }
  }

  /* ========================================================================
     Render: Comparison View (AS-IS + 3 Stages + Summary Dashboard)
     ======================================================================== */
  function renderSwimlane(scenario) {
    const smsTone = scenario.totalSms >= 3 ? 'danger' : 'success';
    const envTone = scenario.hasWebStep ? 'warn' : 'success';

    const cardsHtml = scenario.steps
      .map((step, idx) => {
        const badges = [];
        if (step.smsBadge) {
          badges.push(
            `<span class="badge badge--${step.smsBadge.tone}">${escapeHtml(step.smsBadge.text)}</span>`
          );
        }
        if (step.alertBadge) {
          badges.push(
            `<span class="badge badge--${step.alertBadge.tone}">${escapeHtml(step.alertBadge.text)}</span>`
          );
        }
        if (step.goodBadge) {
          badges.push(
            `<span class="badge badge--${step.goodBadge.tone}">${escapeHtml(step.goodBadge.text)}</span>`
          );
        }

        const cardModifier = step.alertBadge
          ? ' step-card--alert'
          : step.goodBadge || (step.smsBadge && step.smsBadge.tone === 'success')
          ? ' step-card--good'
          : '';

        const arrow =
          idx < scenario.steps.length - 1
            ? `<div class="track-arrow" aria-hidden="true">→</div>`
            : '';

        return `
          <button
            type="button"
            class="step-card${cardModifier}"
            data-open-scenario="${scenario.id}"
            data-open-step="${idx}"
            title="Открыть шаг ${step.stepNumber} в интерактивном симуляторе"
          >
            <div class="step-card__top">
              <span class="step-card__num">#${step.stepNumber}</span>
              <span class="env-pill">${escapeHtml(step.env)}</span>
            </div>
            ${renderMiniWire(step.miniWire)}
            <div class="step-card__title">${escapeHtml(step.title)}</div>
            <div class="step-card__desc">${escapeHtml(step.shortDesc)}</div>
            ${badges.length ? `<div class="step-card__badges">${badges.join('')}</div>` : ''}
          </button>
          ${arrow}
        `;
      })
      .join('');

    return `
      <section class="swimlane" aria-label="${escapeHtml(scenario.title)}">
        <div class="swimlane__header">
          <div class="swimlane__title-group">
            <h2 class="swimlane__title">${escapeHtml(scenario.title)}</h2>
            <span class="swimlane__subtitle">${escapeHtml(scenario.subtitle)}</span>
          </div>
          <div class="swimlane__meta">
            <span class="badge badge--mono badge--${smsTone}">${scenario.totalSms} SMS</span>
            <span class="badge badge--mono badge--${envTone}">${scenario.environments.length} среды: ${scenario.environments.join(' → ')}</span>
            <span class="badge badge--mono">${scenario.steps.length} экранов</span>
            <button
              type="button"
              class="btn btn--sm ${scenario.id === 'stage3' ? '' : 'btn--secondary'}"
              data-open-scenario="${scenario.id}"
              data-open-step="0"
            >
              Пройти ${scenario.shortName} →
            </button>
          </div>
        </div>
        <div class="track-scroll">
          <div class="track">${cardsHtml}</div>
        </div>
      </section>
    `;
  }

  function renderCompareView() {
    return `
      <div class="compare-layout">
        <div class="compare-intro">
          <p class="compare-intro__text">
            <strong>Дорожная карта активации карты (AS-IS → 3 этапа):</strong>
            <strong>Этап 1</strong> добавляет «Установите ПИН-код» на главную и рубашку карты поверх AS-IS;
            <strong>Этап 2</strong> переносит подписание в ДБО без браузера и экономит SMS;
            <strong>Этап 3 (Целевой)</strong> добавляет установку ПИН-кода сразу после подписания (с фолбэком на главной и рубашке при «Пропустить»).
          </p>
          <div class="legend-row">
            <span class="badge badge--danger">Проблемная зона / лишняя SMS</span>
            <span class="badge badge--success">Улучшение / целевой шаг</span>
          </div>
        </div>

        ${renderSwimlane(SCENARIOS.asis)}
        ${renderSwimlane(SCENARIOS.stage1)}
        ${renderSwimlane(SCENARIOS.stage2)}
        ${renderSwimlane(SCENARIOS.stage3)}

        <section class="summary-panel" aria-label="Итоговое сравнение AS-IS и 3 этапов">
          <div class="summary-panel__header">
            <h2 class="summary-panel__title">Итоговое сравнение (Dashboard / Summary)</h2>
            <div class="legend-row">
              <button type="button" class="btn btn--secondary btn--sm" data-open-scenario="asis" data-open-step="0">
                AS-IS
              </button>
              <button type="button" class="btn btn--secondary btn--sm" data-open-scenario="stage1" data-open-step="0">
                Этап 1
              </button>
              <button type="button" class="btn btn--secondary btn--sm" data-open-scenario="stage2" data-open-step="0">
                Этап 2
              </button>
              <button type="button" class="btn btn--sm" data-open-scenario="stage3" data-open-step="0">
                Этап 3 (Целевой)
              </button>
            </div>
          </div>

          <div class="kpi-grid">
            <div class="kpi-card">
              <span class="kpi-card__label">Количество SMS</span>
              <div class="kpi-card__values">
                <span class="kpi-old">3 SMS</span>
                <span class="kpi-arrow">→</span>
                <span class="kpi-new">2 SMS</span>
              </div>
              <span class="badge badge--success" style="width: fit-content;">−33% начиная с Этапа 2</span>
            </div>

            <div class="kpi-card">
              <span class="kpi-card__label">Веб-этап (браузер)</span>
              <div class="kpi-card__values">
                <span class="kpi-old">2 экрана</span>
                <span class="kpi-arrow">→</span>
                <span class="kpi-new">0 экранов</span>
              </div>
              <span class="badge badge--success" style="width: fit-content;">Убираем на Этапе 2</span>
            </div>

            <div class="kpi-card">
              <span class="kpi-card__label">Экраны (AS-IS → Э3)</span>
              <div class="kpi-card__values">
                <span class="kpi-old">9</span>
                <span class="kpi-arrow">→</span>
                <span class="kpi-new">8</span>
              </div>
              <span class="badge badge--success" style="width: fit-content;">3 среды вместо 4</span>
            </div>

            <div class="kpi-card">
              <span class="kpi-card__label">Установка ПИН-кода</span>
              <div class="kpi-card__values" style="font-family: var(--font-sans); font-size: 13px;">
                <span class="kpi-new">Рубашка (Э1–Э2) → Поток (Э3)</span>
              </div>
              <span class="badge badge--success" style="width: fit-content;">С фолбэком при «Пропустить»</span>
            </div>
          </div>

          <div class="summary-table-wrap">
            <table class="summary-table">
              <thead>
                <tr>
                  <th>Метрика / этап</th>
                  <th>AS-IS</th>
                  <th>Этап 1</th>
                  <th>Этап 2</th>
                  <th>Этап 3 (Целевой)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Количество SMS</td>
                  <td><span class="badge badge--danger badge--mono">3 SMS</span></td>
                  <td><span class="badge badge--danger badge--mono">3 SMS</span></td>
                  <td><span class="badge badge--success badge--mono">2 SMS (−33%)</span></td>
                  <td><span class="badge badge--success badge--mono">2 SMS (−33%)</span></td>
                </tr>
                <tr>
                  <td>Веб-этап (браузер)</td>
                  <td><span class="badge badge--warn">2 экрана</span></td>
                  <td><span class="badge badge--warn">2 экрана</span></td>
                  <td><span class="badge badge--success">0 экранов</span></td>
                  <td><span class="badge badge--success">0 экранов</span></td>
                </tr>
                <tr>
                  <td>Экраны / среды</td>
                  <td><span class="badge badge--mono">9 · 4 среды</span></td>
                  <td><span class="badge badge--mono">11 · 4 среды</span></td>
                  <td><span class="badge badge--success badge--mono">9 · 3 среды</span></td>
                  <td><span class="badge badge--success badge--mono">8 · 3 среды</span></td>
                </tr>
                <tr>
                  <td>Установка ПИН-кода</td>
                  <td><span class="badge badge--danger badge--wrap">Поиск вручную в меню</span></td>
                  <td><span class="badge badge--success badge--wrap">На главной «Установите ПИН-код» → рубашка + кнопка</span></td>
                  <td><span class="badge badge--success badge--wrap">На главной «Установите ПИН-код» → рубашка + кнопка</span></td>
                  <td><span class="badge badge--success badge--wrap">Сразу после подписания (при «Пропустить» — на главной и рубашке)</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  /* ========================================================================
     Shared Wireframe Helpers
     ======================================================================== */
  function renderPhoneEnvBar(step) {
    if (step.env === 'SMS') {
      return `
        <div class="phone-env-bar">
          <span>‹ Сообщения</span>
          <span class="env-pill">SMS</span>
        </div>`;
    }
    if (step.env === 'Браузер') {
      return `
        <div class="phone-env-bar">
          <span class="browser-url-bar">🔒 bank.example/activate/94k2</span>
          <span class="env-pill">Браузер</span>
        </div>`;
    }
    if (step.env === 'App Store') {
      return `
        <div class="phone-env-bar">
          <span>‹ App Store</span>
          <span class="env-pill">App Store</span>
        </div>`;
    }
    return `
      <div class="phone-env-bar">
        <span>Мобильный банк</span>
        <span class="env-pill">ДБО</span>
      </div>`;
  }

  function renderCardsHomeList({ cardAction, pinCtaText, statusPillHtml }) {
    return `
      <div class="cards-home-head">
        <h3 class="cards-home-head__title">Карты</h3>
        <span class="cards-home-head__action">Оформить</span>
      </div>

      <div class="cards-list">
        <button type="button" class="card-row card-row--clickable" data-action="${cardAction}">
          <div class="card-thumb">debit</div>
          <div class="card-row__info">
            <div class="card-row__top">
              <span class="card-row__balance">0,00 ₽</span>
              <span class="card-row__chevron">›</span>
            </div>
            <span class="card-row__name">Пластик</span>
            <div class="card-chips">
              <span class="card-chip"><span class="card-chip__net">МИР</span> 4821</span>
              ${statusPillHtml || ''}
            </div>
            ${
              pinCtaText
                ? `<div class="card-row__pin-cta"><span>${escapeHtml(pinCtaText)}</span><span>→</span></div>`
                : ''
            }
          </div>
        </button>

        <div class="card-row card-row--muted" aria-hidden="true">
          <div class="card-thumb card-thumb--muted">card</div>
          <div class="card-row__info">
            <span class="card-row__balance" style="font-size: 14px; color: var(--ink-muted);">1 350,57 ₽</span>
            <span class="card-row__name">Премиальная карта</span>
            <div class="card-chips">
              <span class="card-chip"><span class="card-chip__net">МИР</span> 3938</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderProductSleeveWithPinCta({ backAction, pinButtonAction, badgeText }) {
    return `
      <div class="wf-subview-header">
        <button type="button" class="btn btn--secondary btn--sm" data-action="${backAction}">
          ← Карты
        </button>
        <span class="badge badge--success">${escapeHtml(badgeText)}</span>
      </div>

      <div class="card-sleeve">
        <div class="bank-card-wire__top">
          <span>Пластик · МИР</span>
          <span class="badge badge--success">Активна</span>
        </div>
        <div class="bank-card-wire__balance">0,00 ₽</div>
        <div class="card-sleeve__pin-banner">
          <span>Установите ПИН-код, чтобы пользоваться картой</span>
          <button type="button" class="card-sleeve__pin-btn" data-action="${pinButtonAction}">
            Установить ПИН-код
          </button>
        </div>
        <div class="bank-card-wire__num">
          <span>•••• •••• •••• 4821</span>
          <span>12/29</span>
        </div>
      </div>

      <div class="quick-actions">
        <div class="quick-action-btn">Пополнить</div>
        <div class="quick-action-btn">Перевести</div>
        <div class="quick-action-btn">Меню ···</div>
      </div>
    `;
  }

  function renderPasscodeScreen(scenarioId) {
    const digits = state.passcode[scenarioId] || '';
    const dots = [0, 1, 2, 3]
      .map((i) => {
        const ch = digits[i] || '';
        return `<div class="pin-dot ${ch ? 'is-filled' : ''}">${ch ? '•' : ''}</div>`;
      })
      .join('');

    return `
      <div class="badge badge--wrap">Безопасность входа в приложение ДБО</div>
      <h3 class="wf-title">Придумайте код-пароль</h3>
      <p class="wf-subtitle">4 цифры для быстрого входа в мобильный банк (не ПИН-код карты).</p>

      <div class="pin-dots" aria-label="Поле ввода 4 цифр код-пароля">
        ${dots}
      </div>

      <div style="display: flex; justify-content: center;">
        <button type="button" class="autofill-chip" data-action="passcode-quickfill">
          Быстрый ввод: <code>2580</code>
        </button>
      </div>

      <div class="mini-keypad" aria-label="Цифровая клавиатура код-пароля">
        ${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫']
          .map((key) => `<button type="button" class="keypad-btn" data-pin-key="${key}">${key}</button>`)
          .join('')}
      </div>

      <label class="wf-checkbox" style="padding: 6px 9px;">
        <input type="checkbox" data-action="toggle-biometrics" ${state.biometricsEnabled ? 'checked' : ''} />
        <span>Использовать Face ID / Touch ID для входа</span>
      </label>

      <div class="phone-footer-actions">
        <button type="button" class="btn btn--full" data-action="save-passcode">
          Сохранить код-пароль
        </button>
      </div>
    `;
  }

  function renderWebActivationEarlySteps(scenarioId, stepIndex) {
    switch (stepIndex) {
      case 0:
        return `
          <div class="badge badge--warn badge--wrap">SMS #1 · Входящее сообщение со ссылкой</div>
          <div class="sms-bubble">
            <div class="sms-bubble__sender">
              <span>BANK · SMS</span>
              <span>сейчас</span>
            </div>
            <p class="sms-bubble__text">
              Карта получена. Для активации перейдите по ссылке и подпишите документы:
            </p>
            <button type="button" class="sms-link-btn" data-action="next">
              🔗 https://bank.example/activate/94k2
            </button>
          </div>
          <p class="wf-subtitle" style="text-align: center; margin-top: 8px;">
            Нажмите на ссылку в сообщении, чтобы открыть веб-страницу активации
          </p>
        `;

      case 1:
        return `
          <h3 class="wf-title">Активация карты</h3>
          <p class="wf-subtitle">Ознакомьтесь с документами и подпишите их для активации карты.</p>

          <div class="wf-card">
            <div class="doc-item">
              <div>
                <div class="doc-item__name">Заявление на выпуск и обслуживание</div>
                <div class="doc-item__meta">PDF · 240 КБ</div>
              </div>
              <button type="button" class="btn btn--secondary btn--sm" data-action="toggle-doc">
                ${state.docExpanded[scenarioId] ? 'Скрыть' : 'Открыть'}
              </button>
            </div>
            <div class="doc-item">
              <div>
                <div class="doc-item__name">Тарифный план по карте</div>
                <div class="doc-item__meta">PDF · 180 КБ</div>
              </div>
              <span class="doc-item__meta">превью</span>
            </div>
            ${
              state.docExpanded[scenarioId]
                ? `
                <div class="doc-preview-box">
                  <strong>Превью документа (wireframe)</strong>
                  <div class="wire-line" style="width: 92%;"></div>
                  <div class="wire-line" style="width: 80%;"></div>
                  <div class="wire-line" style="width: 68%;"></div>
                </div>`
                : ''
            }
          </div>

          <label class="wf-checkbox">
            <input type="checkbox" data-action="toggle-consent" ${state.consent[scenarioId] ? 'checked' : ''} />
            <span>Я ознакомлен(а) с документами и согласен(на) с условиями обслуживания карты</span>
          </label>
          ${state.validationError ? `<p class="validation-hint">${escapeHtml(state.validationError)}</p>` : ''}

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="web-sign">
              Подписать
            </button>
          </div>
        `;

      case 2:
        return `
          <div class="badge badge--danger badge--wrap">SMS #2 · OTP-код для подписания в браузере</div>
          <h3 class="wf-title">Подтверждение подписания</h3>
          <p class="wf-subtitle">
            Введите код из SMS (4–6 цифр), отправленный на номер ${escapeHtml(state.phoneInput)}.
          </p>

          <div class="wf-field">
            <label class="wf-label" for="${scenarioId}-web-otp">Код из SMS</label>
            <input
              id="${scenarioId}-web-otp"
              class="wf-input wf-input--code"
              type="text"
              inputmode="numeric"
              maxlength="6"
              placeholder="4829"
              value="${escapeHtml(state.otpWeb[scenarioId])}"
              data-input-group="otpWeb"
              data-autofill-click="4829"
            />
            <button type="button" class="autofill-chip" data-autofill-group="otpWeb" data-autofill-val="4829">
              Из SMS: <code>4829</code> — подставить по клику
            </button>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="confirm-web-otp">
              Подтвердить
            </button>
          </div>
        `;

      case 3:
        return `
          <div class="wf-alert-box wf-alert-box--danger">
            ⚠ Точка потери конверсии
          </div>

          <div class="wf-card" style="text-align: center; padding: 18px 14px;">
            <div style="font-size: 24px; font-weight: 700;">✓</div>
            <h3 class="wf-title">Карта активирована!</h3>
            <p class="wf-subtitle">Документы успешно подписаны в браузере.</p>
          </div>

          <div class="wf-card wf-card--dashed">
            <strong style="font-size: 13px;">Установите мобильное приложение</strong>
            <p class="wf-subtitle">
              Установите приложение, чтобы видеть баланс, историю операций и пополнять карту.
            </p>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="next">
              Перейти в App Store
            </button>
          </div>
        `;

      case 4:
        return `
          <div class="wf-card">
            <div class="store-head">
              <div class="store-icon">ДБО</div>
              <div class="store-meta">
                <strong style="font-size: 15px;">Мобильный банк (ДБО)</strong>
                <span class="wf-subtitle">Финансы · Управление картами</span>
                <span class="badge" style="width: fit-content; margin-top: 2px;">Бесплатно</span>
              </div>
            </div>

            <div class="store-stats">
              <div><strong>4.8 ★</strong>Оценка</div>
              <div><strong>4+</strong>Возраст</div>
              <div><strong>Финансы</strong>Категория</div>
            </div>

            <div class="store-shots">
              <div class="store-shot">Экран<br/>баланса</div>
              <div class="store-shot">Переводы<br/>и платежи</div>
              <div class="store-shot">Настройки<br/>карты</div>
            </div>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="next">
              Загрузить / Открыть
            </button>
          </div>
        `;

      case 5:
        return `
          <h3 class="wf-title">Вход в мобильный банк</h3>
          <p class="wf-subtitle">Укажите номер телефона для авторизации в приложении ДБО.</p>

          <div class="wf-field">
            <label class="wf-label" for="${scenarioId}-phone">Номер телефона</label>
            <input
              id="${scenarioId}-phone"
              class="wf-input"
              type="tel"
              value="${escapeHtml(state.phoneInput)}"
              data-input="phoneInput"
            />
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="next">
              Далее
            </button>
          </div>
        `;

      case 6:
        return `
          <div class="badge badge--danger badge--wrap">SMS #3 · Повторная SMS для авторизации в ДБО</div>
          <h3 class="wf-title">Подтверждение входа</h3>
          <p class="wf-subtitle">
            Введите код из SMS для авторизации на номер ${escapeHtml(state.phoneInput)}.
          </p>

          <div class="wf-field">
            <label class="wf-label" for="${scenarioId}-dbo-otp">Код из SMS</label>
            <input
              id="${scenarioId}-dbo-otp"
              class="wf-input wf-input--code"
              type="text"
              inputmode="numeric"
              maxlength="6"
              placeholder="7315"
              value="${escapeHtml(state.otpDbo[scenarioId])}"
              data-input-group="otpDbo"
              data-autofill-click="7315"
            />
            <button type="button" class="autofill-chip" data-autofill-group="otpDbo" data-autofill-val="7315">
              Из SMS: <code>7315</code> — подставить по клику
            </button>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="confirm-dbo-otp">
              Войти
            </button>
          </div>
        `;

      case 7:
        return renderPasscodeScreen(scenarioId);

      default:
        return '';
    }
  }

  function renderDboActivationEarlySteps(scenarioId, stepIndex) {
    switch (stepIndex) {
      case 0:
        return `
          <div class="wf-alert-box wf-alert-box--success">
            SMS #1 · Прямой переход к установке ДБО без веб-этапа
          </div>
          <div class="sms-bubble">
            <div class="sms-bubble__sender">
              <span>BANK · SMS</span>
              <span>сейчас</span>
            </div>
            <p class="sms-bubble__text">
              Карта получена. Установите приложение и активируйте карту:
            </p>
            <button type="button" class="sms-link-btn" data-action="next">
              🔗 https://bank.example/app
            </button>
          </div>
          <p class="wf-subtitle" style="text-align: center; margin-top: 8px;">
            Нажмите на ссылку в SMS, чтобы сразу перейти в App Store и установить ДБО
          </p>
        `;

      case 1:
        return `
          <div class="wf-alert-box wf-alert-box--success">
            Прямой переход из SMS в App Store — без промежуточной веб-страницы
          </div>

          <div class="wf-card">
            <div class="store-head">
              <div class="store-icon">ДБО</div>
              <div class="store-meta">
                <strong style="font-size: 15px;">Мобильный банк (ДБО)</strong>
                <span class="wf-subtitle">Финансы · Активация карты внутри</span>
                <span class="badge" style="width: fit-content; margin-top: 2px;">Бесплатно</span>
              </div>
            </div>

            <div class="store-stats">
              <div><strong>4.8 ★</strong>Оценка</div>
              <div><strong>4+</strong>Возраст</div>
              <div><strong>Финансы</strong>Категория</div>
            </div>

            <div class="store-shots">
              <div class="store-shot">Активация<br/>в 1 клик</div>
              <div class="store-shot">Установка<br/>ПИН-кода</div>
              <div class="store-shot">Баланс и<br/>пополнение</div>
            </div>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="next">
              Загрузить / Открыть
            </button>
          </div>
        `;

      case 2:
        return `
          <h3 class="wf-title">Вход в мобильный банк</h3>
          <p class="wf-subtitle">Введите номер телефона для входа и активации новой карты.</p>

          <div class="wf-field">
            <label class="wf-label" for="${scenarioId}-phone">Номер телефона</label>
            <input
              id="${scenarioId}-phone"
              class="wf-input"
              type="tel"
              value="${escapeHtml(state.phoneInput)}"
              data-input="phoneInput"
            />
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="next">
              Далее
            </button>
          </div>
        `;

      case 3:
        return `
          <div class="wf-alert-box wf-alert-box--success">
            ✓ SMS #2 · Единственный OTP за весь путь (нет SMS в браузере)
          </div>
          <h3 class="wf-title">Подтверждение входа</h3>
          <p class="wf-subtitle">
            Введите код из SMS, отправленный на номер ${escapeHtml(state.phoneInput)}.
          </p>

          <div class="wf-field">
            <label class="wf-label" for="${scenarioId}-dbo-otp">Код из SMS</label>
            <input
              id="${scenarioId}-dbo-otp"
              class="wf-input wf-input--code"
              type="text"
              inputmode="numeric"
              maxlength="6"
              placeholder="5904"
              value="${escapeHtml(state.otpDbo[scenarioId])}"
              data-input-group="otpDbo"
              data-autofill-click="5904"
            />
            <button type="button" class="autofill-chip" data-autofill-group="otpDbo" data-autofill-val="5904">
              Из SMS: <code>5904</code> — подставить по клику
            </button>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="confirm-dbo-otp">
              Войти
            </button>
          </div>
        `;

      case 4:
        return renderPasscodeScreen(scenarioId);

      case 5:
        return `
          <div class="badge badge--success badge--wrap">Подписание в ДБО · без дополнительной SMS</div>
          <h3 class="wf-title">Подпишите документы по карте</h3>
          <p class="wf-subtitle">Ознакомьтесь с документами — карта активируется сразу после подписания.</p>

          <div class="wf-card">
            <div class="doc-item">
              <div>
                <div class="doc-item__name">Заявление на выпуск и обслуживание</div>
                <div class="doc-item__meta">PDF · 240 КБ</div>
              </div>
              <button type="button" class="btn btn--secondary btn--sm" data-action="toggle-doc">
                ${state.docExpanded[scenarioId] ? 'Скрыть' : 'Открыть'}
              </button>
            </div>
            <div class="doc-item">
              <div>
                <div class="doc-item__name">Тарифный план по карте</div>
                <div class="doc-item__meta">PDF · 180 КБ</div>
              </div>
              <span class="doc-item__meta">превью</span>
            </div>
            ${
              state.docExpanded[scenarioId]
                ? `
                <div class="doc-preview-box">
                  <strong>Превью документа (wireframe)</strong>
                  <div class="wire-line" style="width: 90%;"></div>
                  <div class="wire-line" style="width: 78%;"></div>
                  <div class="wire-line" style="width: 64%;"></div>
                </div>`
                : ''
            }
          </div>

          <label class="wf-checkbox">
            <input type="checkbox" data-action="toggle-consent" ${state.consent[scenarioId] ? 'checked' : ''} />
            <span>Согласен(на) с условиями и подписываю документы</span>
          </label>
          ${state.validationError ? `<p class="validation-hint">${escapeHtml(state.validationError)}</p>` : ''}

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="dbo-sign">
              Подписать и активировать
            </button>
          </div>
        `;

      default:
        return '';
    }
  }

  function renderPinEntryStep({ digits, quickAction, saveAction, skipAction, badgeText, subtitle }) {
    const dots = [0, 1, 2, 3]
      .map((i) => {
        const ch = digits[i] || '';
        return `<div class="pin-dot ${ch ? 'is-filled' : ''}">${ch ? '•' : ''}</div>`;
      })
      .join('');

    return `
      <div class="badge badge--success badge--wrap">${escapeHtml(badgeText)}</div>
      <h3 class="wf-title">Придумайте ПИН-код для карты</h3>
      <p class="wf-subtitle">${escapeHtml(subtitle)}</p>

      <div class="pin-dots" aria-label="Поле ввода 4 цифр ПИН-кода">
        ${dots}
      </div>

      <div style="display: flex; justify-content: center;">
        <button type="button" class="autofill-chip" data-action="${quickAction}">
          Быстрый ввод: <code>1234</code>
        </button>
      </div>

      <div class="mini-keypad" aria-label="Цифровая клавиатура ПИН-кода">
        ${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫']
          .map((key) => `<button type="button" class="keypad-btn" data-pin-key="${key}">${key}</button>`)
          .join('')}
      </div>

      <div class="phone-footer-actions">
        <button type="button" class="btn btn--full" data-action="${saveAction}">
          Сохранить ПИН
        </button>
        ${
          skipAction
            ? `<button type="button" class="btn btn--secondary btn--full" data-action="${skipAction}">Пропустить</button>`
            : ''
        }
      </div>
    `;
  }

  function renderStageCompletedCard({ stageTitle, summaryHtml, nextAction, nextLabel, editAction }) {
    return `
      <div class="wf-subview-header">
        <button type="button" class="btn btn--secondary btn--sm" data-action="${editAction}">
          ← Изменить ПИН
        </button>
        <span class="badge badge--success">ПИН установлен</span>
      </div>

      <div class="card-sleeve">
        <div class="bank-card-wire__top">
          <span>Пластик · МИР</span>
          <span class="badge badge--success">Активна</span>
        </div>
        <div class="bank-card-wire__balance">0,00 ₽</div>
        <div class="bank-card-wire__num">
          <span>•••• •••• •••• 4821</span>
          <span>12/29</span>
        </div>
      </div>

      <div class="wf-alert-box wf-alert-box--success">
        ✓ ПИН-код установлен — карта готова к работе!
      </div>

      <div class="wf-card wf-card--dashed">
        <strong style="font-size: 12px;">${escapeHtml(stageTitle)}</strong>
        <span class="wf-subtitle">${summaryHtml}</span>
      </div>

      <div class="phone-footer-actions">
        <button type="button" class="btn btn--full" data-action="${nextAction}">
          ${escapeHtml(nextLabel)}
        </button>
        <button type="button" class="btn btn--secondary btn--full" data-action="go-compare">
          Посмотреть сравнение
        </button>
      </div>
    `;
  }

  /* ========================================================================
     Render: Scenario-specific Screens
     ======================================================================== */
  function renderAsisScreen(stepIndex) {
    if (stepIndex <= 7) {
      return renderWebActivationEarlySteps('asis', stepIndex);
    }

    if (state.asisHomeSubview === 'card') {
      return `
        <div class="wf-subview-header">
          <button type="button" class="btn btn--secondary btn--sm" data-action="asis-back-home">
            ← Карты
          </button>
          <span class="badge badge--danger">Нет подсказки про ПИН</span>
        </div>

        <div class="card-sleeve">
          <div class="bank-card-wire__top">
            <span>Пластик · МИР</span>
            <span class="badge">Активна</span>
          </div>
          <div class="bank-card-wire__balance">0,00 ₽</div>
          <div class="bank-card-wire__num">
            <span>•••• •••• •••• 4821</span>
            <span>12/29</span>
          </div>
        </div>

        <div class="quick-actions">
          <div class="quick-action-btn">Пополнить</div>
          <div class="quick-action-btn">Перевести</div>
          <button type="button" class="quick-action-btn quick-action-btn--interactive" data-action="asis-open-menu">
            Меню ···
          </button>
        </div>

        <div class="wf-alert-box wf-alert-box--danger">
          На рубашке карты нет подсказки про ПИН — клиенту нужно самому открыть «Меню ···».
        </div>

        <div class="phone-footer-actions">
          <button type="button" class="btn btn--full" data-action="go-stage1">
            Сравнить с Этапом 1 →
          </button>
        </div>
      `;
    }

    if (state.asisHomeSubview === 'menu') {
      return `
        <div class="wf-subview-header">
          <button type="button" class="btn btn--secondary btn--sm" data-action="asis-open-card">
            ← К карте
          </button>
          <span class="badge badge--danger">Поиск ПИН вручную</span>
        </div>

        <h3 class="wf-title">Меню карты</h3>
        <p class="wf-subtitle">Пластик •••• 4821</p>

        <div class="wf-menu-list">
          <div class="wf-menu-item wf-menu-item--disabled"><span>Реквизиты карты</span><span>›</span></div>
          <div class="wf-menu-item wf-menu-item--disabled"><span>Лимиты и безопасность</span><span>›</span></div>
          <div class="wf-menu-item wf-menu-item--disabled"><span>Уведомления по операциям</span><span>›</span></div>
          <button type="button" class="wf-menu-item wf-menu-item--pin" data-action="asis-open-pin">
            <span>Установка ПИН-кода</span>
            <span>${state.asisPinSet ? 'Изменить ›' : 'Открыть ›'}</span>
          </button>
          <div class="wf-menu-item wf-menu-item--disabled"><span>Заблокировать карту</span><span>›</span></div>
        </div>

        <div class="wf-alert-box wf-alert-box--danger">
          Клиенту приходится самостоятельно искать «Установка ПИН-кода» среди пунктов меню.
        </div>
      `;
    }

    if (state.asisHomeSubview === 'pin') {
      return `
        <div class="wf-subview-header">
          <button type="button" class="btn btn--secondary btn--sm" data-action="asis-open-menu">
            ← В меню
          </button>
          <span class="badge badge--warn">Из меню карты</span>
        </div>
        ${renderPinEntryStep({
          digits: state.asisPinDigits,
          quickAction: 'asis-pin-quickfill',
          saveAction: 'asis-save-pin',
          skipAction: null,
          badgeText: 'Ручной поиск через «Меню ···»',
          subtitle: 'Введите 4 цифры для карты •••• 4821.',
        })}
      `;
    }

    return `
      ${renderCardsHomeList({
        cardAction: 'asis-open-card',
        pinCtaText: '',
        statusPillHtml: state.asisPinSet
          ? '<span class="badge">ПИН задан вручную</span>'
          : '<span class="badge">Активна</span>',
      })}

      ${
        state.asisPinSet
          ? `
          <div class="wf-alert-box wf-alert-box--warn">
            ПИН-код установлен вручную (Карта → «Меню ···» → «Установка ПИН-кода»).
          </div>`
          : `
          <div class="wf-alert-box wf-alert-box--danger">
            Боль: на главной нет подсказки про ПИН-код. Нажмите на карту, чтобы искать его в меню.
          </div>`
      }

      <div class="wf-card wf-card--dashed">
        <span class="wf-subtitle">
          Итог AS-IS: пройдено <strong>9 экранов</strong>, <strong>4 среды</strong>, отправлено <strong>3 SMS</strong>.
        </span>
      </div>

      <div class="phone-footer-actions">
        <button type="button" class="btn btn--full" data-action="go-stage1">
          Перейти к Этапу 1 →
        </button>
        <button type="button" class="btn btn--secondary btn--full" data-action="go-compare">
          Перейти к сравнению
        </button>
      </div>
    `;
  }

  function renderStage1Screen(stepIndex) {
    if (stepIndex <= 7) {
      return renderWebActivationEarlySteps('stage1', stepIndex);
    }

    if (stepIndex === 8) {
      return `
        ${renderCardsHomeList({
          cardAction: 'next',
          pinCtaText: state.stage1PinSaved ? '' : 'Установите ПИН-код',
          statusPillHtml: state.stage1PinSaved
            ? '<span class="badge badge--success">Готова к работе</span>'
            : '',
        })}

        <div class="wf-alert-box wf-alert-box--success">
          Этап 1: на карточке продукта написано «Установите ПИН-код». Нажмите на карту, чтобы перейти на страницу продукта.
        </div>

        <div class="phone-footer-actions">
          <button type="button" class="btn btn--full" data-action="next">
            Открыть страницу продукта →
          </button>
        </div>
      `;
    }

    if (stepIndex === 9) {
      return `
        ${renderProductSleeveWithPinCta({
          backAction: 'prev',
          pinButtonAction: 'next',
          badgeText: 'Этап 1 · Рубашка карты',
        })}
        <p class="wf-subtitle" style="text-align: center;">
          Нажмите кнопку «Установить ПИН-код» на рубашке карты
        </p>
      `;
    }

    if (state.stage1PinSaved) {
      return renderStageCompletedCard({
        stageTitle: 'Этап 1 завершён',
        summaryHtml:
          'Снята боль поиска ПИН-кода в меню. На <strong>Этапе 2</strong> убираем браузер и лишнюю OTP-SMS (3 → 2 SMS).',
        nextAction: 'go-stage2',
        nextLabel: 'Пройти Этап 2 →',
        editAction: 'stage1-edit-pin',
      });
    }

    return renderPinEntryStep({
      digits: state.stage1PinDigits,
      quickAction: 'stage1-pin-quickfill',
      saveAction: 'stage1-save-pin',
      skipAction: null,
      badgeText: 'Переход по кнопке с рубашки карты',
      subtitle: 'Введите 4 цифры для карты •••• 4821.',
    });
  }

  function renderStage2Screen(stepIndex) {
    if (stepIndex <= 5) {
      return renderDboActivationEarlySteps('stage2', stepIndex);
    }

    if (stepIndex === 6) {
      return `
        ${renderCardsHomeList({
          cardAction: 'next',
          pinCtaText: state.stage2PinSaved ? '' : 'Установите ПИН-код',
          statusPillHtml: state.stage2PinSaved
            ? '<span class="badge badge--success">Готова к работе</span>'
            : '',
        })}

        <div class="wf-alert-box wf-alert-box--success">
          Этап 2: подписание прошло в ДБО (без веба и −33% SMS). На карточке продукта написано «Установите ПИН-код».
        </div>

        <div class="phone-footer-actions">
          <button type="button" class="btn btn--full" data-action="next">
            Открыть страницу продукта →
          </button>
        </div>
      `;
    }

    if (stepIndex === 7) {
      return `
        ${renderProductSleeveWithPinCta({
          backAction: 'prev',
          pinButtonAction: 'next',
          badgeText: 'Этап 2 · Рубашка карты',
        })}
        <p class="wf-subtitle" style="text-align: center;">
          Нажмите кнопку «Установить ПИН-код» на рубашке карты
        </p>
      `;
    }

    if (state.stage2PinSaved) {
      return renderStageCompletedCard({
        stageTitle: 'Этап 2 завершён',
        summaryHtml:
          'Итого: <strong>2 SMS</strong> (−33%), <strong>3 среды</strong>, <strong>0 веб-экранов</strong>. На <strong>Этапе 3</strong> установка ПИН-кода встраивается сразу после подписания.',
        nextAction: 'go-stage3',
        nextLabel: 'Пройти Этап 3 (Целевой) →',
        editAction: 'stage2-edit-pin',
      });
    }

    return renderPinEntryStep({
      digits: state.stage2PinDigits,
      quickAction: 'stage2-pin-quickfill',
      saveAction: 'stage2-save-pin',
      skipAction: null,
      badgeText: 'Переход по кнопке с рубашки карты',
      subtitle: 'Введите 4 цифры для карты •••• 4821.',
    });
  }

  function renderStage3Screen(stepIndex) {
    if (stepIndex <= 5) {
      return renderDboActivationEarlySteps('stage3', stepIndex);
    }

    if (stepIndex === 6) {
      return renderPinEntryStep({
        digits: state.stage3PinDigits,
        quickAction: 'stage3-pin-quickfill',
        saveAction: 'stage3-save-pin',
        skipAction: 'stage3-skip-pin',
        badgeText: 'Этап 3 · ПИН сразу после подписания',
        subtitle:
          'Введите 4 цифры или нажмите «Пропустить» — тогда на главной и рубашке останется кнопка установки ПИН.',
      });
    }

    const pinSaved = state.stage3PinStatus === 'saved';

    if (state.stage3HomeSubview === 'card') {
      if (pinSaved) {
        return `
          <div class="wf-subview-header">
            <button type="button" class="btn btn--secondary btn--sm" data-action="stage3-back-home">
              ← Карты
            </button>
            <span class="badge badge--success">ПИН установлен</span>
          </div>

          <div class="card-sleeve">
            <div class="bank-card-wire__top">
              <span>Пластик · МИР</span>
              <span class="badge badge--success">Активна</span>
            </div>
            <div class="bank-card-wire__balance">0,00 ₽</div>
            <div class="bank-card-wire__num">
              <span>•••• •••• •••• 4821</span>
              <span>12/29</span>
            </div>
          </div>

          <div class="quick-actions">
            <div class="quick-action-btn">Пополнить</div>
            <div class="quick-action-btn">Баланс</div>
            <div class="quick-action-btn">Реквизиты</div>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="go-compare">
              Посмотреть сравнение
            </button>
          </div>
        `;
      }

      return `
        ${renderProductSleeveWithPinCta({
          backAction: 'stage3-back-home',
          pinButtonAction: 'stage3-back-to-pin',
          badgeText: 'ПИН пропущен · фолбэк',
        })}
        <p class="wf-subtitle" style="text-align: center;">
          Нажмите кнопку «Установить ПИН-код» на рубашке карты, чтобы завершить настройку
        </p>
      `;
    }

    return `
      ${renderCardsHomeList({
        cardAction: 'stage3-open-card',
        pinCtaText: pinSaved ? '' : 'Установите ПИН-код',
        statusPillHtml: pinSaved
          ? '<span class="badge badge--success">Активна</span>'
          : '<span class="badge badge--warn">ПИН не задан</span>',
      })}

      ${
        pinSaved
          ? `
          <div class="wf-alert-box wf-alert-box--success">
            ✓ Карта готова к работе (ПИН-код установлен сразу после подписания)
          </div>`
          : `
          <div class="wf-alert-box wf-alert-box--warn">
            Вы пропустили ПИН — на карточке продукта отображается «Установите ПИН-код». Нажмите на карту, чтобы открыть рубашку с кнопкой «Установить ПИН-код».
          </div>`
      }

      <div class="wf-card wf-card--dashed">
        <strong style="font-size: 12px;">Этап 3 (Целевой) завершён</strong>
        <span class="wf-subtitle">
          Итого: <strong>2 SMS</strong> (−33%), <strong>3 среды</strong>, <strong>8 экранов</strong>, 0 веб-экранов.
        </span>
      </div>

      <div class="phone-footer-actions">
        <button type="button" class="btn btn--full" data-action="go-compare">
          Посмотреть сравнение
        </button>
      </div>
    `;
  }

  /* ========================================================================
     Render: Simulator View (Phone + Telemetry)
     ======================================================================== */
  function renderSimulatorView(scenarioId) {
    const scenario = SCENARIOS[scenarioId];
    const stepIndex = getStepIndex(scenarioId);
    const step = scenario.steps[stepIndex];
    const totalSteps = scenario.steps.length;
    const isHighSms = scenario.totalSms >= 3;

    const smsBoxClass = isHighSms
      ? step.smsCount >= 2
        ? ' metric-box--danger'
        : ''
      : step.smsCount >= 1
      ? ' metric-box--success'
      : '';

    const currentEnvIdx = scenario.environments.indexOf(step.env);
    const envTrailHtml = scenario.environments
      .map((envName, idx) => {
        const cls =
          idx === currentEnvIdx
            ? ' is-current'
            : idx < currentEnvIdx
            ? ' is-visited'
            : '';
        const arrow =
          idx < scenario.environments.length - 1
            ? `<span class="env-trail__arrow" aria-hidden="true">→</span>`
            : '';
        return `<span class="env-trail__item${cls}">${escapeHtml(envName)}</span>${arrow}`;
      })
      .join('');

    const stepListHtml = scenario.steps
      .map((s, idx) => {
        const active = idx === stepIndex ? ' is-active' : '';
        const rightTag = s.smsBadge
          ? `<span class="badge badge--${s.smsBadge.tone}" style="font-size: 10px;">${escapeHtml(s.smsBadge.text)}</span>`
          : `<span class="env-pill">${escapeHtml(s.env)}</span>`;
        return `
          <button type="button" class="step-list__btn${active}" data-jump-step="${idx}">
            <span class="step-list__left">
              <span class="step-list__idx">${s.stepNumber}.</span>
              <span>${escapeHtml(s.title)}</span>
            </span>
            ${rightTag}
          </button>
        `;
      })
      .join('');

    const screenBody =
      scenarioId === 'asis'
        ? renderAsisScreen(stepIndex)
        : scenarioId === 'stage1'
        ? renderStage1Screen(stepIndex)
        : scenarioId === 'stage2'
        ? renderStage2Screen(stepIndex)
        : renderStage3Screen(stepIndex);

    const nextMap = {
      asis: { action: 'go-stage1', label: 'Переключить на Этап 1 →' },
      stage1: { action: 'go-stage2', label: 'Переключить на Этап 2 →' },
      stage2: { action: 'go-stage3', label: 'Переключить на Этап 3 →' },
      stage3: { action: 'go-asis', label: 'Переключить на AS-IS →' },
    };
    const nextScenarioAction = nextMap[scenarioId];

    return `
      <div class="simulator-layout">
        <div class="phone-column">
          <div class="phone-frame" role="region" aria-label="Макет смартфона: ${escapeHtml(step.title)}">
            <div class="phone-notch" aria-hidden="true"></div>
            <div class="phone-screen">
              <div class="phone-statusbar">
                <span>09:41</span>
                <span>5G · 100%</span>
              </div>
              ${renderPhoneEnvBar(step)}
              <div class="phone-body">
                ${screenBody}
              </div>
            </div>
          </div>

          <div class="external-controls">
            <button
              type="button"
              class="btn btn--secondary"
              data-action="prev"
              ${stepIndex === 0 ? 'disabled' : ''}
            >
              ← Назад
            </button>
            <button type="button" class="btn btn--secondary" data-action="restart">
              ↺ Начать заново
            </button>
          </div>
        </div>

        <aside class="telemetry-panel" aria-label="Телеметрия прохождения сценария">
          <div class="telemetry-head">
            <div>
              <div class="telemetry-head__label">Симулятор · ${escapeHtml(scenario.shortName)}</div>
              <h2 class="telemetry-head__title">${escapeHtml(scenario.title)}</h2>
            </div>
            <span class="badge badge--mono ${isHighSms ? 'badge--danger' : 'badge--success'}">
              Всего: ${scenario.totalSms} SMS
            </span>
          </div>

          <div class="telemetry-metrics">
            <div class="metric-box">
              <span class="metric-box__label">Текущий шаг</span>
              <span class="metric-box__value">Шаг ${step.stepNumber} из ${totalSteps}</span>
            </div>
            <div class="metric-box${smsBoxClass}">
              <span class="metric-box__label">Отправлено SMS</span>
              <span class="metric-box__value">SMS: ${step.smsCount}</span>
            </div>
            <div class="metric-box">
              <span class="metric-box__label">Текущая среда</span>
              <span class="metric-box__value">${escapeHtml(step.env)}</span>
            </div>
          </div>

          <div>
            <div class="wf-label" style="margin-bottom: 6px;">Маршрут сред</div>
            <div class="env-trail">${envTrailHtml}</div>
          </div>

          <div class="telemetry-note">
            <div class="telemetry-note__title">${escapeHtml(step.noteTitle)}</div>
            <p class="telemetry-note__text">${escapeHtml(step.noteText)}</p>
            ${
              step.noteBadge
                ? `<span class="badge badge--${step.noteBadge.tone} badge--wrap" style="width: fit-content;">${escapeHtml(
                    step.noteBadge.text
                  )}</span>`
                : ''
            }
          </div>

          <div>
            <div class="wf-label" style="margin-bottom: 6px;">Шаги сценария</div>
            <div class="step-list">${stepListHtml}</div>
          </div>

          <div class="telemetry-footer">
            <button type="button" class="btn btn--ghost btn--sm" data-action="go-compare">
              ← К сравнению
            </button>
            <button type="button" class="btn btn--secondary btn--sm" data-action="${nextScenarioAction.action}">
              ${escapeHtml(nextScenarioAction.label)}
            </button>
          </div>
        </aside>
      </div>
    `;
  }

  /* ========================================================================
     Active Numeric Keypad Target Resolver
     ======================================================================== */
  function getActiveNumericTarget() {
    const m = state.mode;
    const idx = getStepIndex(m);
    if ((m === 'asis' || m === 'stage1') && idx === 7) return { type: 'passcode', scenario: m };
    if ((m === 'stage2' || m === 'stage3') && idx === 4) return { type: 'passcode', scenario: m };
    if (m === 'asis' && idx === 8 && state.asisHomeSubview === 'pin') return { type: 'field', field: 'asisPinDigits' };
    if (m === 'stage1' && idx === 10 && !state.stage1PinSaved) return { type: 'field', field: 'stage1PinDigits' };
    if (m === 'stage2' && idx === 8 && !state.stage2PinSaved) return { type: 'field', field: 'stage2PinDigits' };
    if (m === 'stage3' && idx === 6) return { type: 'field', field: 'stage3PinDigits' };
    return null;
  }

  function applyNumericKey(key) {
    const target = getActiveNumericTarget();
    if (!target) return false;
    const current = target.type === 'passcode' ? state.passcode[target.scenario] : state[target.field];
    let nextVal = current;
    if (key === 'C') {
      nextVal = '';
    } else if (key === '⌫') {
      nextVal = current.slice(0, -1);
    } else if (/^[0-9]$/.test(key) && current.length < 4) {
      nextVal = current + key;
    } else {
      return false;
    }
    if (target.type === 'passcode') {
      state.passcode[target.scenario] = nextVal;
    } else {
      state[target.field] = nextVal;
    }
    render();
    return true;
  }

  /* ========================================================================
     Main Render & Event Delegation
     ======================================================================== */
  function render() {
    if (state.mode === 'compare') {
      root.innerHTML = renderCompareView();
    } else {
      root.innerHTML = renderSimulatorView(state.mode);
    }
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setMode(btn.dataset.mode);
    });
  });

  root.addEventListener('click', (event) => {
    const openScenarioEl = event.target.closest('[data-open-scenario]');
    if (openScenarioEl) {
      setMode(openScenarioEl.dataset.openScenario, Number(openScenarioEl.dataset.openStep || 0));
      return;
    }

    const jumpStepEl = event.target.closest('[data-jump-step]');
    if (jumpStepEl && SCENARIOS[state.mode]) {
      goToStep(state.mode, Number(jumpStepEl.dataset.jumpStep));
      return;
    }

    const autofillGroupBtn = event.target.closest('[data-autofill-group]');
    if (autofillGroupBtn && SCENARIOS[state.mode]) {
      const group = autofillGroupBtn.dataset.autofillGroup;
      state[group][state.mode] = autofillGroupBtn.dataset.autofillVal;
      render();
      return;
    }

    const autofillInput = event.target.closest('[data-autofill-click]');
    if (autofillInput && !autofillInput.value && SCENARIOS[state.mode]) {
      const group = autofillInput.dataset.inputGroup;
      const val = autofillInput.dataset.autofillClick;
      if (group) state[group][state.mode] = val;
      autofillInput.value = val;
      return;
    }

    const pinKeyBtn = event.target.closest('[data-pin-key]');
    if (pinKeyBtn) {
      applyNumericKey(pinKeyBtn.dataset.pinKey);
      return;
    }

    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;

    const action = actionEl.dataset.action;
    const m = state.mode;
    const idx = getStepIndex(m);

    switch (action) {
      case 'next':
        goToStep(m, idx + 1);
        break;
      case 'prev':
        if (m === 'asis' && idx === 8) {
          if (state.asisHomeSubview === 'pin') {
            state.asisHomeSubview = 'menu';
            render();
            break;
          }
          if (state.asisHomeSubview === 'menu') {
            state.asisHomeSubview = 'card';
            render();
            break;
          }
          if (state.asisHomeSubview === 'card') {
            state.asisHomeSubview = 'home';
            render();
            break;
          }
        }
        if (m === 'stage1' && idx === 10 && state.stage1PinSaved) {
          state.stage1PinSaved = false;
          render();
          break;
        }
        if (m === 'stage2' && idx === 8 && state.stage2PinSaved) {
          state.stage2PinSaved = false;
          render();
          break;
        }
        if (m === 'stage3' && idx === 7 && state.stage3HomeSubview === 'card') {
          state.stage3HomeSubview = 'home';
          render();
          break;
        }
        goToStep(m, idx - 1);
        break;
      case 'restart':
        resetScenario(m);
        break;
      case 'go-compare':
        setMode('compare');
        break;
      case 'go-asis':
        setMode('asis', 0);
        break;
      case 'go-stage1':
        setMode('stage1', 0);
        break;
      case 'go-stage2':
        setMode('stage2', 0);
        break;
      case 'go-stage3':
        setMode('stage3', 0);
        break;

      // Shared document / OTP / passcode actions
      case 'toggle-doc':
        state.docExpanded[m] = !state.docExpanded[m];
        render();
        break;
      case 'web-sign':
        if (!state.consent[m]) {
          state.validationError = 'Отметьте чекбокс согласия с документами, чтобы продолжить.';
          render();
          return;
        }
        goToStep(m, 2);
        break;
      case 'confirm-web-otp':
        if (!state.otpWeb[m].trim()) state.otpWeb[m] = '4829';
        goToStep(m, 3);
        break;
      case 'confirm-dbo-otp':
        if (!state.otpDbo[m].trim()) {
          state.otpDbo[m] = m === 'asis' || m === 'stage1' ? '7315' : '5904';
        }
        goToStep(m, idx + 1);
        break;
      case 'passcode-quickfill':
        state.passcode[m] = '2580';
        render();
        break;
      case 'save-passcode':
        if (state.passcode[m].length < 4) state.passcode[m] = '2580';
        goToStep(m, idx + 1);
        break;
      case 'dbo-sign':
        if (!state.consent[m]) {
          state.validationError = 'Отметьте чекбокс согласия с документами, чтобы продолжить.';
          render();
          return;
        }
        goToStep(m, 6);
        break;

      // AS-IS home / card / menu / PIN
      case 'asis-open-card':
        state.asisHomeSubview = 'card';
        render();
        break;
      case 'asis-back-home':
        state.asisHomeSubview = 'home';
        render();
        break;
      case 'asis-open-menu':
        state.asisHomeSubview = 'menu';
        render();
        break;
      case 'asis-open-pin':
        state.asisHomeSubview = 'pin';
        render();
        break;
      case 'asis-pin-quickfill':
        state.asisPinDigits = '1234';
        render();
        break;
      case 'asis-save-pin':
        if (state.asisPinDigits.length < 4) state.asisPinDigits = '1234';
        state.asisPinSet = true;
        state.asisHomeSubview = 'home';
        render();
        break;

      // Stage 1 PIN
      case 'stage1-pin-quickfill':
        state.stage1PinDigits = '1234';
        render();
        break;
      case 'stage1-save-pin':
        if (state.stage1PinDigits.length < 4) state.stage1PinDigits = '1234';
        state.stage1PinSaved = true;
        render();
        break;
      case 'stage1-edit-pin':
        state.stage1PinSaved = false;
        render();
        break;

      // Stage 2 PIN
      case 'stage2-pin-quickfill':
        state.stage2PinDigits = '1234';
        render();
        break;
      case 'stage2-save-pin':
        if (state.stage2PinDigits.length < 4) state.stage2PinDigits = '1234';
        state.stage2PinSaved = true;
        render();
        break;
      case 'stage2-edit-pin':
        state.stage2PinSaved = false;
        render();
        break;

      // Stage 3 PIN + skip fallback
      case 'stage3-pin-quickfill':
        state.stage3PinDigits = '1234';
        render();
        break;
      case 'stage3-save-pin':
        if (state.stage3PinDigits.length < 4) state.stage3PinDigits = '1234';
        state.stage3PinStatus = 'saved';
        goToStep('stage3', 7);
        break;
      case 'stage3-skip-pin':
        state.stage3PinStatus = 'skipped';
        goToStep('stage3', 7);
        break;
      case 'stage3-open-card':
        state.stage3HomeSubview = 'card';
        render();
        break;
      case 'stage3-back-home':
        state.stage3HomeSubview = 'home';
        render();
        break;
      case 'stage3-back-to-pin':
        goToStep('stage3', 6);
        break;

      default:
        break;
    }
  });

  root.addEventListener('input', (event) => {
    const input = event.target.closest('[data-input], [data-input-group]');
    if (!input) return;
    if (input.dataset.input) {
      state[input.dataset.input] = input.value;
    } else if (input.dataset.inputGroup && SCENARIOS[state.mode]) {
      state[input.dataset.inputGroup][state.mode] = input.value;
    }
  });

  root.addEventListener('change', (event) => {
    const checkbox = event.target.closest('[data-action]');
    if (!checkbox || checkbox.type !== 'checkbox') return;
    if (checkbox.dataset.action === 'toggle-consent' && SCENARIOS[state.mode]) {
      state.consent[state.mode] = checkbox.checked;
      state.validationError = '';
      render();
    } else if (checkbox.dataset.action === 'toggle-biometrics') {
      state.biometricsEnabled = checkbox.checked;
      render();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.target.tagName === 'INPUT') return;
    if (/^[0-9]$/.test(event.key)) {
      applyNumericKey(event.key);
    } else if (event.key === 'Backspace') {
      applyNumericKey('⌫');
    }
  });

  updateHeaderTabs();
  render();
})();
