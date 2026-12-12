# Business verification sheet

Retrieved 13 Dec 2026. "Live on site" shows how each fact is used on the website. All values live in `src/data/site.ts`.

## 1. Confirmed by the client brief (and matched independently)

| Fact | Value | Independent match | Live on site |
|---|---|---|---|
| Name | Marcopolo Cafe Koramangala | Google Maps listing title | Yes |
| Address | 43, 4th B Cross Rd, beside Tipsy Bull, KHB Colony, 5th Block, Koramangala Industrial Layout, Bengaluru 560095 | Google Maps, yappe.in, PlateLicker, Tickets99 | Yes |
| Phone | +91 99722 33808 | Google Maps ("099722 33808"), yappe.in | Yes |
| Maps place ID | ChIJOxavssMVrjsRXrhREKFlC0I | Resolves to the listing above; coordinates 12.9340274, 77.6155583; plus code WJM8+J6 | Yes (links, directions, JSON-LD geo) |

## 2. Independently verified

| Fact | Source | Live on site |
|---|---|---|
| Google rating 4.6 from 2,094 reviews | Google Maps listing itself | Yes, labelled "on Google", dated Dec 2026, linked to the listing. Not in structured data (Google does not accept third-party ratings in self-published markup). |
| "Karaoke" is a Google review topic with 228 mentions | Google Maps review topic chips | Yes, dated and sourced |
| Karaoke is offered | Instagram bio "Café and Restaurant with Karaoke", 228 Google review mentions, Tickets99 and Eventz event listings (2023) | Yes |
| Stand-up comedy has been hosted | Google review topic "stand up comedy" (34), Instagram highlight "Comedy Nights", BookMyShow link in Instagram bio | Yes, past tense ("has hosted") |
| Google category | "Continental restaurant" | Not used (EazyDiner says North Indian, so cuisine is left out) |
| Listing has no website | Google Maps shows "Add website" | Context for the pitch |

## 3. Reported by third-party sources (not presented as fact)

| Claim | Source(s) | Conflict / note | Handling |
|---|---|---|---|
| Hours 10:30 AM to 11 PM daily | Brief, Best of Bengaluru | | Not used |
| Mon to Thu 10:30 to 11 PM; Fri to Sun to 11:50 PM | yappe.in ("last checked March 2024") | | Not used |
| Mon to Fri 10 AM to 11 PM; Sat and Sun 10 AM to 12 AM | Instagram bio | | Not used |
| 11:30 AM to 9:30 PM daily | EazyDiner ("Marco Polo", #48) | | Not used |
| **11 AM to 11 PM, closed Tuesday** | **Google Maps hours panel** | Most recently maintained | **Shown, labelled "as listed on Google Maps, checked 13 Dec 2026. Please call ahead."** |
| Karaoke daily from 8 PM | PlateLicker | Yappe review (2023): "mostly after 8:30 with prior bookings"; Tickets99 event 6:30 to 8:30 PM (2023) | Shown as "listings say around 8 PM, to be confirmed" |
| ~₹2,000 for two | EazyDiner | PlateLicker prices ₹120 to ₹220 per dish and a review calling prices "reasonable" suggest lower | Not used |
| No alcohol served | EazyDiner FAQ, Tickets99 ("Booze is not served at the venue", 2023) | | Not used; possible positioning point once confirmed |
| Veg and non-veg | EazyDiner FAQ | | Used in Experience copy ("serves both veg and non-veg"). **Owner to confirm.** |
| No live music | EazyDiner FAQ | VenueBookingz says live music; Google topic "live music" (7) | Not used |
| No parking | EazyDiner FAQ, one Google review | Google "About" lists a wheelchair-accessible car park | Not used |
| Alternative address #48, 4th B Cross Rd | EazyDiner | Every other source says 43 | Not used |
| Instagram @marcopoloblr is the cafe's account | Bio matches name, karaoke, Koramangala; red-disc logo; posts show karaoke and comedy | Nothing on the account ties it to the Maps listing or phone | **Not linked** until the owner confirms (`social.instagram.verified`) |
| Dishes: Mushroom Manchurian (₹180), Burnt Garlic Chicken Fried Rice (₹220), Chocolate Brownie (₹150), Veg Burger (₹120) | PlateLicker summary | Fried rice and veg burger also appear in a Google review (about a year old) | **Not on the site.** Menu stays in its pending state. |
| Other dishes mentioned in reviews (BBQ chicken burger, chilli garlic noodles, cheese nachos, lamb burger, sizzlers, mocktails) | Google reviews | Review mentions only | Not used |
| Tickets ₹300 redeemable on food for karaoke nights | Tickets99, Eventz (2023) | Likely outdated | Not used |

## 4. Awaiting owner confirmation

1. Opening hours, including Tuesday closure and weekend closing time.
2. Karaoke: which nights, start time, any cover charge or booking requirement, house rules.
3. Whether +91 99722 33808 is on WhatsApp and who answers it. The `wa.me` link format is correct but **not tested end to end** (no message was sent).
4. Official menu with prices and veg/non-veg marks.
5. Veg and non-veg kitchen (currently in the Experience copy).
6. Instagram @marcopoloblr ownership, and any Facebook page.
7. Logo files (the Instagram avatar shows a red disc with black hand-lettered "MARCO POLO").
8. Legal entity name for the privacy policy and terms.
9. Approval of all website copy.
10. Whether the 8 PM karaoke detail and the "comedy nights" mention are still current.

## Existing digital presence

- **No official website.** The Google listing has none.
- **Unofficial demo site** `my-website-rho-pink.vercel.app`: "Marcopolo Cafe - Premium Coffee & Dining", "Where Every Cup Tells a Story", "Est. 2024", address "80 Feet Road" (wrong), phone +91 9876543210 and email hello@marcopolocafe.com (both placeholders), unattributed testimonials, no karaoke. Nothing was taken from it. `npm run check` fails the build output if its fake phone, email, "80 Feet Road" or "Est. 20xx" ever appear.
- Directories: EazyDiner (as "Marco Polo", with inconsistent data), yappe.in, PlateLicker, Justdial, VenueBookingz; past event pages on Tickets99, Eventz and BookMyShow.
