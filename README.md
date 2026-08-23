# Resume Maker

A Vite + React resume builder with a template-first flow, live resume preview, individual section alignment, reliable month/year date controls, PDF export, and DOCX export.

## Run locally

Use Node 20.19+.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

`node_modules` is intentionally not included in the project ZIP. Install dependencies on the machine where you run the project.

## User flow

1. The user opens the site.
2. The user selects a resume template.
3. The builder opens with that selected template.
4. The user edits the resume with live preview.
5. PDF and DOCX downloads are unlocked through a rewarded ad when Google Ad Manager is configured.

## Google advertising integration

This project intentionally separates three different Google products because they do different jobs:

### 1. Google Ads tag — visitor and conversion tracking

Set:

```env
VITE_GOOGLE_ADS_ID=AW-XXXXXXXXXX
```

The Google tag is installed from `index.html` in the `<head>` and is loaded only when the value starts with `AW-`.

For separate successful PDF and DOCX download conversion actions, create conversion actions in Google Ads and set the label portion:

```env
VITE_GOOGLE_ADS_PDF_CONVERSION_LABEL=
VITE_GOOGLE_ADS_DOCX_CONVERSION_LABEL=
```

The app sends the conversion event only after the file export completes successfully.

### 2. Google AdSense — display ads / Auto ads

Set your approved AdSense publisher ID and ad slot IDs:

```env
VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
VITE_ADSENSE_DISPLAY_SLOT=
VITE_ADSENSE_HOME_SLOT=
VITE_ADSENSE_TEMPLATES_SLOT=
VITE_ADSENSE_BUILDER_SLOT=
```

The AdSense loader is installed in `index.html`. Responsive display ad placements are included on the landing page, Templates page, and Builder. If page-specific slot IDs are blank, the common `VITE_ADSENSE_DISPLAY_SLOT` is used.

If you enable Auto ads, anchor ads, or vignette ads in your AdSense account, Google can additionally manage those formats using the same AdSense loader. Your site must be added and approved in AdSense before live ads can serve.

### 3. Google Ad Manager — rewarded ad before PDF/DOCX

The download gate uses Google Publisher Tag (GPT) rewarded web ads, not the Google Ads tracking tag and not a normal AdSense display unit.

Create a rewarded web ad unit in Google Ad Manager and set its ad-unit path:

```env
VITE_GAM_REWARDED_AD_UNIT=/NETWORK_ID/resume_download_rewarded
```

When the user clicks PDF or DOCX:

- A clear opt-in dialog appears.
- The user chooses **Watch ad & download**.
- The file remains locked unless Google fires the rewarded grant event.
- Closing the ad early does not unlock the download.
- If no rewarded ad is available, the user is asked to try again later.

The app does not contain fake publisher IDs, fake ad slots, or test credentials. You must add your own Google account values before deployment.

## Consent and Google policies

Rewarded ads require user opt-in before display. This project includes that opt-in dialog. You are still responsible for configuring Google consent requirements, privacy disclosures, and a Google-certified CMP where required for your visitors and region. Also make sure your rewarded implementation and reward meet Google Ad Manager policies.

## Privacy note

Resume content remains stored locally in the browser by this application. When Google Ads, AdSense, or Ad Manager are enabled, those Google services may process browser/device identifiers, cookies, advertising events, and measurement data according to your Google configuration and applicable consent requirements.

## Templates

The existing Resume Maker interface is kept intact. The template gallery uses the JadeAI-inspired template catalog. Gallery cards use preview-only sample content so the designs are visible and do not overwrite the user's actual resume. The Builder renders the user's real resume data.

Upstream template source reference: `LingyiChen-AI/JadeAI` at revision `0092efa7c5da5024603ddfd6693facac44ac5735`. Upstream licensing information is included in `third_party/JadeAI/` when present in the project package.

## Draft/session behavior

- Opening the website in a fresh tab does not restore an old resume into the landing page.
- `Create` starts a template-first new-resume flow. Choosing a template immediately overwrites the previous persisted draft with a blank resume.
- Refreshing the Builder in the same browser tab restores the active draft using session-scoped editing state plus IndexedDB/localStorage persistence.
- The landing-page product preview uses dedicated preview-only sample data and never reads the user's saved resume.
- `Change template` from an active Builder session changes only the template and preserves the current resume content.
