# Huawei Cloud — Global Data Center Sovereignty Dashboard

An interactive Leaflet map plotting **every Huawei Cloud data-center region
worldwide**, built for **data-sovereignty analysis**.

> Scope: **US, Canada and India are excluded** per request. Huawei Cloud
> operates no production regions in those countries, so the set below is
> effectively the complete global region footprint.

## What it shows

- **25 Huawei Cloud regions** across **17 countries/territories** and 6 geographies.
- Each marker carries sovereignty-relevant metadata: region code, Availability
  Zone count, launch year, **governing jurisdiction**, and an
  **operator-law-reach** assessment (exposure to PRC data-access laws given
  Huawei's PRC domicile).
- Colour-coded by geography; click any marker or sidebar entry for details.
- Live filtering by geography and free-text search (region / city / country /
  jurisdiction).

## Coverage by geography

| Geography | Regions |
|---|---|
| China (mainland) | Beijing, Ulanqab, Shanghai, Qingdao, Guangzhou, Shenzhen, Guiyang/Gui'an, Chengdu, Wuhu |
| Asia Pacific | Hong Kong, Bangkok, Singapore, Jakarta, Kuala Lumpur, Manila |
| Europe | Dublin (Ireland) |
| Middle East | Riyadh (Saudi Arabia), Istanbul (Türkiye) |
| Africa | Johannesburg (South Africa), Cairo (Egypt) |
| Latin America | Mexico City, São Paulo, Santiago, Buenos Aires, Lima |

## Sovereignty model

- **High exposure** — China/Hong Kong regions: PRC CSL / DSL / PIPL apply directly.
- **Elevated / Contested** — Hong Kong (one country, two systems) and EU-Dublin
  (GDPR vs. Chinese-parent obligations).
- **Local-law** — overseas regions primarily governed by local data-protection
  law, with residual debate over the reach of Chinese law onto the parent.

> **Caveat:** Because Huawei Technologies is PRC-domiciled, regions *outside*
> China may still carry residual exposure to Chinese extraterritorial
> data-access laws regardless of local jurisdiction. This is the core tension
> the dashboard is designed to surface.

CDN/edge **PoPs (2,800+)** are intentionally excluded — they cache/route
content and are **not** data-residency locations.

## Run it

It's a static site — no build step.

```bash
# from the repo root
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` directly in a browser.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page shell + Leaflet CDN includes |
| `css/styles.css` | Dark dashboard theme |
| `js/data.js` | The Huawei Cloud region dataset (source of truth) |
| `js/app.js` | Leaflet map, markers, filters, sidebar logic |

## Data sources (verified June 2026)

- Huawei Cloud International — *Supported Service Regions* FAQ
- Huawei Cloud — *Global Infrastructure* ("101 AZs across 34 regions")
- Huawei Cloud — *Regions and Locations of Data Centers* (data protection)
- IDA Ireland / DataCenterDynamics — EU-Dublin region
- DataCenterDynamics — ME-Riyadh (Center3 facility)
- Reporting on China's *Eastern Data, Western Compute* (Ulanqab, Gui'an, etc.)

> Coordinates are city-centroid approximations for visualisation, not exact
> facility addresses. Region codes follow Huawei Cloud's public endpoint naming.
