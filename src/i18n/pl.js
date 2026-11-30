export default {
  nav: { projects: 'Projekty', skills: 'Umiejętności', about: 'O mnie', contact: 'Kontakt', menu: 'Sekcje strony' },
  controls: { language: 'Język', darkTheme: 'Ciemny motyw', lightTheme: 'Jasny motyw' },
  hero: {
    intro:
      'Studiuję Informatykę na KUL w Lublinie. W ramach pracy licencjackiej zbudowałem system webowy dla centrum medycznego w React, Express i MongoDB. Szukam pierwszej pracy lub stażu w IT.',
    cv: 'Pobierz CV',
    contact: 'Napisz do mnie',
  },
  projects: {
    title: 'Projekty',
    code: 'Kod na GitHubie',
    med: {
      title: 'System dla centrum medycznego',
      summary:
        'Część praktyczna mojej pracy licencjackiej: pacjenci, lekarze, wizyty i uproszczona dokumentacja medyczna w jednej aplikacji webowej.',
      features: [
        'Cztery role: pacjent, lekarz, recepcjonista, administrator',
        'Rezerwacja wizyt z kontrolą nakładania się terminów',
        'Logowanie z JWT w ciasteczku HTTP-only i ochroną CSRF',
        'Dostęp do danych sprawdzany po stronie serwera dla każdej roli',
        'REST API z testami integracyjnymi',
      ],
      screensNote: 'Na zrzutach ekranu są zmyślone dane demonstracyjne.',
      chooseScreen: 'Wybierz zrzut ekranu',
      screens: {
        dashboard: 'Panel główny',
        appointments: 'Kalendarz wizyt',
        chart: 'Karta pacjenta',
        login: 'Logowanie',
      },
    },
    portfolio: {
      title: 'To portfolio',
      summary:
        'Strona w React i Vite: jasny i ciemny motyw, trzy języki, testy i automatyczne wdrażanie na GitHub Pages.',
    },
  },
  skills: { title: 'Umiejętności', other: 'Korzystałem też z' },
  about: {
    title: 'O mnie',
    text: 'W 2026 roku ukończyłem studia licencjackie z Informatyki i kontynuuję naukę na magisterskich. Równolegle uczę się na kursie Full-Stack w GoIT. Chcę dołączyć do zespołu, w którym będę mógł uczyć się od bardziej doświadczonych programistów.',
    languagesTitle: 'Języki',
    languages: 'ukraiński i rosyjski (ojczyste), polski (B2)',
    educationTitle: 'Edukacja',
    now: 'obecnie',
    master: { name: 'KUL, Informatyka, studia magisterskie', text: 'Obecne studia w Lublinie.' },
    bachelor: { name: 'KUL, Informatyka, studia licencjackie', text: 'Algorytmy, architektura systemów, matematyka i praktyczny projekt dyplomowy.' },
    goit: { name: 'GoIT, kurs Full-Stack Developer', text: 'JavaScript, React, Node.js i projekty zespołowe.' },
    certificatesTitle: 'Certyfikaty',
  },
  contact: {
    title: 'Kontakt',
    text: 'Najszybciej skontaktujesz się ze mną mailowo.',
    copy: 'Kopiuj adres',
    copied: 'Adres skopiowany',
    copyFailed: 'Nie udało się skopiować. Zaznacz adres ręcznie.',
  },
  footer: 'Kod źródłowy tej strony',
};
