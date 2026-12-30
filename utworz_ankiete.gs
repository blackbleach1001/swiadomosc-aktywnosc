/**
 * Tworzy ankietę „Badanie świadomości społecznej na temat aktywności fizycznej” w Formularzach Google
 * razem z arkuszem odpowiedzi.
 *
 * Jak użyć:
 * 1. Wejdź na https://script.google.com i kliknij „Nowy projekt”.
 * 2. Usuń przykładowy kod i wklej cały ten plik.
 * 3. ZESPOL i KONTAKT są już uzupełnione (w razie zmian popraw poniżej).
 * 4. Wybierz funkcję utworzAnkiete i kliknij „Uruchom”. Zgódź się na uprawnienia.
 * 5. W „Dzienniku wykonania” pojawią się linki do formularza i arkusza.
 */

const ZESPOL  = "Zuzanna Sarbinowska, Bartosz Włodarczyk, Anna Kowalik-Conder, Weronika Plank, Arkadiusz Kąkolewski, Martin Mizdrak"; // osoby prowadzące badanie
const KONTAKT = "wplank@st.swps.edu.pl";                        // e-mail do kontaktu
const UCZELNIA = "Uniwersytet SWPS, Wydział Psychologii w Poznaniu";

const ANKIETA = {
 "title": "Badanie świadomości społecznej na temat aktywności fizycznej",
 "sections": [
  {
   "name": "Metryczka",
   "items": [
    {
     "id": "wiek",
     "t": "Ile masz lat?",
     "type": "single",
     "req": true,
     "opts": [
      "18–24",
      "25–34",
      "35–44",
      "45–54",
      "55–64",
      "65 lub więcej"
     ]
    },
    {
     "id": "plec",
     "t": "Płeć",
     "type": "single",
     "req": true,
     "opts": [
      "Kobieta",
      "Mężczyzna",
      "Inna",
      "Wolę nie podawać"
     ]
    },
    {
     "id": "wyksztalcenie",
     "t": "Wykształcenie (najwyższe ukończone)",
     "type": "single",
     "req": true,
     "opts": [
      "Podstawowe lub gimnazjalne",
      "Zasadnicze zawodowe",
      "Średnie",
      "Wyższe"
     ]
    },
    {
     "id": "miejsce",
     "t": "Miejsce zamieszkania",
     "type": "single",
     "req": true,
     "opts": [
      "Wieś",
      "Miasto do 100 tys. mieszkańców",
      "Miasto 100–500 tys. mieszkańców",
      "Miasto powyżej 500 tys. mieszkańców"
     ]
    },
    {
     "id": "status",
     "t": "Twoja obecna sytuacja",
     "type": "single",
     "req": true,
     "opts": [
      "Uczę się lub studiuję",
      "Pracuję",
      "Uczę się i pracuję",
      "Nie pracuję",
      "Jestem na emeryturze lub rencie"
     ]
    }
   ]
  },
  {
   "name": "Twoja aktywność",
   "items": [
    {
     "id": "dni",
     "t": "W ilu dniach w ostatnim tygodniu byłeś/byłaś aktywny/aktywna fizycznie przez co najmniej 30 minut (np. szybki marsz, rower, sport)?",
     "type": "single",
     "req": true,
     "opts": [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7"
     ]
    },
    {
     "id": "ocena",
     "t": "Jak oceniasz swoją aktywność fizyczną?",
     "type": "single",
     "req": true,
     "opts": [
      "Zdecydowanie za mała",
      "Raczej za mała",
      "Odpowiednia",
      "Raczej duża",
      "Bardzo duża"
     ]
    }
   ]
  },
  {
   "name": "Wiedza",
   "items": [
    {
     "id": "minuty",
     "t": "Ile minut aktywności fizycznej o umiarkowanej intensywności tygodniowo zaleca dorosłym Światowa Organizacja Zdrowia (WHO)?",
     "type": "single",
     "req": true,
     "opts": [
      "30–60 minut",
      "75–100 minut",
      "150–300 minut",
      "400–500 minut",
      "Nie wiem"
     ],
     "key": [
      "150–300 minut"
     ]
    },
    {
     "id": "silowe",
     "t": "Jak często według zaleceń dorośli powinni wykonywać ćwiczenia wzmacniające mięśnie?",
     "type": "single",
     "req": true,
     "opts": [
      "Raz w tygodniu",
      "Co najmniej 2 dni w tygodniu",
      "Codziennie",
      "Nie ma takiego zalecenia",
      "Nie wiem"
     ],
     "key": [
      "Co najmniej 2 dni w tygodniu"
     ]
    },
    {
     "id": "krotka",
     "t": "Czy aktywność trwająca krócej niż 10 minut (np. wejście po schodach) liczy się do zalecanej tygodniowej aktywności?",
     "type": "single",
     "req": true,
     "opts": [
      "Tak, liczy się każda aktywność",
      "Nie, musi trwać co najmniej 10 minut bez przerwy",
      "Nie wiem"
     ],
     "key": [
      "Tak, liczy się każda aktywność"
     ]
    },
    {
     "id": "intensywnosc",
     "t": "Po czym można rozpoznać, że aktywność ma umiarkowaną intensywność?",
     "type": "single",
     "req": true,
     "opts": [
      "Można swobodnie mówić, ale nie da się śpiewać",
      "Trudno powiedzieć kilka słów bez zaczerpnięcia oddechu",
      "Oddech i tętno w ogóle się nie zmieniają",
      "Nie wiem"
     ],
     "key": [
      "Można swobodnie mówić, ale nie da się śpiewać"
     ]
    },
    {
     "id": "dzieci",
     "t": "Ile aktywności fizycznej zaleca się dzieciom i młodzieży w wieku 5–17 lat?",
     "type": "single",
     "req": true,
     "opts": [
      "Średnio 60 minut dziennie",
      "30 minut 3 razy w tygodniu",
      "150 minut tygodniowo jak dorosłym",
      "Nie wiem"
     ],
     "key": [
      "Średnio 60 minut dziennie"
     ]
    },
    {
     "id": "korzysci",
     "t": "Które z poniższych efektów wiążą się, według aktualnej wiedzy, z regularną aktywnością fizyczną? Zaznacz wszystkie, które uważasz za prawdziwe.",
     "type": "multi",
     "req": true,
     "opts": [
      "Mniejsze ryzyko chorób serca",
      "Mniejsze ryzyko cukrzycy typu 2",
      "Łagodzenie objawów depresji i lęku",
      "Lepsza jakość snu",
      "Lepsze funkcjonowanie poznawcze",
      "Utrata masy ciała niezależnie od sposobu odżywiania",
      "Nie wiem"
     ],
     "key": [
      "Mniejsze ryzyko chorób serca",
      "Mniejsze ryzyko cukrzycy typu 2",
      "Łagodzenie objawów depresji i lęku",
      "Lepsza jakość snu",
      "Lepsze funkcjonowanie poznawcze"
     ]
    },
    {
     "id": "siedzenie",
     "t": "Czy osoba, która spełnia zalecenia dotyczące aktywności, ale przez większą część dnia siedzi, może mieć z tego powodu podwyższone ryzyko zdrowotne?",
     "type": "single",
     "req": true,
     "opts": [
      "Tak",
      "Nie",
      "Nie wiem"
     ],
     "key": [
      "Tak"
     ]
    },
    {
     "id": "depresja",
     "t": "Jak według Ciebie regularna aktywność fizyczna wpływa na objawy depresji?",
     "type": "single",
     "req": true,
     "opts": [
      "Nasila je",
      "Nie ma wpływu",
      "Łagodzi je",
      "Nie wiem"
     ],
     "key": [
      "Łagodzi je"
     ]
    }
   ]
  },
  {
   "name": "Przekonania",
   "items": [
    {
     "id": "zmeczenie",
     "t": "Na ile zgadzasz się ze stwierdzeniem: „Aby aktywność fizyczna przynosiła korzyści zdrowotne, trzeba się mocno zmęczyć”?",
     "type": "single",
     "req": true,
     "opts": [
      "Zdecydowanie się nie zgadzam",
      "Raczej się nie zgadzam",
      "Ani tak, ani nie",
      "Raczej się zgadzam",
      "Zdecydowanie się zgadzam"
     ]
    },
    {
     "id": "codzienne",
     "t": "Na ile zgadzasz się ze stwierdzeniem: „Codzienne czynności, takie jak szybki marsz do pracy czy prace w ogrodzie, mogą liczyć się do zalecanej aktywności”?",
     "type": "single",
     "req": true,
     "opts": [
      "Zdecydowanie się nie zgadzam",
      "Raczej się nie zgadzam",
      "Ani tak, ani nie",
      "Raczej się zgadzam",
      "Zdecydowanie się zgadzam"
     ]
    },
    {
     "id": "bariery",
     "t": "Co najczęściej utrudnia Ci aktywność fizyczną? Możesz zaznaczyć kilka odpowiedzi.",
     "type": "multi",
     "req": true,
     "opts": [
      "Brak czasu",
      "Zmęczenie",
      "Brak motywacji",
      "Koszty (np. karnet)",
      "Stan zdrowia lub ból",
      "Brak towarzystwa",
      "Brak odpowiedniego miejsca",
      "Nic mi nie utrudnia"
     ],
     "other": true
    },
    {
     "id": "zrodla",
     "t": "Skąd najczęściej czerpiesz wiedzę o aktywności fizycznej i zdrowiu? Możesz zaznaczyć kilka odpowiedzi.",
     "type": "multi",
     "req": true,
     "opts": [
      "Lekarz lub inny pracownik ochrony zdrowia",
      "Internet i media społecznościowe",
      "Szkoła lub uczelnia",
      "Trener lub instruktor",
      "Rodzina i znajomi",
      "Nie interesuję się tym tematem"
     ],
     "other": true
    },
    {
     "id": "lekarz",
     "t": "Czy lekarz lub inny pracownik ochrony zdrowia rozmawiał kiedyś z Tobą o Twojej aktywności fizycznej?",
     "type": "single",
     "req": true,
     "opts": [
      "Tak",
      "Nie",
      "Nie pamiętam"
     ]
    },
    {
     "id": "znajomy",
     "t": "Czy znasz osobę, której lekarz zalecił aktywność fizyczną jako część leczenia?",
     "type": "single",
     "req": true,
     "opts": [
      "Tak",
      "Nie",
      "Nie wiem"
     ]
    }
   ]
  },
  {
   "name": "Na koniec",
   "items": [
    {
     "id": "psychika",
     "t": "Napisz krótko, co wiesz o wpływie aktywności fizycznej na zdrowie psychiczne.",
     "type": "open",
     "req": false
    },
    {
     "id": "pomoc",
     "t": "Co mogłoby pomóc Ci być bardziej aktywnym/aktywną?",
     "type": "open",
     "req": false
    }
   ]
  }
 ]
};

