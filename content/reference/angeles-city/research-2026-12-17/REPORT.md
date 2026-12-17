# Angeles City Gap Research Report (2026-12-17)

This report documents the two-stage evidence-first research campaign on branch `research/gap-fill-12-17` covering Workstreams W1–W10 for Angeles City (`angelescity.gov.ph` and external T1/T2 government portals).
Across 66 logged crawl attempts (43 HTTP 200 captures), 76 atomic claims were extracted into `claims.jsonl` and independently verified by adversarial verifier subagents: **66 `verified`**, **0 `single-source`**, **0 `conflicting`**, **5 `stale`**, and **5 `rejected`** (never published).
Published Priority A service coverage increased from **43 to 52 guides** (+3 W5 disaster-preparedness guides in Stage 1; +6 guides across W1, W2, and W3 in Stage 2), leaving **8 documented source gaps** out of 60 total service topics.
Under Priority B, **30 of 35** previously missing public school addresses in `content/site/city.json` were filled via exact DepEd School ID matching from DepEd SDO Angeles City, and **3 new office records** (`office-6` ACDRRMO, `office-7` City Veterinary Office, `office-8` City Agriculture Office) were added.
COMELEC Minute Resolution No. 26-0842 / RA 12326 reset the November 2026 BSKE to November 13, 2028, so all 33 existing `barangay-officials.json` records remain current without overwrite.
Priority D change detection checked all 43 pre-existing guides and identified one material form/requirement update (`health-services/apply-for-worker-health-certificate-cards`).
All checks in `npm run check:ci` passed with zero errors or warnings after final integration.

---

## 1. Priority A Coverage Table (17 Gaps)

| # | Workstream | Slug | Result | Verified Claims | Page Path |
| - | ---------- | ---- | ------ | --------------- | --------- |
| 1 | W1 | `social-welfare/receive-relief-goods-or-cash-aid-during-disasters` | Partly filled | 3 (`w1-0001`, `w1-0002`, `w5-0007`) | `content/services/social-welfare/receive-relief-goods-or-cash-aid-during-disasters.md` |
| 2 | W1 | `social-welfare/join-livelihood-or-skills-training-programs` | Partly filled | 5 (`w1-0003`–`w1-0007`) | `content/services/social-welfare/join-livelihood-or-skills-training-programs.md` |
| 3 | W2 | `agriculture-fisheries/ask-for-free-seeds-seedlings-fertilizers-or-fingerlings` | Partly filled | 2 (`w2-0001`, `w2-0002`) | `content/services/agriculture-fisheries/ask-for-free-seeds-seedlings-fertilizers-or-fingerlings.md` |
| 4 | W2 | `agriculture-fisheries/get-veterinary-services-for-livestock` | Partly filled | 2 (`w2-0003`, `w2-0004`) | `content/services/agriculture-fisheries/get-veterinary-services-for-livestock.md` |
| 5 | W2 | `agriculture-fisheries/attend-farming-or-fishing-training` | Partly filled | 3 (`w2-0001`, `w2-0005`, `w2-0006`) | `content/services/agriculture-fisheries/attend-farming-or-fishing-training.md` |
| 6 | W2 | `agriculture-fisheries/borrow-farm-tools-or-equipment-from-the-lgu` | Not found | 1 (`w2-0007`, negative/no charter) | — (documented gap) |
| 7 | W3 | `infrastructure-public-works/report-damaged-roads-bridges-or-drainage` | Not found | 0 | — (documented gap) |
| 8 | W3 | `infrastructure-public-works/use-public-facilities-like-gyms-barangay-halls-or-multipurpose-centers` | Not found | 0 | — (documented gap) |
| 9 | W3 | `infrastructure-public-works/request-access-to-barangay-water-supply-systems` | Partly filled | 5 (`w3-0002`–`w3-0006`; `w3-0001` rejected) | `content/services/infrastructure-public-works/request-access-to-barangay-water-supply-systems.md` |
| 10 | W3 | `infrastructure-public-works/rent-stalls-in-public-markets-or-use-lgu-managed-cemeteries` | Not found | 0 | — (documented gap) |
| 11 | W4 | `environment/join-clean-up-drives-and-tree-planting-activities` | Not found | 1 (`w4-0001`, general mention only) | — (documented gap) |
| 12 | W4 | `environment/report-illegal-logging-quarrying-or-fishing` | Not found | 0 | — (documented gap) |
| 13 | W5 | `disaster-preparedness/join-disaster-drills-and-evacuation-planning` | Partly filled | 4 (plus 1 stale, 1 rejected excluded) | `content/services/disaster-preparedness/join-disaster-drills-and-evacuation-planning.md` |
| 14 | W5 | `disaster-preparedness/learn-about-emergency-response-procedures-and-evacuation-routes` | Partly filled | 1 (plus 2 stale, 1 rejected excluded) | `content/services/disaster-preparedness/learn-about-emergency-response-procedures-and-evacuation-routes.md` |
| 15 | W5 | `disaster-preparedness/access-disaster-preparedness-information-and-early-warning-systems` | Partly filled | 7 (plus 2 stale, 1 rejected excluded) | `content/services/disaster-preparedness/access-disaster-preparedness-information-and-early-warning-systems.md` |
| 16 | W6 | `housing-land-use/apply-for-socialized-housing-or-relocation-projects` | Not found | 1 (`w6-0001`, Pag-IBIG 4PH portal) | — (documented gap) |
| 17 | W6 | `housing-land-use/ask-about-available-relocation-sites-in-case-of-demolition` | Not found | 0 | — (documented gap) |

