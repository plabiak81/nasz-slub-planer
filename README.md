# Nasz Ślub — strona sprzedażowa

Statyczna strona sprzedażowa planera ślubnego, gotowa do publikacji przez GitHub Pages.

## 1. Ustaw adres sprzedaży

Otwórz `config.js` i zmień:

```js
window.SHOP_URL = "https://twojadomena.pl/nasz-slub-planer";
```

Na prawdziwy adres strony z koszykiem, płatnością lub bezpośrednim checkoutem.

## 2. Opublikuj przez GitHub Pages

1. Wejdź w **Settings → Pages**.
2. W sekcji **Build and deployment** wybierz **Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)`.
4. Zapisz i odczekaj 1–2 minuty.

Adres strony:

```text
https://plabiak81.github.io/nasz-slub-planer/
```

## 3. Podłącz własną domenę

W **Settings → Pages → Custom domain** wpisz np. `sklep.twojadomena.pl`. Następnie dodaj rekord CNAME w DNS zgodnie z instrukcją GitHuba.

## Pliki

- `index.html` — strona sprzedażowa
- `config.js` — jeden adres docelowy dla wszystkich przycisków
- `oferta-marketplace.md` — gotowa oferta
- `posty.md` — 7 postów sprzedażowych
- `strategia.md` — plan sprzedaży
- `linki.md` — miejsca wklejenia linków

## Ważne

Strona nie zawiera systemu płatności. Przyciski prowadzą do zewnętrznego adresu ustawionego w `config.js`.
