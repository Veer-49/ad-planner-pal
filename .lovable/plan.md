# Unified Tool Page Theme

## Goal
Make all 11 tool pages follow one clean SmartAds page style with a light-blue header band, a relevant visual, and simple alternating white/light-blue content sections instead of large rounded page containers.

## What will change
- Add one reusable tool-page header used by every planner and estimator.
- Give each tool a distinct advertising-related visual matched to its channel: CTV, radio, influencer, analytics, benchmarking, IPL, budget, newspaper, DOOH, programmatic, and television.
- Standardize every route to the same full-width light-blue header and white working area.
- Remove large rounded borders and card-like framing from entire sections while preserving smaller cards only where they clarify repeated items, results, or controls.
- Keep every calculator, form, filter, estimate, table, and interaction unchanged.
- Complete the same styling for the three currently unavailable tools so their pages still look intentional and consistent.

## Technical details
- Extend the shared tool metadata with visual references and render them through the shared page shell/header.
- Refactor the working planner page wrappers so their existing internal headers are replaced by the shared header and their outer sections use flat full-width bands.
- Use semantic SmartAds color tokens and existing responsive spacing.
- Verify all 11 pages at desktop and mobile widths, then confirm the project compiles without errors.