---

## 2. Priority B Fill Rates (`content/site/`)

| Dataset | Baseline Missing / Scope | Filled / Updated | Notes |
| ------- | ------------------------ | ---------------- | ----- |
| `publicSchools` addresses (`city.json`) | 35 of 53 with `address: null` | **30 of 35 filled** | Joined strictly by DepEd School ID from `depedangelescity.com/?page_id=254` (`research20261217:S27`). 5 remain `null` (`345279`, `500766`, `501022`, `502468`, `502867`). |
| `offices` (`city.json`) | 5 baseline offices | **3 added** (`office-6`–`office-8`) | Added `office-6` (ACDRRMO), `office-7` (City Veterinary Office), `office-8` (City Agriculture Office). Total: 8 offices. |
| `barangay-officials.json` (33 records) | 2023–2026 term check | **0 overwritten** (retained) | RA 12326 (2026-09-24) and COMELEC Minute Res. 26-0842 (2026-09-25) reset the Nov 2026 BSKE to Nov 13, 2028. ABC President Hon. Danilo M. Nacu confirmed Oct 14, 2026 (`w7-0002`). |
| `privateSchools` (`city.json`) | 8 records (`2025–2026`) | **0 added** | Kept strictly at `2025–2026` verified cohort; older DepEd SDO lists not mixed. |
| `healthUnits` (`city.json`) | 6 TB DOTS units | **0 added** | No verified non-TB Puso Center address masterlist captured. |
| `coordinates` / GIS centroids | Open-licensed GeoJSON check | **0 added** | Overpass API disallowed by `robots.txt`; existing coordinates retained. |

---

## 3. Conflicts

- **0 `conflicting` claims** in `claims.jsonl` / `verification.json`.
- **Pre-existing conflict preserved:** DepEd School IDs `502867` (Enrica Sandico Elementary School, `address: null`) and `107028` (Enrica Sandico Elementary School, already populated) retain their existing conflict notes in `content/site/city.json` without alteration.
- **Process/scope caveats documented in guides (not source conflicts):**
  - ACWD Citizen's Charter (`S22`) lists `2 hours and 15 minutes` processing time for new water connection application, while ACWD `customerservices.php` notes physical installation/activation takes `3 to 4 days` after inspection/payment (`w3-0005`).
  - October 7, 2026 `₱10,000` calamity assistance (`S13`) was a reported disbursement to 18 victims rather than a standing flat entitlement (`w1-0001`).
  - October 5, 2026 PESO + OSCA activity (`S15`) was an Elderly Week wellness event rather than a skills-training course (`w1-0006`).

---

## 4. Change Detection (Priority D)

