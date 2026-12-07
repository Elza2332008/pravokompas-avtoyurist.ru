(() => {
  const headerHost = document.getElementById('site-header');
  const footerHost = document.getElementById('site-footer');
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const header = `
    <div class="topbar">
      <div class="container topbar__inner">
        <div class="topbar__left">
          <span class="topbar__dot"></span>
          <span>Уфа и Республика Башкортостан</span>
          <span class="topbar__sep"></span>
          <span>Пн–Вс, 09:00–21:00 · срочные выезды 24/7</span>
        </div>
        <div class="topbar__right">
          <a href="contacts.html">Контакты</a>
          <a href="https://t.me/" target="_blank" rel="noopener">Telegram</a>
          <a href="https://wa.me/" target="_blank" rel="noopener">WhatsApp</a>
          <a href="mailto:info@example.ru">info@example.ru</a>
        </div>
      </div>
    </div>

    <header class="header" id="header">
      <div class="container header__inner">
        <a class="logo" href="index.html" aria-label="ПравоКомпас — на главную">
          <span class="logo__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none"><path d="M16 3 27 8v8c0 6.2-4.4 10.7-11 13C9.4 26.7 5 22.2 5 16V8l11-5Z" stroke="currentColor" stroke-width="1.6"/><path d="M11 15.5 14.5 19 21 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <span class="logo__text">
            <strong>ПравоКомпас</strong>
            <small>автоюристы в Уфе</small>
          </span>
        </a>

        <nav class="nav" id="nav" aria-label="Главное меню">
          <a href="index.html">Главная</a>
          <a href="services.html">Услуги</a>
          <a href="practice.html">Практика</a>
          <a href="prices.html">Цены</a>
          <a href="team.html">Команда</a>
          <a href="useful.html">Полезное</a>
          <a href="blog.html">Блог</a>
          <a href="contacts.html">Контакты</a>
        </nav>

        <div class="header__actions">
          <a class="header__phone" href="tel:+79000000000">
            <span>+7 (900) 000-00-00</span>
            <small>звонок бесплатный</small>
          </a>
          <a class="btn btn--gold" href="contacts.html#form">Бесплатный разбор</a>
          <button class="burger" id="burger" aria-label="Открыть меню" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  `;

  const footer = `
    <footer class="footer">
      <div class="container footer__grid">
        <div class="footer__brand">
          <a class="logo logo--light" href="index.html">
            <span class="logo__mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none"><path d="M16 3 27 8v8c0 6.2-4.4 10.7-11 13C9.4 26.7 5 22.2 5 16V8l11-5Z" stroke="currentColor" stroke-width="1.6"/><path d="M11 15.5 14.5 19 21 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="logo__text"><strong>ПравоКомпас</strong><small>автоюристы в Уфе</small></span>
          </a>
          <p>Автомобильные споры, ДТП, страховые выплаты и защита прав в Уфе и Республике Башкортостан.</p>
          <div class="footer__social">
            <a href="https://t.me/" target="_blank" rel="noopener">Telegram</a>
            <a href="https://wa.me/" target="_blank" rel="noopener">WhatsApp</a>
            <a href="tel:+79000000000">Позвонить</a>
          </div>
        </div>
        <div class="footer__col">
          <h4>Автоюристу</h4>
          <a href="service.html?id=dtp">ДТП и страховые</a>
          <a href="service.html?id=license">Лишение прав</a>
          <a href="service.html?id=criminal">Уголовная защита</a>
          <a href="service.html?id=damages">Взыскание ущерба</a>
          <a href="service.html?id=expertise">Автоэкспертиза</a>
        </div>
        <div class="footer__col">
          <h4>Компания</h4>
          <a href="team.html">Команда</a>
          <a href="practice.html">Практика</a>
          <a href="prices.html">Цены</a>
          <a href="useful.html">Полезное</a>
          <a href="contacts.html">Контакты</a>
        </div>
        <div class="footer__col">
          <h4>Документы</h4>
          <a href="privacy.html">Политика ПД</a>
          <a href="privacy.html">Согласие на обработку</a>
          <a href="about.html#requisites">Реквизиты</a>
          <a href="documents.html">Образец договора</a>
        </div>
      </div>
      <div class="container footer__bottom">
        <span>© 2026 ПравоКомпас. Демонстрационный макет. Фото и имена — заглушки, заменить на реальные.</span>
        <span>Не является публичной офертой. Результат каждого дела зависит от обстоятельств.</span>
      </div>
    </footer>
  `;

  const mobileBar = `
    <div class="mobile-bar">
      <a href="tel:+79000000000">Позвонить</a>
      <a href="quiz.html">Оценить шансы</a>
    </div>
  `;

  if (headerHost) headerHost.innerHTML = header;
  if (footerHost) footerHost.innerHTML = footer;
  if (!document.querySelector('.mobile-bar')) {
    document.body.insertAdjacentHTML('beforeend', mobileBar);
  }

  document.querySelectorAll('.nav a').forEach(link => {
    const href = (link.getAttribute('href') || '').split('#')[0];
    if (href === page || (page === '' && href === 'index.html')) link.classList.add('is-active');
  });
})();
