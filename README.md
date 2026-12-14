# UkrKovka redesign — static preview

Static build of the UkrKovka website redesign, served with GitHub Pages. The pages use the same URL slugs as ukrkovka.com.ua, so the structure can be laid over the live site.

| Page | Path | Live page it maps to |
| --- | --- | --- |
| Landing for social traffic | `/` | https://ukrkovka.com.ua/ |
| Category: Ковані вироби | `/kovani-vyroby/` | https://ukrkovka.com.ua/kovani-vyroby/ |
| Product with models: Ковані перила | `/kovani-vyroby/kovani-perila/` | https://ukrkovka.com.ua/kovani-vyroby/kovani-perila/ |
| Model: «Лоренс» | `/kovani-vyroby/kovani-perila/lorens/` | https://ukrkovka.com.ua/kovani-vyroby/kovani-perila/lorens/ |
| Project: Франкфурт-на-Майні | `/kovani-vyroby/kovani-perila/lorens/lorens/` | https://ukrkovka.com.ua/kovani-vyroby/kovani-perila/lorens/lorens/ |
| Product with types: Дерев’яні сходи | `/vyroby-z-dereva/derevyani-sxodi/` | https://ukrkovka.com.ua/vyroby-z-dereva/derevyani-sxodi/ |
| Lead page for ads (new) | `/rozrahunok/` | none |

Links to pages that have no template here open the live site.

## Notes

- Plain HTML with inline styles. `site.js` runs the mobile menu, the railing filter, the model gallery and the cost quiz. The quiz does not send data anywhere yet.
- Photos come from the client's own pages on ukrkovka.com.ua, captured at screen resolution. Use the originals from the live site for production.
- Every page has `noindex, nofollow`, so this preview does not compete with the live site in search.
