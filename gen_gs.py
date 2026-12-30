import json
q=json.load(open("questions.json",encoding="utf-8"))
js=json.dumps(q,ensure_ascii=False,indent=1)
gs=r'''/**
 * Tworzy ankietę „%TITLE%” w Formularzach Google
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

const ANKIETA = %JSON%;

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
'''
gs=gs.replace("%TITLE%",q["title"]).replace("%JSON%",js)
open("utworz_ankiete.gs","w",encoding="utf-8").write(gs)
