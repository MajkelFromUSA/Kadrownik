# KADROWNIK

Statyczna aplikacja webowa (bez backendu) z wyzwaniami fotograficznymi. Dane przechowywane są lokalnie w `localStorage`, dzięki czemu wszystko działa na GitHub Pages.

## Uruchomienie lokalne

Najprościej otworzyć plik `index.html` w przeglądarce. Jeśli wolisz prosty serwer:

```bash
python3 -m http.server 8000
```

Następnie wejdź na `http://localhost:8000`.

## Włączenie GitHub Pages

1. Wejdź w **Settings → Pages**.
2. Wybierz **Deploy from branch**.
3. Branch: **main**.
4. Folder: **/root**.
5. Zapisz ustawienia.

## Kod dostępu

Kod znajduje się w pliku `app.js`:

```js
const ACCESS_CODE = "MAJKEL123";
```

Zmień wartość w jednym miejscu, aby ustawić nowy kod.

## Treści wycieczek

Lista wycieczek, opisy i wymagane zdjęcia znajdują się w tablicy `trips` w `app.js`.

## Dane i localStorage

Dane zapisywane są lokalnie na urządzeniu (per przeglądarka/komputer) w `localStorage`, więc nie synchronizują się między urządzeniami.

Używane klucze:

- `kadrownik_status_<id>` = `"done"` / `"todo"`
- `kadrownik_note_<id>` = notatka tekstowa
- `kadrownik_unlocked` = `"1"`

### Eksport / Import danych (backup)

Na ekranie głównym są przyciski **Eksportuj postępy** i **Importuj postępy**:

- **Eksport** zapisuje plik JSON (`kadrownik-backup.json`) z notatkami i statusami.
- **Import** wczytuje taki plik JSON i odtwarza dane w `localStorage`.

To najprostszy sposób na przeniesienie postępów między urządzeniami.
