# HouseFada visual refresh

## What will change
- Refine the public website’s existing dark, HouseFada-red visual style across the home page and shared service pages, with clearer hierarchy, more polished section layouts, and mobile-first spacing while retaining existing content and brand imagery.
- Give invoice and receipt PDFs a more refined, consistent structure, improving the branded header, client and transaction details, item table, total, payment block, service checklist, and footer.
- Replace all existing payment account details in invoices and share messages with Premium Trust Bank (0040255673) and Zenith Bank (1312212084), both under HouseFada Resources Ltd.

## Technical approach
- Extend the existing semantic theme tokens and shared page styles rather than introducing a separate visual system.
- Keep payment details in the existing shared account data, then render the same values in PDFs and outgoing email/WhatsApp drafts.
- Add a small regression test for the exact bank details and verify the site at mobile and desktop widths, then check PDF generation and preview diagnostics.
