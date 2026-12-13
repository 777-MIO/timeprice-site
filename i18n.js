(function () {
  var T = {
    en: {
      h1: 'See every price in hours of your life',
      lead: 'TimePrice puts a small badge next to each price in online shops: how many hours you have to work to pay for it. That pause is often enough to skip an impulse buy.',
      cta: 'Add to Chrome — free',
      ctaNote: 'Works in Chrome and Edge. 34 languages, any currency.',
      howTitle: 'How it works',
      s1t: 'Enter your income', s1: 'Monthly net pay and hours worked. It stays in your browser.',
      s2t: 'Shop as usual', s2: 'Next to each price you see what it costs in hours and workdays.',
      s3t: 'Decide consciously', s3: 'Freeze a purchase for 48 hours, track a goal, see the hours you saved.',
      priceTitle: 'Plans',
      f1: 'Amazon, AliExpress, Rozetka', f2: 'Hours and workdays on every price', f3: 'Any currency, 34 languages',
      perMonth: '/ month', orYear: 'or $24.99 / year', orLife: '$29.99 lifetime for the first 500 buyers',
      p1: 'Every shop: eBay, Allegro, Zalando, ASOS, Farfetch, OLX and 40+ more',
      p2: 'Purchase freeze vault (48 hours)', p3: 'Savings goals and a report of hours saved', p4: '10-year opportunity cost and reminders',
      trial: 'Try Pro free for 7 days.',
      q1: 'Does TimePrice see what I buy?',
      a1: 'No. Your income and settings stay in your browser. We collect only anonymous usage events and anonymous price points; see the <a href="privacy.html">Privacy Policy</a>.',
      q2: 'Why does it need access to all sites?',
      a2: 'Prices appear on thousands of shop pages. The extension reads only the prices on the page you open and draws the badge next to them.',
      q3: 'Can I get a refund?',
      a3: 'Yes, within 14 days of purchase. See the <a href="refund.html">Refund Policy</a>.',
      instTitle: 'Install',
      instText: 'TimePrice is being reviewed by the Chrome Web Store. The install link appears here as soon as it is approved.'
    },
    pl: {
      h1: 'Zobacz każdą cenę w godzinach swojego życia',
      lead: 'TimePrice dodaje obok każdej ceny w sklepie internetowym małą plakietkę: ile godzin musisz przepracować, żeby za to zapłacić. Ta chwila zastanowienia często wystarcza, by zrezygnować z zakupu pod wpływem impulsu.',
      cta: 'Dodaj do Chrome — za darmo',
      ctaNote: 'Działa w Chrome i Edge. 34 języki, każda waluta.',
      howTitle: 'Jak to działa',
      s1t: 'Wpisz swoje zarobki', s1: 'Miesięczna pensja netto i liczba godzin pracy. Dane zostają w Twojej przeglądarce.',
      s2t: 'Kupuj jak zwykle', s2: 'Obok każdej ceny widzisz, ile kosztuje w godzinach i dniach pracy.',
      s3t: 'Decyduj świadomie', s3: 'Zamroź zakup na 48 godzin, śledź cel oszczędzania, zobacz zaoszczędzone godziny.',
      priceTitle: 'Plany',
      f1: 'Amazon, AliExpress, Rozetka', f2: 'Godziny i dni pracy przy każdej cenie', f3: 'Każda waluta, 34 języki',
      perMonth: '/ miesiąc', orYear: 'lub 24,99 $ / rok', orLife: '29,99 $ na zawsze dla pierwszych 500 kupujących',
      p1: 'Każdy sklep: Allegro, OLX, Ceneo, eBay, Zalando, ASOS i ponad 40 innych',
      p2: 'Sejf zamrażania zakupów (48 godzin)', p3: 'Cele oszczędzania i raport zaoszczędzonych godzin', p4: 'Koszt utraconych korzyści w 10 lat i przypomnienia',
      trial: 'Wypróbuj Pro za darmo przez 7 dni.',
      q1: 'Czy TimePrice widzi, co kupuję?',
      a1: 'Nie. Twoje zarobki i ustawienia zostają w przeglądarce. Zbieramy tylko anonimowe zdarzenia i anonimowe ceny; zobacz <a href="privacy.html">Politykę prywatności</a>.',
      q2: 'Dlaczego potrzebuje dostępu do wszystkich stron?',
      a2: 'Ceny są na tysiącach stron sklepów. Rozszerzenie odczytuje tylko ceny na otwartej stronie i rysuje obok nich plakietkę.',
      q3: 'Czy mogę dostać zwrot pieniędzy?',
      a3: 'Tak, w ciągu 14 dni od zakupu. Zobacz <a href="refund.html">Politykę zwrotów</a>.',
      instTitle: 'Instalacja',
      instText: 'TimePrice czeka na weryfikację w Chrome Web Store. Link do instalacji pojawi się tutaj zaraz po zatwierdzeniu.'
    },
    uk: {
      h1: 'Бачиш ціну — бачиш, скільки годин життя вона коштує',
      lead: 'TimePrice додає біля кожної ціни в інтернет-магазині невеликий бейдж: скільки годин тобі треба відпрацювати, щоб це оплатити. Цієї паузи часто вистачає, щоб відмовитися від імпульсивної покупки.',
      cta: 'Додати в Chrome безкоштовно',
      ctaNote: 'Працює в Chrome і Edge. 34 мови, будь-яка валюта.',
      howTitle: 'Як це працює',
      s1t: 'Вкажи свій дохід', s1: 'Чиста зарплата за місяць і кількість робочих годин. Дані лишаються у твоєму браузері.',
      s2t: 'Купуй як завжди', s2: 'Біля кожної ціни видно, скільки вона коштує в годинах і робочих днях.',
      s3t: 'Вирішуй усвідомлено', s3: 'Заморозь покупку на 48 годин, стеж за ціллю, дивись, скільки годин зекономив.',
      priceTitle: 'Тарифи',
      f1: 'Amazon, AliExpress, Rozetka', f2: 'Години й робочі дні біля кожної ціни', f3: 'Будь-яка валюта, 34 мови',
      perMonth: '/ місяць', orYear: 'або $24,99 / рік', orLife: '$29,99 назавжди для перших 500 покупців',
      p1: 'Усі магазини: eBay, Allegro, Zalando, ASOS, Farfetch, OLX і ще понад 40',
      p2: 'Сейф заморозки покупок (48 годин)', p3: 'Цілі заощаджень і звіт зекономлених годин', p4: 'Упущена вигода за 10 років і нагадування',
      trial: 'Спробуй Pro безкоштовно 7 днів.',
      q1: 'Чи бачить TimePrice, що я купую?',
      a1: 'Ні. Твій дохід і налаштування лишаються в браузері. Ми збираємо лише анонімні події та анонімні ціни; див. <a href="privacy.html">Політику конфіденційності</a>.',
      q2: 'Навіщо доступ до всіх сайтів?',
      a2: 'Ціни є на тисячах сторінок магазинів. Розширення читає лише ціни на відкритій сторінці й малює біля них бейдж.',
      q3: 'Чи можна повернути гроші?',
      a3: 'Так, протягом 14 днів після покупки. Див. <a href="refund.html">Політику повернення</a>.',
      instTitle: 'Встановлення',
      instText: 'TimePrice зараз на перевірці в Chrome Web Store. Посилання для встановлення з’явиться тут одразу після схвалення.'
    }
  };

  function pick() {
    var saved = localStorage.getItem('tp-lang');
    if (saved && T[saved]) return saved;
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (nav === 'pl') return 'pl';
    if (nav === 'uk' || nav === 'ru') return 'uk';
    return 'en';
  }

  function apply(lang) {
    var d = T[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k]) el.innerHTML = d[k];
    });
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-lang') === lang);
    });
  }

  document.querySelectorAll('.langs button').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-lang');
      localStorage.setItem('tp-lang', l);
      apply(l);
    });
  });
  apply(pick());
})();
