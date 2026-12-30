# Analysis: 360° tour stop views

Status: Draft; awaiting human approval.

## Objective

Offer 360° views only for tour stops with a visually verified matching photo,
using the existing panorama experience.

## Requirements

- Inspect each candidate photo before using it. If its match is uncertain, do
  not enable a view for that stop and report the uncertainty.
- Preserve the existing entrance view. Select the better matching library
  image from `G3_PXM_BIB1` and `PXM_BIB2` if a match is verified.
- Consider `G2_PXM_gang_restaurant` and `PXM_koffiehoek` for the cafeteria;
  enable one only if it actually shows the cafeteria.
- Do not enable views for `find-your-study-spot` (C200),
  `lecture-hall-a001` (D080), or `student-services` (D220): no matching
  photos are known. Do not assign `G1_PXM_werkruimte_onthaal` to C200 or D220.
- Link to UCLL's hosted photos; do not copy them into the project. Add verified
  mappings to `PANORAMA_URLS`, keyed by stop ID, and reuse the existing
  panorama button and viewer on tour stops and in the map bottom sheet.
- Stops without mapped photos must not display a panorama button.
- Update the existing Cypress entrance-only panorama test to check button
  visibility for all enabled stops and absence for `lecture-hall-a001`, while
  retaining the open/close check and stubbing photo requests.
- Update the README if its panorama description becomes inaccurate.
- Run `npx tsc --noEmit`, `npm run cypress:run`, and `npm run build-storybook`;
  report failures or blockers. Ask before stopping any server already using
  port 8081.
- Report which stops received views, which did not and why, and changed files.

## Scope and constraints

- In scope: verified stop-to-photo mappings, the related Cypress test, and
  directly affected documentation.
- Out of scope: rebuilding the panorama viewer, adding unverified photos, or
  adding Android support. Preserve iOS and browser-preview behavior.
- Follow the repository's `.github/copilot-instructions.md`.

## Dependencies and risks

- Photo selection depends on visual inspection and identifying the actual
  locations; filenames alone are insufficient. No candidate match has been
  verified in this analysis.
- The images depend on UCLL's hosted URLs and network availability. The
  existing README says to obtain UCLL's permission before publishing.
- Cypress requires a web server at `http://localhost:8081`; an existing server
  on that port must not be stopped without permission.

## Assumptions

None.
