# What we need from Marcopolo Cafe

Everything here replaces a placeholder or unlocks a section. Nothing goes live until the owner supplies or approves it.

## 1. Facts to confirm

See `01-verification.md`, section 4. The main items are opening hours, karaoke nights and start time, the WhatsApp number, the veg and non-veg kitchen, and the Instagram account.

## 2. Menu

Send a photo or PDF of the current printed menu, or a spreadsheet with:

- [ ] Category (for example Starters, Mains, Burgers, Beverages, Desserts)
- [ ] Dish name, exactly as printed
- [ ] Price in ₹
- [ ] Veg or non-veg for every item
- [ ] Optional one-line description
- [ ] Taxes and service charge note, if any
- [ ] Whether prices may change without notice

The menu goes into `src/data/menu.ts`. The Menu section switches from "on its way" to the full menu automatically.

## 3. Photos

Use real photos of Marcopolo only: no stock and no AI-generated images. Phone photos are fine if they are sharp and taken in good light. Send the original files, not WhatsApp-compressed copies. Each slot needs at least the size below (long edge 2000px).

| Slot | What to shoot | Ratio | Minimum size |
|---|---|---|---|
| hero | The room on a karaoke night, shot from the back | 4:5 | 1600 × 2000 |
| singer | One guest at the mic, close up | 4:5 | 1600 × 2000 |
| crowd | Tables watching a singer | 3:2 | 2000 × 1333 |
| interior | The dining room in daylight | 3:2 | 2000 × 1333 |
| food | A table of dishes, shot from above | 1:1 | 2000 × 2000 |
| exterior | The entrance on 4th B Cross Rd | 4:5 | 1600 × 2000 |
| dining | A group sharing dinner | 3:2 | 2000 × 1333 |
| detail | A coffee or drink, close up | 1:1 | 2000 × 2000 |
| walls | The doodled walls and ceiling | 3:2 | 2000 × 1333 |

- [ ] Written permission from anyone recognisable in the photos, or use shots where faces aren't identifiable
- [ ] Confirmation that the cafe owns the photos or has the photographer's permission

## 4. Brand

- [ ] Logo as SVG, or PNG at least 1000px wide on a transparent background (the Instagram avatar shows a red disc with black hand-lettered "MARCO POLO")
- [ ] Any brand colours or fonts already in use on menus or signage

The current favicon and share image are interim marks made for this build (`scripts/make-images.mjs`) and should be replaced with the real logo.

## 5. Accounts and legal

- [ ] Domain name, registered in the owner's name and email
- [ ] Hosting account (owner's), or approval to use one
- [ ] Legal entity name and a contact address or email for the privacy policy and terms
- [ ] Review of the draft privacy policy and terms, ideally by a lawyer
- [ ] Owner claims or verifies the Google Business Profile and adds the website link
- [ ] Approval of all website copy
