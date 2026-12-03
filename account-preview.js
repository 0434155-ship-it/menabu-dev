
(() => {
  'use strict';

  const cartButton = document.querySelector('.navtools #cartBtn');
  if (!cartButton) return;

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'account-preview-toggle';
  toggle.setAttribute('aria-haspopup', 'dialog');
  toggle.setAttribute('aria-controls', 'account-preview-dialog');
  toggle.innerHTML = `
    <svg class="account-preview-icon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false">
      <circle cx="12" cy="7.5" r="3.25"></circle><path d="M5 20v-1a7 7 0 0 1 14 0v1"></path>
    </svg>
    <span class="account-preview-toggle-label">Войти</span>`;

  const dialog = document.createElement('dialog');
  dialog.id = 'account-preview-dialog';
  dialog.className = 'account-preview-dialog';
  dialog.setAttribute('aria-labelledby', 'account-preview-title');
  dialog.innerHTML = `
    <div class="account-preview-content">
      <button class="account-preview-close" type="button" aria-label="Закрыть кабинет">×</button>
      <p class="account-preview-kicker">Демонстрация кабинета</p>
      <h2 id="account-preview-title" tabindex="-1">Вход по телефону</h2>

      <div class="account-preview-panel" data-account-preview-panel="login">
        <p>Посмотрите, как будут отображаться ваши заказы. Для примера используем условный номер.</p>
        <label class="account-preview-field">
          Номер телефона
          <input type="tel" autocomplete="off" readonly value="+7 (900) 000-00-00">
        </label>
        <div class="account-preview-actions">
          <button class="account-preview-primary" type="button" data-account-preview-next>Посмотреть пример кабинета</button>
          <button class="account-preview-secondary" type="button" data-account-preview-guest>Продолжить как гость</button>
        </div>
      </div>

      <div class="account-preview-panel" data-account-preview-panel="orders" hidden>
        <p>Пример расписания выдачи праздничной выпечки.</p>
        <div class="account-preview-orders">
          <article class="account-preview-order">
            <h3><time datetime="2026-12-25">25 декабря 2026</time></h3>
            <p>Мытищи, ул. Сукромка, 5</p>
            <ul>
              <li>Классический штоллен · 1 шт.</li>
              <li>Фруткейк «Щелкунчик» · 1 шт.</li>
            </ul>
          </article>
          <article class="account-preview-order">
            <h3><time datetime="2026-12-27">27 декабря 2026</time></h3>
            <p>Мытищи, Новомытищинский проспект, 64к1</p>
            <ul>
              <li>Панеттоне «Три шоколада» · 1 шт.</li>
            </ul>
          </article>
        </div>
        <div class="account-preview-actions">
          <button class="account-preview-secondary" type="button" data-account-preview-back>Назад ко входу</button>
          <button class="account-preview-primary" type="button" data-account-preview-guest>Продолжить как гость</button>
        </div>
      </div>
    </div>`;

  const title = dialog.querySelector('#account-preview-title');
  const login = dialog.querySelector('[data-account-preview-panel="login"]');
  const orders = dialog.querySelector('[data-account-preview-panel="orders"]');
  function showPanel(showOrders) {
    login.hidden = showOrders;
    orders.hidden = !showOrders;
    title.textContent = showOrders ? 'Ближайшие выдачи' : 'Вход по телефону';
    if (dialog.open) {
      dialog.scrollTop = 0;
      title.focus();
    }
  }

  toggle.addEventListener('click', () => {
    showPanel(false);
    dialog.showModal();
    title.focus();
  });
  dialog.querySelector('[data-account-preview-next]').addEventListener('click', () => showPanel(true));
  dialog.querySelector('[data-account-preview-back]').addEventListener('click', () => showPanel(false));
  dialog.querySelector('.account-preview-close').addEventListener('click', () => dialog.close());
  dialog.querySelectorAll('[data-account-preview-guest]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('close', () => toggle.focus());

  cartButton.before(toggle);
  document.body.append(dialog);
})();
