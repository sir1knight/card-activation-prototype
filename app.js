(() => {
  'use strict';

  const SCENARIOS = {
    asis: {
      id: 'asis',
      shortName: 'AS-IS',
      title: 'AS-IS: Как сейчас (Веб + ДБО)',
      subtitle: 'Активация через SMS и браузер, затем отдельная установка и вход в ДБО',
      totalSms: 3,
      environments: ['SMS', 'Браузер', 'App Store', 'ДБО'],
      steps: [
        {
          id: 'asis-1',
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
          id: 'asis-2',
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
          id: 'asis-3',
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
          id: 'asis-4',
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
          id: 'asis-5',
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
          id: 'asis-6',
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
          id: 'asis-7',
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
          id: 'asis-8',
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
        {
          id: 'asis-9',
          stepNumber: 9,
          title: 'ДБО: главная',
          shortDesc: 'Карта на главном экране, нет подсказки про ПИН',
          env: 'ДБО',
          smsCount: 3,
          smsBadge: null,
          alertBadge: { text: 'Боль: поиск ПИН вручную', tone: 'danger' },
          miniWire: 'home-asis',
          noteTitle: 'Незавершённый онбординг карты',
          noteText:
            'На главном экране нет подсказки об установке ПИН-кода — клиенту приходится искать настройку самостоятельно в меню.',
          noteBadge: {
            text: 'Боль: клиенту нужно самому искать установку ПИН-кода в меню',
            tone: 'danger',
          },
        },
      ],
    },

    tobe: {
      id: 'tobe',
      shortName: 'TO-BE',
      title: 'TO-BE: Пилот в ДБО',
      subtitle: 'Весь процесс активации и установки ПИН-кода внутри мобильного банка',
      totalSms: 2,
      environments: ['SMS', 'App Store', 'ДБО'],
      steps: [
        {
          id: 'tobe-1',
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
          id: 'tobe-2',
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
            'Из SMS клиент сразу попадает в App Store. Нет промежуточного веб-сайта и риска отвала до установки ДБО.',
          noteBadge: { text: '0 веб-экранов · нет потери конверсии', tone: 'success' },
        },
        {
          id: 'tobe-3',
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
          id: 'tobe-4',
          stepNumber: 4,
          title: 'ДБО: подтверждение входа',
          shortDesc: 'Единственный OTP-код за весь путь',
          env: 'ДБО',
          smsCount: 2,
          smsBadge: { text: 'SMS #2 · Единственный OTP', tone: 'success' },
          miniWire: 'otp',
          noteTitle: 'Единственный OTP за весь путь',
          noteText:
            'Подтверждение входа даёт доверенную сессию ДБО для подписания документов по карте — дополнительная OTP-SMS для веба больше не нужна.',
          noteBadge: { text: 'Всего 2 SMS вместо 3 (−33%)', tone: 'success' },
        },
        {
          id: 'tobe-5',
          stepNumber: 5,
          title: 'ДБО: код-пароль входа',
          shortDesc: 'Установка 4-значного код-пароля приложения',
          env: 'ДБО',
          smsCount: 2,
          smsBadge: null,
          miniWire: 'passcode',
          noteTitle: 'Установка код-пароля приложения',
          noteText:
            'После подтверждения входа по OTP клиент задаёт код-пароль для быстрого входа в ДБО и сразу переходит к подписанию документов по карте.',
          noteBadge: null,
        },
        {
          id: 'tobe-6',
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
        {
          id: 'tobe-7',
          stepNumber: 7,
          title: 'ДБО: установка ПИН-кода',
          shortDesc: 'Задать 4 цифры сразу или «Пропустить»',
          env: 'ДБО',
          smsCount: 2,
          smsBadge: null,
          goodBadge: { text: 'ПИН сразу в потоке', tone: 'success' },
          miniWire: 'pin',
          noteTitle: 'Проактивная настройка ПИН-кода',
          noteText:
            'Сразу после активации клиенту предлагается задать ПИН-код карты. Есть ненавязчивая опция «Пропустить», чтобы не блокировать вход.',
          noteBadge: { text: 'Снимает боль поиска ПИН в меню', tone: 'success' },
        },
        {
          id: 'tobe-8',
          stepNumber: 8,
          title: 'ДБО: главная',
          shortDesc: 'Карта активна, доступны баланс и пополнение',
          env: 'ДБО',
          smsCount: 2,
          smsBadge: null,
          goodBadge: { text: 'Готово за 8 шагов', tone: 'success' },
          miniWire: 'home-tobe',
          noteTitle: 'Клиент сразу в ДБО с активной картой',
          noteText:
            'Баланс, пополнение и статус ПИН-кода видны сразу. Конверсия в активного пользователя ДБО существенно выше.',
          noteBadge: { text: 'Итог: 2 SMS · 3 среды · 8 экранов', tone: 'success' },
        },
      ],
    },
  };

  const state = {
    mode: 'compare', // 'compare' | 'asis' | 'tobe'
    asisStep: 0,
    tobeStep: 0,
    asisConsent: true,
    tobeConsent: true,
    asisDocExpanded: false,
    tobeDocExpanded: false,
    asisOtpWeb: '',
    asisOtpDbo: '',
    tobeOtpDbo: '',
    phoneInput: '+7 (999) 123-45-67',
    pinDigits: '',
    pinStatus: 'saved', // 'saved' | 'skipped'
    asisPasscode: '',
    tobePasscode: '',
    biometricsEnabled: true,
    asisHomeSubview: 'home', // 'home' | 'menu' | 'pin'
    asisPinDigits: '',
    asisPinSet: false,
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

  function setMode(newMode, targetStep) {
    state.mode = newMode;
    state.validationError = '';
    if (typeof targetStep === 'number') {
      if (newMode === 'asis') state.asisStep = targetStep;
      if (newMode === 'tobe') state.tobeStep = targetStep;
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
    if (scenarioId === 'asis') {
      state.asisStep = 0;
      state.asisConsent = true;
      state.asisDocExpanded = false;
      state.asisOtpWeb = '';
      state.asisOtpDbo = '';
      state.asisPasscode = '';
      state.asisHomeSubview = 'home';
      state.asisPinDigits = '';
      state.asisPinSet = false;
    } else {
      state.tobeStep = 0;
      state.tobeConsent = true;
      state.tobeDocExpanded = false;
      state.tobeOtpDbo = '';
      state.tobePasscode = '';
      state.pinDigits = '';
      state.pinStatus = 'saved';
    }
    render();
  }

  function goToStep(scenarioId, nextIndex) {
    const scenario = SCENARIOS[scenarioId];
    const bounded = Math.max(0, Math.min(scenario.steps.length - 1, nextIndex));
    state.validationError = '';
    if (scenarioId === 'asis') {
      state.asisStep = bounded;
      state.asisHomeSubview = 'home';
    } else {
      state.tobeStep = bounded;
    }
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
            <div class="mini-wire__box">Карта · ПИН ?</div>
            <div class="mini-wire__bar mini-wire__bar--full"></div>
          </div>`;
      case 'home-tobe':
        return `
          <div class="mini-wire">
            <div class="mini-wire__bar mini-wire__bar--short"></div>
            <div class="mini-wire__box">Карта · Готова ✓</div>
            <div class="mini-wire__bar mini-wire__bar--full"></div>
          </div>`;
      default:
        return `<div class="mini-wire"><div class="mini-wire__box">Экран</div></div>`;
    }
  }

  /* ========================================================================
     Render: Comparison View (AS-IS vs TO-BE Swimlanes + Summary Dashboard)
     ======================================================================== */
  function renderSwimlane(scenario) {
    const isAsis = scenario.id === 'asis';
    const smsTone = isAsis ? 'danger' : 'success';
    const envTone = isAsis ? 'warn' : 'success';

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
            <span class="badge badge--mono badge--${envTone}">${scenario.environments.length} ${
              scenario.environments.length === 2 ? 'среды' : 'среды'
            }: ${scenario.environments.join(' → ')}</span>
            <span class="badge badge--mono">${scenario.steps.length} экранов</span>
            <button
              type="button"
              class="btn btn--sm ${isAsis ? 'btn--secondary' : ''}"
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
            <strong>Демонстрация пути клиента:</strong> сравните текущий сценарий (веб + ДБО) и целевой пилот (только в ДБО).
            Нажмите на любую карточку экрана или кнопку <strong>«Пройти»</strong>, чтобы запустить интерактивный симулятор.
          </p>
          <div class="legend-row">
            <span class="badge badge--danger">Проблемная зона / лишняя SMS (AS-IS)</span>
            <span class="badge badge--success">Преимущество / целевой шаг (TO-BE)</span>
          </div>
        </div>

        ${renderSwimlane(SCENARIOS.asis)}
        ${renderSwimlane(SCENARIOS.tobe)}

        <section class="summary-panel" aria-label="Итоговое сравнение AS-IS и TO-BE">
          <div class="summary-panel__header">
            <h2 class="summary-panel__title">Итоговое сравнение (Dashboard / Summary)</h2>
            <div class="legend-row">
              <button type="button" class="btn btn--secondary btn--sm" data-open-scenario="asis" data-open-step="0">
                Симулятор AS-IS
              </button>
              <button type="button" class="btn btn--sm" data-open-scenario="tobe" data-open-step="0">
                Симулятор TO-BE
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
              <span class="badge badge--success" style="width: fit-content;">−33% (без OTP в вебе)</span>
            </div>

            <div class="kpi-card">
              <span class="kpi-card__label">Веб-этап (браузер)</span>
              <div class="kpi-card__values">
                <span class="kpi-old">2 экрана</span>
                <span class="kpi-arrow">→</span>
                <span class="kpi-new">0 экранов</span>
              </div>
              <span class="badge badge--success" style="width: fit-content;">Убрана точка отвала</span>
            </div>

            <div class="kpi-card">
              <span class="kpi-card__label">Экранов / шагов</span>
              <div class="kpi-card__values">
                <span class="kpi-old">9</span>
                <span class="kpi-arrow">→</span>
                <span class="kpi-new">8</span>
              </div>
              <span class="badge badge--success" style="width: fit-content;">3 среды вместо 4</span>
            </div>

            <div class="kpi-card">
              <span class="kpi-card__label">Установка ПИН-кода</span>
              <div class="kpi-card__values" style="font-family: var(--font-sans); font-size: 14px;">
                <span class="kpi-new">Сразу после подписания</span>
              </div>
              <span class="badge badge--success" style="width: fit-content;">С опцией «Пропустить»</span>
            </div>
          </div>

          <div class="summary-table-wrap">
            <table class="summary-table">
              <thead>
                <tr>
                  <th>Метрика / этап</th>
                  <th>AS-IS (Как сейчас)</th>
                  <th>TO-BE (Пилот в ДБО)</th>
                  <th>Эффект</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Количество SMS</td>
                  <td><span class="badge badge--danger badge--mono">3 SMS</span></td>
                  <td><span class="badge badge--success badge--mono">2 SMS</span></td>
                  <td><span class="badge badge--success">−33% (убрана лишняя OTP-SMS в браузере)</span></td>
                </tr>
                <tr>
                  <td>Веб-этап (браузер)</td>
                  <td><span class="badge badge--warn">2 экрана</span></td>
                  <td><span class="badge badge--success">0 экранов</span></td>
                  <td>Нет переключения в браузер и потери конверсии</td>
                </tr>
                <tr>
                  <td>Количество экранов/шагов</td>
                  <td><span class="badge badge--mono">9 шагов · 4 среды</span></td>
                  <td><span class="badge badge--success badge--mono">8 шагов · 3 среды</span></td>
                  <td>Короче путь (SMS → App Store → ДБО)</td>
                </tr>
                <tr>
                  <td>Установка ПИН-кода</td>
                  <td><span class="badge badge--danger">Поиск вручную в меню</span></td>
                  <td><span class="badge badge--success">Сразу после подписания (с опцией «Пропустить»)</span></td>
                  <td>Карта сразу готова к оплате</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  /* ========================================================================
     Render: Phone Screen Contents (AS-IS & TO-BE)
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

  function renderPasscodeScreen(scenarioId) {
    const isAsis = scenarioId === 'asis';
    const digits = isAsis ? state.asisPasscode : state.tobePasscode;
    const quickAction = isAsis ? 'asis-passcode-quickfill' : 'tobe-passcode-quickfill';
    const saveAction = isAsis ? 'asis-save-passcode' : 'tobe-save-passcode';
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
        <button type="button" class="autofill-chip" data-action="${quickAction}">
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
        <button type="button" class="btn btn--full" data-action="${saveAction}">
          Сохранить код-пароль
        </button>
      </div>
    `;
  }

  function renderAsisScreen(stepIndex) {
    switch (stepIndex) {
      // Шаг 1: SMS со ссылкой (SMS #1)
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

      // Шаг 2: Веб: просмотр документов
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
              <button type="button" class="btn btn--secondary btn--sm" data-action="toggle-asis-doc">
                ${state.asisDocExpanded ? 'Скрыть' : 'Открыть'}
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
              state.asisDocExpanded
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
            <input type="checkbox" data-action="toggle-asis-consent" ${state.asisConsent ? 'checked' : ''} />
            <span>Я ознакомлен(а) с документами и согласен(на) с условиями обслуживания карты</span>
          </label>
          ${state.validationError ? `<p class="validation-hint">${escapeHtml(state.validationError)}</p>` : ''}

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="asis-sign">
              Подписать
            </button>
          </div>
        `;

      // Шаг 3: Веб: ввод OTP (SMS #2)
      case 2:
        return `
          <div class="badge badge--danger badge--wrap">SMS #2 · OTP-код для подписания в браузере</div>
          <h3 class="wf-title">Подтверждение подписания</h3>
          <p class="wf-subtitle">
            Введите код из SMS (4–6 цифр), отправленный на номер ${escapeHtml(state.phoneInput)}.
          </p>

          <div class="wf-field">
            <label class="wf-label" for="asis-web-otp">Код из SMS</label>
            <input
              id="asis-web-otp"
              class="wf-input wf-input--code"
              type="text"
              inputmode="numeric"
              maxlength="6"
              placeholder="4829"
              value="${escapeHtml(state.asisOtpWeb)}"
              data-input="asisOtpWeb"
              data-autofill-click="4829"
            />
            <button type="button" class="autofill-chip" data-autofill-target="asisOtpWeb" data-autofill-val="4829">
              Из SMS: <code>4829</code> — подставить по клику
            </button>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="asis-confirm-web-otp">
              Подтвердить
            </button>
          </div>
        `;

      // Шаг 4: Веб: переход в App Store (Точка потери конверсии)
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

      // Шаг 5: App Store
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

      // Шаг 6: ДБО: ввод телефона
      case 5:
        return `
          <h3 class="wf-title">Вход в мобильный банк</h3>
          <p class="wf-subtitle">Укажите номер телефона для авторизации в приложении ДБО.</p>

          <div class="wf-field">
            <label class="wf-label" for="asis-phone">Номер телефона</label>
            <input
              id="asis-phone"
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

      // Шаг 7: ДБО: подтверждение входа (SMS #3)
      case 6:
        return `
          <div class="badge badge--danger badge--wrap">SMS #3 · Повторная SMS для авторизации в ДБО</div>
          <h3 class="wf-title">Подтверждение входа</h3>
          <p class="wf-subtitle">
            Введите код из SMS для авторизации на номер ${escapeHtml(state.phoneInput)}.
          </p>

          <div class="wf-field">
            <label class="wf-label" for="asis-dbo-otp">Код из SMS</label>
            <input
              id="asis-dbo-otp"
              class="wf-input wf-input--code"
              type="text"
              inputmode="numeric"
              maxlength="6"
              placeholder="7315"
              value="${escapeHtml(state.asisOtpDbo)}"
              data-input="asisOtpDbo"
              data-autofill-click="7315"
            />
            <button type="button" class="autofill-chip" data-autofill-target="asisOtpDbo" data-autofill-val="7315">
              Из SMS: <code>7315</code> — подставить по клику
            </button>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="asis-confirm-dbo-otp">
              Войти
            </button>
          </div>
        `;

      // Шаг 8: ДБО: установка код-пароля приложения
      case 7:
        return renderPasscodeScreen('asis');

      // Шаг 9: ДБО: главная (Боль: нет подсказки про ПИН; пункт «Установка ПИН-кода» спрятан в «Меню ···»)
      case 8:
      default: {
        if (state.asisHomeSubview === 'menu') {
          return `
            <div class="wf-subview-header">
              <button type="button" class="btn btn--secondary btn--sm" data-action="asis-close-menu">
                ← Назад
              </button>
              <span class="badge badge--danger">Поиск ПИН вручную</span>
            </div>

            <h3 class="wf-title">Меню карты</h3>
            <p class="wf-subtitle">Дебетовая карта •••• 4821</p>

            <div class="wf-menu-list">
              <div class="wf-menu-item wf-menu-item--disabled">
                <span>Реквизиты карты</span>
                <span>›</span>
              </div>
              <div class="wf-menu-item wf-menu-item--disabled">
                <span>Лимиты и безопасность</span>
                <span>›</span>
              </div>
              <div class="wf-menu-item wf-menu-item--disabled">
                <span>Уведомления по операциям</span>
                <span>›</span>
              </div>
              <button type="button" class="wf-menu-item wf-menu-item--pin" data-action="asis-open-pin">
                <span>Установка ПИН-кода</span>
                <span>${state.asisPinSet ? 'Изменить ›' : 'Открыть ›'}</span>
              </button>
              <div class="wf-menu-item wf-menu-item--disabled">
                <span>Заблокировать карту</span>
                <span>›</span>
              </div>
            </div>

            <div class="wf-alert-box wf-alert-box--danger">
              Клиенту приходится самостоятельно искать «Установка ПИН-кода» среди пунктов меню.
            </div>

            <div class="phone-footer-actions">
              <button type="button" class="btn btn--full" data-action="go-tobe">
                Перейти к TO-BE →
              </button>
            </div>
          `;
        }

        if (state.asisHomeSubview === 'pin') {
          const dots = [0, 1, 2, 3]
            .map((i) => {
              const ch = state.asisPinDigits[i] || '';
              return `<div class="pin-dot ${ch ? 'is-filled' : ''}">${ch ? '•' : ''}</div>`;
            })
            .join('');

          return `
            <div class="wf-subview-header">
              <button type="button" class="btn btn--secondary btn--sm" data-action="asis-open-menu">
                ← В меню
              </button>
              <span class="badge badge--warn">Из меню карты</span>
            </div>

            <h3 class="wf-title">Установка ПИН-кода</h3>
            <p class="wf-subtitle">Введите 4 цифры для карты •••• 4821.</p>

            <div class="pin-dots" aria-label="Поле ввода 4 цифр ПИН-кода">
              ${dots}
            </div>

            <div style="display: flex; justify-content: center;">
              <button type="button" class="autofill-chip" data-action="asis-pin-quickfill">
                Быстрый ввод: <code>1234</code>
              </button>
            </div>

            <div class="mini-keypad" aria-label="Цифровая клавиатура ПИН-кода">
              ${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫']
                .map((key) => `<button type="button" class="keypad-btn" data-pin-key="${key}">${key}</button>`)
                .join('')}
            </div>

            <div class="phone-footer-actions">
              <button type="button" class="btn btn--full" data-action="asis-save-pin">
                Сохранить ПИН
              </button>
            </div>
          `;
        }

        return `
          <div class="bank-card-wire">
            <div class="bank-card-wire__top">
              <span>Дебетовая карта</span>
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

          ${
            state.asisPinSet
              ? `
              <div class="wf-alert-box wf-alert-box--warn">
                ПИН-код установлен вручную через «Меню ···» → «Установка ПИН-кода» (лишний поиск для клиента).
              </div>`
              : `
              <div class="wf-alert-box wf-alert-box--danger">
                Боль: клиенту нужно самому искать установку ПИН-кода в меню (нажмите «Меню ···»).
              </div>`
          }

          <div class="wf-card wf-card--dashed">
            <span class="wf-subtitle">
              Итог AS-IS: пройдено <strong>9 экранов</strong>, <strong>4 среды</strong>, отправлено <strong>3 SMS</strong>.
            </span>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="go-tobe">
              Перейти к TO-BE →
            </button>
            <button type="button" class="btn btn--secondary btn--full" data-action="go-compare">
              Перейти к сравнению
            </button>
          </div>
        `;
      }
    }
  }

  function renderTobeScreen(stepIndex) {
    switch (stepIndex) {
      // Шаг 1: SMS со ссылкой на приложение (SMS #1)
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

      // Шаг 2: App Store (SMS: 1)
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

      // Шаг 3: ДБО: ввод телефона (SMS: 1)
      case 2:
        return `
          <h3 class="wf-title">Вход в мобильный банк</h3>
          <p class="wf-subtitle">Введите номер телефона для входа и активации новой карты.</p>

          <div class="wf-field">
            <label class="wf-label" for="tobe-phone">Номер телефона</label>
            <input
              id="tobe-phone"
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

      // Шаг 4: ДБО: подтверждение входа (SMS #2 — единственный OTP)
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
            <label class="wf-label" for="tobe-dbo-otp">Код из SMS</label>
            <input
              id="tobe-dbo-otp"
              class="wf-input wf-input--code"
              type="text"
              inputmode="numeric"
              maxlength="6"
              placeholder="5904"
              value="${escapeHtml(state.tobeOtpDbo)}"
              data-input="tobeOtpDbo"
              data-autofill-click="5904"
            />
            <button type="button" class="autofill-chip" data-autofill-target="tobeOtpDbo" data-autofill-val="5904">
              Из SMS: <code>5904</code> — подставить по клику
            </button>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="tobe-confirm-dbo-otp">
              Войти
            </button>
          </div>
        `;

      // Шаг 5: ДБО: установка код-пароля приложения
      case 4:
        return renderPasscodeScreen('tobe');

      // Шаг 6: ДБО: подписание документов по карте (SMS: 2)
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
              <button type="button" class="btn btn--secondary btn--sm" data-action="toggle-tobe-doc">
                ${state.tobeDocExpanded ? 'Скрыть' : 'Открыть'}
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
              state.tobeDocExpanded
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
            <input type="checkbox" data-action="toggle-tobe-consent" ${state.tobeConsent ? 'checked' : ''} />
            <span>Согласен(на) с условиями и подписываю документы</span>
          </label>
          ${state.validationError ? `<p class="validation-hint">${escapeHtml(state.validationError)}</p>` : ''}

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="tobe-sign">
              Подписать и активировать
            </button>
          </div>
        `;

      // Шаг 7: ДБО: установка ПИН-кода (Сохранить ПИН / Пропустить)
      case 6: {
        const dots = [0, 1, 2, 3]
          .map((i) => {
            const ch = state.pinDigits[i] || '';
            return `<div class="pin-dot ${ch ? 'is-filled' : ''}">${ch ? '•' : ''}</div>`;
          })
          .join('');

        return `
          <div class="badge badge--success badge--wrap">Сразу после подписания · без поиска в меню</div>
          <h3 class="wf-title">Придумайте ПИН-код для карты</h3>
          <p class="wf-subtitle">Введите 4 цифры (или нажмите автозаполнение) либо пропустите этот шаг.</p>

          <div class="pin-dots" aria-label="Поле ввода 4 цифр ПИН-кода">
            ${dots}
          </div>

          <div style="display: flex; justify-content: center;">
            <button type="button" class="autofill-chip" data-action="pin-quickfill">
              Быстрый ввод: <code>1234</code>
            </button>
          </div>

          <div class="mini-keypad" aria-label="Цифровая клавиатура ПИН-кода">
            ${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫']
              .map((key) => `<button type="button" class="keypad-btn" data-pin-key="${key}">${key}</button>`)
              .join('')}
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="tobe-save-pin">
              Сохранить ПИН
            </button>
            <button type="button" class="btn btn--secondary btn--full" data-action="tobe-skip-pin">
              Пропустить
            </button>
          </div>
        `;
      }

      // Шаг 8: ДБО: главная
      case 7:
      default: {
        const pinSaved = state.pinStatus === 'saved';
        return `
          <div class="bank-card-wire">
            <div class="bank-card-wire__top">
              <span>Дебетовая карта</span>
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

          ${
            pinSaved
              ? `
              <div class="wf-alert-box wf-alert-box--success">
                ✓ Карта готова к работе (ПИН-код установлен)
              </div>`
              : `
              <div class="wf-alert-box wf-alert-box--warn" style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                <span>ПИН не задан · можно установить позже</span>
                <button type="button" class="btn btn--secondary btn--sm" data-action="back-to-pin">Задать</button>
              </div>`
          }

          <div class="wf-card wf-card--dashed">
            <strong style="font-size: 12px;">Пилотный сценарий TO-BE завершён</strong>
            <span class="wf-subtitle">
              Итого: <strong>2 SMS</strong> (−33%), <strong>3 среды</strong>, <strong>8 экранов</strong>, без веб-этапа.
            </span>
          </div>

          <div class="phone-footer-actions">
            <button type="button" class="btn btn--full" data-action="go-compare">
              Посмотреть сравнение
            </button>
          </div>
        `;
      }
    }
  }

  /* ========================================================================
     Render: Simulator View (Phone + Telemetry)
     ======================================================================== */
  function renderSimulatorView(scenarioId) {
    const scenario = SCENARIOS[scenarioId];
    const stepIndex = scenarioId === 'asis' ? state.asisStep : state.tobeStep;
    const step = scenario.steps[stepIndex];
    const totalSteps = scenario.steps.length;
    const isAsis = scenarioId === 'asis';

    const smsBoxClass = isAsis
      ? step.smsCount >= 2
        ? ' metric-box--danger'
        : ''
      : step.smsCount >= 1
      ? ' metric-box--success'
      : '';

    // Environment trail showing visited & current environments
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

    const screenBody = isAsis
      ? renderAsisScreen(stepIndex)
      : renderTobeScreen(stepIndex);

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
            <span class="badge badge--mono ${isAsis ? 'badge--danger' : 'badge--success'}">
              Цель: ${scenario.totalSms} SMS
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
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-action="${isAsis ? 'go-tobe' : 'go-asis'}"
            >
              Переключить на ${isAsis ? 'TO-BE' : 'AS-IS'} →
            </button>
          </div>
        </aside>
      </div>
    `;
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

  // Header mode switcher
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setMode(btn.dataset.mode);
    });
  });

  // Delegated click handler
  root.addEventListener('click', (event) => {
    const openScenarioEl = event.target.closest('[data-open-scenario]');
    if (openScenarioEl) {
      const targetScenario = openScenarioEl.dataset.openScenario;
      const targetStep = Number(openScenarioEl.dataset.openStep || 0);
      setMode(targetScenario, targetStep);
      return;
    }

    const jumpStepEl = event.target.closest('[data-jump-step]');
    if (jumpStepEl && (state.mode === 'asis' || state.mode === 'tobe')) {
      goToStep(state.mode, Number(jumpStepEl.dataset.jumpStep));
      return;
    }

    const autofillBtn = event.target.closest('[data-autofill-target]');
    if (autofillBtn) {
      const key = autofillBtn.dataset.autofillTarget;
      const val = autofillBtn.dataset.autofillVal;
      state[key] = val;
      render();
      return;
    }

    const autofillInput = event.target.closest('[data-autofill-click]');
    if (autofillInput && !autofillInput.value) {
      const key = autofillInput.dataset.input;
      const val = autofillInput.dataset.autofillClick;
      state[key] = val;
      autofillInput.value = val;
      return;
    }

    const pinKeyBtn = event.target.closest('[data-pin-key]');
    if (pinKeyBtn) {
      const key = pinKeyBtn.dataset.pinKey;
      let pinField = 'pinDigits';
      if (state.mode === 'asis' && state.asisStep === 7) {
        pinField = 'asisPasscode';
      } else if (state.mode === 'asis' && state.asisStep === 8 && state.asisHomeSubview === 'pin') {
        pinField = 'asisPinDigits';
      } else if (state.mode === 'tobe' && state.tobeStep === 4) {
        pinField = 'tobePasscode';
      }
      if (key === 'C') {
        state[pinField] = '';
      } else if (key === '⌫') {
        state[pinField] = state[pinField].slice(0, -1);
      } else if (state[pinField].length < 4) {
        state[pinField] += key;
      }
      render();
      return;
    }

    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;

    const action = actionEl.dataset.action;
    const currentScenario = state.mode;
    const currentIdx = currentScenario === 'asis' ? state.asisStep : state.tobeStep;

    switch (action) {
      case 'next':
        goToStep(currentScenario, currentIdx + 1);
        break;
      case 'prev':
        if (currentScenario === 'asis' && state.asisStep === 8 && state.asisHomeSubview === 'pin') {
          state.asisHomeSubview = 'menu';
          render();
          break;
        }
        if (currentScenario === 'asis' && state.asisStep === 8 && state.asisHomeSubview === 'menu') {
          state.asisHomeSubview = 'home';
          render();
          break;
        }
        goToStep(currentScenario, currentIdx - 1);
        break;
      case 'restart':
        resetScenario(currentScenario);
        break;
      case 'go-compare':
        setMode('compare');
        break;
      case 'go-asis':
        setMode('asis', 0);
        break;
      case 'go-tobe':
        setMode('tobe', 0);
        break;
      case 'toggle-asis-doc':
        state.asisDocExpanded = !state.asisDocExpanded;
        render();
        break;
      case 'toggle-tobe-doc':
        state.tobeDocExpanded = !state.tobeDocExpanded;
        render();
        break;
      case 'asis-sign':
        if (!state.asisConsent) {
          state.validationError = 'Отметьте чекбокс согласия с документами, чтобы продолжить.';
          render();
          return;
        }
        goToStep('asis', 2);
        break;
      case 'asis-confirm-web-otp':
        if (!state.asisOtpWeb.trim()) {
          state.asisOtpWeb = '4829';
        }
        goToStep('asis', 3);
        break;
      case 'asis-confirm-dbo-otp':
        if (!state.asisOtpDbo.trim()) {
          state.asisOtpDbo = '7315';
        }
        goToStep('asis', 7);
        break;
      case 'asis-passcode-quickfill':
        state.asisPasscode = '2580';
        render();
        break;
      case 'asis-save-passcode':
        if (state.asisPasscode.length < 4) {
          state.asisPasscode = '2580';
        }
        goToStep('asis', 8);
        break;
      case 'tobe-confirm-dbo-otp':
        if (!state.tobeOtpDbo.trim()) {
          state.tobeOtpDbo = '5904';
        }
        goToStep('tobe', 4);
        break;
      case 'tobe-passcode-quickfill':
        state.tobePasscode = '2580';
        render();
        break;
      case 'tobe-save-passcode':
        if (state.tobePasscode.length < 4) {
          state.tobePasscode = '2580';
        }
        goToStep('tobe', 5);
        break;
      case 'tobe-sign':
        if (!state.tobeConsent) {
          state.validationError = 'Отметьте чекбокс согласия с документами, чтобы продолжить.';
          render();
          return;
        }
        goToStep('tobe', 6);
        break;
      case 'pin-quickfill':
        state.pinDigits = '1234';
        render();
        break;
      case 'tobe-save-pin':
        if (state.pinDigits.length < 4) {
          state.pinDigits = '1234';
        }
        state.pinStatus = 'saved';
        goToStep('tobe', 7);
        break;
      case 'tobe-skip-pin':
        state.pinStatus = 'skipped';
        goToStep('tobe', 7);
        break;
      case 'back-to-pin':
        goToStep('tobe', 6);
        break;
      case 'asis-open-menu':
        state.asisHomeSubview = 'menu';
        render();
        break;
      case 'asis-close-menu':
        state.asisHomeSubview = 'home';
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
        if (state.asisPinDigits.length < 4) {
          state.asisPinDigits = '1234';
        }
        state.asisPinSet = true;
        state.asisHomeSubview = 'home';
        render();
        break;
      default:
        break;
    }
  });

  // Delegated input & checkbox changes
  root.addEventListener('input', (event) => {
    const input = event.target.closest('[data-input]');
    if (!input) return;
    const key = input.dataset.input;
    state[key] = input.value;
  });

  root.addEventListener('change', (event) => {
    const checkbox = event.target.closest('[data-action]');
    if (!checkbox || checkbox.type !== 'checkbox') return;
    if (checkbox.dataset.action === 'toggle-asis-consent') {
      state.asisConsent = checkbox.checked;
      state.validationError = '';
      render();
    } else if (checkbox.dataset.action === 'toggle-tobe-consent') {
      state.tobeConsent = checkbox.checked;
      state.validationError = '';
      render();
    } else if (checkbox.dataset.action === 'toggle-biometrics') {
      state.biometricsEnabled = checkbox.checked;
      render();
    }
  });

  // Keyboard support for passcode & PIN entry screens
  window.addEventListener('keydown', (event) => {
    if (event.target.tagName === 'INPUT') return;

    let pinField = null;
    if (state.mode === 'asis' && state.asisStep === 7) {
      pinField = 'asisPasscode';
    } else if (state.mode === 'asis' && state.asisStep === 8 && state.asisHomeSubview === 'pin') {
      pinField = 'asisPinDigits';
    } else if (state.mode === 'tobe' && state.tobeStep === 4) {
      pinField = 'tobePasscode';
    } else if (state.mode === 'tobe' && state.tobeStep === 6) {
      pinField = 'pinDigits';
    }
    if (!pinField) return;

    if (/^[0-9]$/.test(event.key) && state[pinField].length < 4) {
      state[pinField] += event.key;
      render();
    } else if (event.key === 'Backspace' && state[pinField].length > 0) {
      state[pinField] = state[pinField].slice(0, -1);
      render();
    }
  });

  // Initial render
  updateHeaderTabs();
  render();
})();