- **43 pre-existing published guides checked** (`records/w10-change-detection.json`); **0 newer Citizen's Charter PDFs** were published on `angelescity.gov.ph` since the `2026-08-11` / `2026-10-15` baseline.
- **1 guide with newer evidence (`health-services/apply-for-worker-health-certificate-cards`):**
  - Captured Health ID Application Form (`https://www.cityofangeles.ph/healthcard/documents/health-id-application-form`, `w10-0001`) specifies **Cream** cards (Food Establishments & Non-CCA Entertainment) and **Green** cards (Non-food), differing from White/Pink card labels in the August 2026 charter baseline, and lists Hepatitis A IgM for food handlers, TESDA NCII + Basic STI/HIV certification for massage therapists (City Ord. 106 s. 2000), and Drug Screening Test + Hiring/Offer Letter for Non-CCA entertainment. Recorded here for maintainer review; pre-existing guide left untouched per Phase 5 scope.
- **42 guides:** no newer primary evidence detected.

---

## 5. Source Inventories (Priority C)

| Category | Count | File Path |
| -------- | ----- | --------- |
| Transparency Documents | 4 | `content/reference/angeles-city/research-2026-12-17/records/priority-c/transparency-documents.json` |
| Departments / Offices | 3 | `content/reference/angeles-city/research-2026-12-17/records/priority-c/departments.json` |
| Guides & Regulations | 2 | `content/reference/angeles-city/research-2026-12-17/records/priority-c/guides-and-regulations.json` |
| News | 1 | `content/reference/angeles-city/research-2026-12-17/records/priority-c/news.json` |
| Public Consultations | 1 | `content/reference/angeles-city/research-2026-12-17/records/priority-c/public-consultations.json` |
| Reports & Statistics | 1 | `content/reference/angeles-city/research-2026-12-17/records/priority-c/reports-and-statistics.json` |

---

## 6. Remaining Gaps & FOI Requests (`foi.gov.ph`)

Full gap records and search logs are stored in `content/reference/angeles-city/research-2026-12-17/gaps.json` (8 open gap groups, 245 total searches logged across W1–W8):

1. **W1 — CSWDO & PESO (`receive-relief-goods-or-cash-aid-during-disasters`, `join-livelihood-or-skills-training-programs`, partial; 25 searches):**
   - *Ask:* City Social Welfare and Development Office (CSWDO) & Public Employment Service Office (PESO).
   - *FOI request:* Official Citizen's Charter procedures, eligibility, documentary requirements, and direct office contacts/hours for disaster relief goods, calamity financial assistance, and PESO livelihood/skills training enrollment.
2. **W2 — CAO & CVO (`borrow-farm-tools-or-equipment-from-the-lgu` not found; plus direct charters for 3 partial guides; 25 searches):**
   - *Ask:* Angeles City Agriculture Office (CAO) & City Veterinary Office (CVO).
   - *FOI request:* Official Citizen's Charter procedures, fees, eligibility, and direct office contacts for seed/fertilizer requests, livestock veterinary services, farming training schedules, and whether an LGU farm-tool borrowing program exists.
3. **W3 — CEO, GSO, Market Admin & Public Cemetery (`report-damaged-roads-bridges-or-drainage`, `use-public-facilities-like-gyms-barangay-halls-or-multipurpose-centers`, `rent-stalls-in-public-markets-or-use-lgu-managed-cemeteries` not found; 25 searches):**
   - *Ask:* City Engineering Office (CEO), General Services Office (GSO), Market Administration, and City Public Cemetery.
   - *FOI request:* Official Citizen's Charter procedures, fee ordinances, reservation/application forms, and direct hotlines/emails for road/drainage defect reporting, gym/hall use, market stall rentals, and Sapalibutad public cemetery/crematorium services.
4. **W4 — CENRO & Regional Regulators (`join-clean-up-drives-and-tree-planting-activities`, `report-illegal-logging-quarrying-or-fishing` not found; 20 searches):**
   - *Ask:* Angeles City CENRO, DENR Region III, MGB Region III, and BFAR Region III.
   - *FOI request:* Official Angeles City CENRO contact details, volunteer schedules for Abacan River clean-ups and Sapangbato watershed tree planting, and verified reporting hotlines/procedures for environmental violations.
