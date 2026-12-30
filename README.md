# Panel badania świadomości: aktywność fizyczna

Psychologia kliniczna i zdrowia · projekt zaliczeniowy (badanie świadomości społecznej).

## Jak to działa

1. **Ankieta** to Formularz Google. Tworzy go skrypt `utworz_ankiete.gs` razem z arkuszem odpowiedzi.
2. **Odpowiedzi** trafiają automatycznie do Arkusza Google.
3. **Panel** (`index.html`, GitHub Pages) co minutę pobiera arkusz i pokazuje:
   - liczbę osób ze zgodą i postęp do 30 osób,
   - częstości metryczki (wiek, płeć, wykształcenie, miejsce zamieszkania, sytuacja),
   - wykres do każdego pytania (zielony = odpowiedź zgodna z zaleceniami WHO),
   - wskaźnik wiedzy (0–8) i jego rozkład, także w podgrupach metryczki,
   - odpowiedzi na pytania otwarte.
   Każdy wykres można pobrać jako PNG, a tabelę skopiować do Worda lub Excela. Całe dane: „Pobierz CSV”.

Osoby, które nie wyraziły zgody, są automatycznie pomijane w analizie.

## Uruchomienie (ok. 10 minut)

1. **Formularz:** wejdź na https://script.google.com → *Nowy projekt* → wklej `utworz_ankiete.gs`.
   Zespół i kontakt są już wpisane na górze skryptu → wybierz `utworzAnkiete` → *Uruchom*.
   W *Dzienniku wykonania* pojawią się: link do ankiety, link do edycji, link do arkusza i ID arkusza.
2. **Sprawdź formularz** w trybie edycji i popraw brzmienie pytań po swojemu.
3. **Arkusz:** *Udostępnij* → „Każda osoba mająca link: przeglądający” (panel czyta arkusz bez logowania; w arkuszu nie ma danych osobowych).
4. **Panel:** w `index.html` uzupełnij `SHEET_ID` i `FORM_URL`, wypchnij na GitHub i włącz GitHub Pages (Settings → Pages → branch `main`).
5. Wypełnij ankietę raz na próbę, sprawdź panel, a potem usuń próbny wiersz z arkusza.

Bez `SHEET_ID` panel pokazuje losowe dane przykładowe (żółty pasek u góry).

## Pliki

| Plik | Co to |
|---|---|
| `questions.json` | jedno źródło pytań: treść, odpowiedzi, klucz odpowiedzi do pytań o wiedzę |
| `utworz_ankiete.gs` | skrypt tworzący Formularz Google i arkusz |
| `index.html` | panel badawczy |
| `gen.py` | po zmianie `questions.json` odświeża pytania w skrypcie i w panelu |

Jeśli zmienisz treść pytań w formularzu ręcznie, zmień je tak samo w `questions.json` i uruchom `python3 gen.py` – panel dopasowuje kolumny arkusza po treści pytania.

## Klucz odpowiedzi

Pytania o wiedzę oparto na zaleceniach WHO z 2020 r. dotyczących aktywności fizycznej i siedzącego trybu życia:
- dorośli: 150–300 min tygodniowo aktywności umiarkowanej (lub 75–150 min intensywnej),
- ćwiczenia wzmacniające mięśnie co najmniej 2 dni w tygodniu,
- liczy się każda aktywność, także krótsza niż 10 minut,
- dzieci i młodzież 5–17 lat: średnio 60 minut dziennie,
- warto ograniczać czas siedzenia.

Źródło do samodzielnego sprawdzenia i zacytowania: wytyczne WHO z 2020 r. („WHO guidelines on physical activity and sedentary behaviour”) i ich omówienie w *British Journal of Sports Medicine* (Bull i in., 2020).
