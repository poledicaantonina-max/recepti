# Plan ishrane: postavljanje aplikacije

Aplikacija se instalira na telefon i laptop sa svojom ikonicom i radi i bez interneta.
Telefon i laptop vide isti plan i spisak preko besplatne baze (Supabase), sa ličnim kodom za povezivanje. Nema prijave mejlom.

Za postavljanje treba oko 15 minuta, i to samo jednom.

## 1. Baza (Supabase), besplatno

1. Napravi nalog na supabase.com i novi projekat (bilo koje ime, region najbliži tebi, npr. Frankfurt).
2. Otvori **SQL Editor**, nalepi ceo sadržaj fajla `supabase.sql` i pokreni ga (Run).
3. Kopiraj dve vrednosti (dugme **Connect** na vrhu projekta, ili Project Settings → API Keys):
   - **Project URL** (izgleda kao `https://abcd1234.supabase.co`)
   - **Publishable key** (počinje sa `sb_publishable_`)
4. Otvori `config.js` u Notepad-u (Windows) ili TextEdit-u (Mac) i zameni `https://TVOJ-PROJEKAT.supabase.co` i `TVOJ-PUBLISHABLE-KLJUC` tim vrednostima, između navodnika. Sačuvaj.

Publishable ključ sme da stoji u aplikaciji. Baza je zaključana i dozvoljava samo čitanje i upis plana za tačan kod.

Napomena: besplatni Supabase projekat se pauzira posle nedelju dana bez korišćenja. Ako ga koristiš svakodnevno, to se ne dešava. Ako se pauzira, aplikacija i dalje radi na uređaju, a projekat ponovo uključiš jednim klikom u Supabase-u.

## 2. Hosting (Netlify), besplatno

1. Napravi besplatan nalog na netlify.com. Bez naloga se sajt briše posle kratkog vremena.
2. Otvori **app.netlify.com/drop** i prevuci ceo ovaj folder (sa `index.html`, `config.js`, ikonicama…).
3. Dobićeš adresu tipa `https://ime-nesto.netlify.app`. U podešavanjima sajta možeš da promeniš ime, npr. `plan-ishrane-nina`.

## 3. Instalacija na telefon

- **iPhone (Safari):** otvori adresu → dugme Deli → „Dodaj na početni ekran“.
- **Android (Chrome):** otvori adresu → meni ⋮ → „Instaliraj aplikaciju“ ili „Dodaj na početni ekran“.
- **Laptop (Chrome ili Edge):** ikonica za instalaciju u adresnoj traci, ili samo koristi link.

## 4. Povezivanje telefona i laptopa

1. Na telefonu: **Spisak** → dole **Poveži telefon i laptop** → **Napravi kod**.
2. Na laptopu: isto mesto → **Imam kod** → upiši kod → **Poveži ovaj uređaj**.

Od tada oba uređaja vide isti plan, spisak i „imam“. Promene stižu kad otvoriš aplikaciju ili se vratiš u nju.
Ako na dva uređaja menjaš u istom trenutku, važi poslednja izmena.

Kod čuvaj za sebe: ko ga ima, vidi i menja tvoj plan. Ako nekome **namerno** daš kod (npr. ukućanu), delite isti spisak.

## 5. Dodavanje recepta

Pošalji Claude-u sliku ili tekst recepta i napiši: **„pretvori u format za Plan ishrane“**.
Odgovor nalepi u aplikaciji: **Recepti** → **Dodaj recept** → nalepi → **Dodaj recept**.

Format možeš da pišeš i sam:

```
naziv: Piletina sa povrćem
obrok: Ručak
porcija: 4
kutija: da
podgreva: da
po porciji: 450 kcal, P 40 g, UH 30 g, M 15 g
sastojci:
- pileće belo meso; 600; g
- luk; 1; kom
- maslinovo ulje; 2; kaš
postupak:
1. Iseci piletinu i luk.
2. Prodinstaj 20 minuta.
```

Jedinice su samo `g`, `ml`, `kom` ili `kaš`. Red „po porciji“ nije obavezan.

## 6. Slanje aplikacije drugima

Pošalji im adresu sa Netlify-ja. Svako instalira aplikaciju i, ako želi, napravi svoj kod. Njihovi planovi su odvojeni od tvog.

## 7. Nove verzije

Kad dobiješ novi `index.html`, zameni ga u folderu (zadrži svoj `config.js`) i prevuci folder ponovo na Netlify, u delu **Deploys** tog sajta.