5. **W5 — ACDRRMO (3 partial disaster-preparedness guides; 75 searches):**
   - *Ask:* Angeles City Disaster Risk Reduction and Management Office (ACDRRMO).
   - *FOI request:* Official 2025–2026 list of designated evacuation centers, capacities, evacuation route maps, and approved MHEWS-SOP / Contingency Plans referenced in the Oct 15, 2026 ACDRRMC meeting.
6. **W6 — ACHSUD/LUPAHMO & Local Housing Board (`apply-for-socialized-housing-or-relocation-projects`, `ask-about-available-relocation-sites-in-case-of-demolition` not found; 25 searches):**
   - *Ask:* Angeles City Human Settlements and Urban Development Office (ACHSUD/LUPAHMO) & Local Housing Board.
   - *FOI request:* Creating ordinance for the Local Housing Board, current ACHSUD/LUPAHMO Citizen's Charter, beneficiary intake status for Barangay Mining 4PH, and official relocation site inventory.
7. **W7 — HRMO & Sangguniang Panlungsod Secretariat (partial; 25 searches):**
   - *Ask:* Human Resource Management Office (HRMO) & Sangguniang Panlungsod Secretariat.
   - *FOI request:* Current 2026 directory of Angeles City department heads, official office phone numbers/emails, Mon–Thu transaction hours, and current Sangguniang Panlungsod ex-officio SK Federation President status.
8. **W8 — DepEd SDO, Liga, CHO, ACPO, BFP, CPDO (partial; 25 searches):**
   - *Ask:* DepEd SDO Angeles City, Liga ng mga Barangay, CHO, ACPO, BFP Angeles, and CPDO.
   - *FOI request:* Official addresses for DepEd School IDs `345279`, `500766`, `501022`, `502468`, `502867` (and resolution of `107028`/`502867`), all 33 barangay halls, Puso Centers, police/fire stations, and open-licensed GIS layers.

---

## 7. Check Results (`npm run check:ci`)

```text
> betterlocalgov@0.2.0 check:ci
> npm run check && npm run build && npm run qa:content -- --build

✓ prettier --check . — All matched files use Prettier code style!
✓ eslint . --max-warnings=0 — 0 errors, 0 warnings
✓ tsc -b — 0 errors
✓ vitest run — 19 test files passed, 76 tests passed
✓ qa:content (pre-build) — PASS
✓ vite build — built in 5.51s
✓ node scripts/qa-content.mjs --build
PASS: 52 pages, LF/CRLF metadata, 119 local links, 146 preserved records, 52 schools, 33 barangays, 4 attractions, and 47 PDF downloads.
8 pre-existing service drafts remain documented as source gaps.
PASS: 114 curated directory/heritage records, namespaced sources, planning snapshot integrity, and publication inventory.
```

---

## 8. Limitations

- **DNS / unreachable portals:** `web.archive.org` (Wayback CDX API) and `fdpp.dilg.gov.ph` failed DNS resolution during automated capture.
- **HTTP 403 / WAF blocks (10 URLs):** `ro3.dole.gov.ph`, `region3.mgb.gov.ph`, `r3.denr.gov.ph`, `dhsud.gov.ph`, `nha.gov.ph`, `officialgazette.gov.ph`, `coa.gov.ph`, `blgf.gov.ph`, `rsso03.psa.gov.ph`, and `tesda.gov.ph` returned HTTP 403.
- **TLS / SSL chain errors:** `www.phivolcs.dost.gov.ph`, `floodcaster.pagasa.dost.gov.ph`, `region3.bfar.da.gov.ph`, and `www.dilg.gov.ph` failed TLS verification in the fetcher.
- **CAPTCHA / async / robots blocks:** `pagibigfund.gov.ph` presented a reCAPTCHA gate (stopped per Section 7); `overpass-api.de` and `vertexaisearch` were skipped per `robots.txt`; `data.humdata.org` returned HTTP 202.
- **OCR tooling:** No `tesseract` binary was installed in the environment, so image-only PDFs/scans without a text layer could not be OCR-extracted.
- **Excluded claims:** 5 `rejected` claims (`w5-0005`, `w5-0009`, `w5-0018`, `w3-0001`, `w7-0001`) were excluded from all resident-facing pages and structured records; 5 `stale` claims (2014–2015 `acdrrmo.wordpress.com`) are used only with explicit historical caveats in W5.