function utworzAnkiete() {
  const form = FormApp.create(ANKIETA.title);
  form.setTitle(ANKIETA.title);
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(true);
  form.setShowLinkToRespondAgain(false);
  try { form.setRequireLogin(false); } catch (e) {}

  form.setDescription(
    "Badanie prowadzą studenci psychologii (" + UCZELNIA + "): " + ZESPOL + ". " +
    "Celem jest poznanie wiedzy i przekonań na temat aktywności fizycznej. " +
    "Wyniki zostaną wykorzystane wyłącznie w zbiorczej formie w pracy zaliczeniowej z przedmiotu Psychologia kliniczna i zdrowia.\n\n" +
    "Badanie jest anonimowe: nie zbieramy imion, adresów e-mail, numerów telefonów ani innych danych pozwalających Cię zidentyfikować. " +
    "Udział jest dobrowolny i w każdej chwili możesz przerwać wypełnianie. Ankieta zajmuje około 5–7 minut.\n\n" +
    "W razie pytań: " + KONTAKT
  );

  // 1. Świadoma zgoda – pierwsze pytanie
  const zgoda = form.addMultipleChoiceItem()
    .setTitle("Czy wyrażasz zgodę na udział w badaniu?")
    .setHelpText("Wypełnianie ankiety jest możliwe od 18. roku życia.")
    .setRequired(true);

  const strony = [];
  ANKIETA.sections.forEach(function (s) {
    const pb = form.addPageBreakItem().setTitle(s.name);
    strony.push(pb);
    s.items.forEach(function (it) { dodajPytanie(form, it); });
  });

  zgoda.setChoices([
    zgoda.createChoice("Tak, wyrażam zgodę i mam ukończone 18 lat", strony[0]),
    zgoda.createChoice("Nie wyrażam zgody", FormApp.PageNavigationType.SUBMIT)
  ]);

  form.setConfirmationMessage("Dziękujemy za udział w badaniu!");

  const ss = SpreadsheetApp.create(ANKIETA.title + " (odpowiedzi)");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log("Formularz do wypełniania: " + form.getPublishedUrl());
  Logger.log("Edycja formularza: " + form.getEditUrl());
  Logger.log("Arkusz odpowiedzi: " + ss.getUrl());
  Logger.log("ID arkusza (do panelu): " + ss.getId());
}

function dodajPytanie(form, it) {
  let item;
  if (it.type === "single") {
    item = form.addMultipleChoiceItem().setTitle(it.t).setChoiceValues(it.opts);
  } else if (it.type === "multi") {
    item = form.addCheckboxItem().setTitle(it.t).setChoiceValues(it.opts);
    if (it.other) item.showOtherOption(true);
  } else {
    item = form.addParagraphTextItem().setTitle(it.t);
  }
  item.setRequired(!!it.req);
}
