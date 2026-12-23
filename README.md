# AI-Booster

**Unlocking growth in AI.**

AI-Booster is een Nederlandstalige website rond AI-strategie, adoptie en praktische toepassingen. De website is opgebouwd met [Hugo](https://gohugo.io/) en wordt voorlopig gepubliceerd via Cloudflare Workers.

> **Status:** website in ontwikkeling. Een aantal cursusonderdelen, nieuwsberichten en referenties zijn demonstratie-inhoud. Controleer die vóór publieke lancering.

## Wat vind je op de website?

- **Advisory:** inzichten, nieuws en ondersteuning bij AI-strategie en adoptie.
- **Academy:** opleidingen, tutorials en een meerledige cursus *AI voor beginners*.
- **Applications:** verkenning van concrete AI-toepassingen.
- **Approach:** de werkwijze *Explore · Enable · Activate*.
- **Contact:** formulier voor vragen en samenwerking (vereist externe configuratie).

## Vereisten

- Een recente versie van **Hugo**. De website werd eerder gegenereerd met Hugo 0.154.5; een volledige compatibiliteitstest is nog uit te voeren.
- Git, als je de repository lokaal wilt klonen.

## Lokaal starten

```bash
git clone https://github.com/merlebecque/ai-booster.git
cd ai-booster
hugo server -D
```

Open vervolgens **http://localhost:1313/**.

Een productiebuild maken:

```bash
hugo --minify
```

Hugo schrijft de gegenereerde site standaard naar `public/`.

## Projectstructuur

```text
ai-booster/
├── hugo.toml              # Hugo-configuratie en siteparameters
├── content/               # Markdown-inhoud, waaronder Academy-cursusdelen
├── layouts/               # Pagina- en cursuslayouts
│   ├── _default/          # Herbruikbaar cursustemplate
│   └── partials/          # Header, footer, cursusnavigatie, enz.
├── static/                # CSS, JavaScript, afbeeldingen en faviconbestanden
└── public/                # Gegenereerde output (geen broncode)
```

De exacte inhoud van de mappen kan evolueren. Bewerk in de regel **`content/`, `layouts/`, `static/` en `hugo.toml`**, niet de gegenereerde bestanden in `public/`.

## Academy: cursusinhoud toevoegen

De meerledige cursus gebruikt Markdown-bestanden in `content/academy/` met de gedeelde layout `course`. De volgorde wordt bepaald door `weight`.

Voorbeeld van front matter:

```yaml
---
title: "Een nieuw hoofdstuk"
layout: "course"
course: "ai-voor-beginners"
course_title: "AI voor beginners"
course_label: "Cursus"
level: "Basis"
duration: "2 uur"
weight: 4
description: "Korte beschrijving van dit hoofdstuk."
---
```

De gedeelde template en partials verzorgen de hoofdstuknavigatie, voortgangsindicator en vorige/volgende-links. Geef elk hoofdstuk een unieke `weight` binnen dezelfde cursus.

## Contactformulier

De contactpagina gebruikt **Formspree** als externe verwerkingsdienst. Zet het endpoint in `hugo.toml`:

```toml
[params]
formspree_endpoint = "https://formspree.io/f/JOUW_FORMULIER_ID"
```

Zonder geldig endpoint verstuurt het formulier geen berichten. Test na configuratie een echte verzending, foutafhandeling en antispambeveiliging. Controleer ook de privacyverklaring en de verwerking van persoonsgegevens voordat de site publiek wordt ingezet.

## Publicatie via Cloudflare Workers

De website wordt voorlopig via Cloudflare Workers gehost. De concrete deploymentconfiguratie en het productieadres zijn niet in deze README vastgelegd.

1. Bouw de site met `hugo --minify`.
2. Controleer of `baseURL` overeenkomt met de publieke URL, of geef die expliciet mee tijdens de build, bijvoorbeeld `hugo --minify --baseURL https://jouw-domein.example/`.
3. Publiceer de gegenereerde `public/`-map via de ingestelde Cloudflare-workflow.
4. Test na publicatie de navigatie, Academy-pagina's, favicon en het contactformulier.

> In de huidige ontwikkelconfiguratie staat `baseURL` op `http://localhost:1313/`. Gebruik dat niet ongewijzigd als productieadres.

## Kwaliteitscontrole vóór publicatie

- [ ] Hugo-build zonder fouten.
- [ ] Alle interne links en ankers werken.
- [ ] Academy: hoofdstukvolgorde, voortgang en vorige/volgende werken.
- [ ] Desktop-, tablet- en mobiele weergave getest.
- [ ] Toetsenbordnavigatie, contrast en formulierlabels gecontroleerd.
- [ ] Formspree geactiveerd en echte verzending getest.
- [ ] Fictieve referenties, voorbeeldnieuws en eventuele placeholdergegevens verwijderd of duidelijk gemarkeerd.
- [ ] SEO-metagegevens, privacyinformatie en productie-URL nagekeken.
- [ ] Lighthouse- en toegankelijkheidscontrole uitgevoerd.

## Bijdragen en wijzigingen

Werk bij voorkeur in de Hugo-bronbestanden en controleer wijzigingen eerst lokaal met `hugo server -D`. Houd aanpassingen beperkt tot de betrokken bestanden en controleer na een wijziging of bestaande pagina's en navigatie behouden blijven.

## Licentie

Er is in deze README **geen licentie toegekend**. Voeg een `LICENSE`-bestand toe als je hergebruik van de code expliciet wilt toestaan.
