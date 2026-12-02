# Payroll & HR – Design Match Progress

Kaj: `design_pic/` er Payroll & HR chobi gulor sathe page ar modal 100% milano, reusable component diye, API-friendly kore (API code likhe comment kore rakha).
Commit kora hoy nai. Type-check (`npx tsc -p tsconfig.app.json --noEmit`) pass kore.

## Ki ki kora hoyeche

### Page / View (shob design er sathe mile)
- **Employees** – table, filter, header tabs.
- **Payroll Runs** – period card, 4 stat card, statutory info bar, line-item table, CSV export.
- **Timesheets**, **Leave**, **Payslips**, **Statutory SO01**, **HR Documents**, **Audit Trail** – shob notun kore lekha, striped table style e.

### Modal
| Modal | Design | Obostha |
|---|---|---|
| Add / Edit Employee | Employees-1..5 | Done, live e mile dekha |
| Employee Profile (7 tab) | Employees-6..12 | Done, live e mile dekha |
| Payslip Detail | Employees-13, Payroll-7, Payroll-10 | Done, live e mile dekha |
| Upload Document | Payroll-6 | Done, live e mile dekha |
| Record Leave | Payroll-8 | Lekha hoyeche, live e mile dekha baki |
| Enter Hours | Payroll-9 | **Baki** |
| Payroll Run Review | Payroll-11 | **Baki** |

### Notun shared file (`src/Components/Dashboard/Payroll/shared/`)
- `PayrollModal.tsx` – shob Payroll modal er shell (badge, title, subtitle, footer, `customHeader`).
- `PayrollStatCard.tsx`, `PayrollPillTabs.tsx`, `PayrollFieldLabel.tsx` (ekhon `className` prop ache).
- `PayrollTableCard.tsx` – `striped` variant ar `footer` row.
- `payrollOptions.ts` – shob employee picker er shared list.
- `payrollStyles.ts` – field, select, date, button token; notun `PAYROLL_FIELD_TONE_LG`, `PAYROLL_DATE_PLACEHOLDER_CLASS`, `PAYROLL_CHECKBOX_BOX_CLASS`.

### Onnano change
- `ReuseableTable.tsx` – `header` ReactNode, `footerClassName`, `footerRowClassName`.
- `schemas/payrollSchemas.ts` – employee form schema notun kore; upload e file badhyotamulok; leave e start/end date badhyotamulok, end date start er age hote parbe na.
- `types/payroll.type.ts`, `payrollDummyData.ts` – design er figure onujayi data.

### Design er nijer modhe mil nai (je bhabe handle kora hoyeche)
- Leave design e timesheet table dekhay – leave data diye same style e banano.
- Statutory ar HR Documents design e Audit Trail tab nai – tab ta rekhe deya hoyeche.
- HR Documents design e shob row te PPV2-EMP-001 – asol employee ID use kora hoyeche.
- Payslip er employer contribution total ta 4 ta line er jogfol theke hisab hoy (33,125), list er figure theke na.
- Statutory ar Audit Trail er API endpoint ekhono nai – code e TODO deya ache.

---

## Shesh session er note

Thik ache, ekhane thamlam. Eto porjonto kaj kora ache, type-check pass korche; commit kori nai.

**Design er sathe live mile dekha hoyeche:**
- **Employee Profile modal:** 7 ta tab-i design er sathe 1–2px er moddhe mile. Payslips tab er extra scrollbar ta thik korechi. Documents tab theke Upload Document khulle oi employee age thekei select hoye thake.
- **Payslip Detail modal:** design er 3 ta chobi (Employees-13, Payroll-7, Payroll-10) ekoi, tai ekta modal-i. Sob section 1–2px er moddhe mile.
- **Upload Document modal:** reusable `FormUpload` diye drop zone banano, file attach kora badhyotamulok (PDF/PNG/DOCX, 25MB porjonto).

**Lekha hoyeche, kintu browser e mile dekha hoy nai:**
- **Record Leave modal:** design theke measure kore likhechi. Start/End date dile Total Days nijei hisab hoy (10 theke 12 Oct = 3 din). Save Draft ar Submit Leave alada status pathay.

**Shared jinis jog korechi:**
- Shob employee picker ekhon ekta shared list theke ase: `shared/payrollOptions.ts`.
- Choto modal gulor 40px field ar checkbox er style shared token e rekhechi.
- `PayrollFieldLabel` e `className` prop jog korechi.
- Schema update:
  - Upload e file lagbei.
  - Leave e start/end date lagbei, ar end date start er age hote parbe na.

**API:** prottek modal e mutation ar `tryCatchWrapper` er code likhe comment kore rakhchi. Ekhon dummy data, ar save korle console e payload log hoy ar toast dekhay.

**Ekta jinis dekhe nite hobe:** browser bondho korar shomoy console e 8 ta error chilo, ja ami dekhi nai. Shomvoboto edit cholar shomoy hot-reload er karone, tobe nishchit na.

**Pore korar baki:**
1. Record Leave modal browser e design er sathe milano.
2. Enter Hours modal (Payroll-9).
3. Payroll Run Review modal (Payroll-11).
4. Shesh e ekbar shob page ar modal dekhe neya.

Dev server bondho kore diyechi ar `.playwright-mcp/` folder muche diyechi.
