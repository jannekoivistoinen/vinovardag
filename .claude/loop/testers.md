# Testers

Who the simulated testers are for vinovardag.com. `/damngood-loop:user-test` reads this file and keeps the saved panel at the bottom up to date. Edit the segments by hand; the panel is rebuilt when you delete it.

## What is being tested

- Product: website vinovardag.com in English (/en, default) and Swedish (/sv): home, services (three private experiences), about (sommelier Hanna Karkea), contact (address and inquiry form). Booking is by email or the contact form; there are no prices and no booking engine.
- Preview: `npm run build && npm run start` on http://localhost:3000/en (cloud sessions: stub the private Font Awesome kit @awesome.me/kit-b2cb81c624 in node_modules, never commit it), or the Vercel preview of the pull request.
- Production: https://www.vinovardag.com/en (the apex redirects to www)

## Customer segments

The guests who book an experience, not Hanna. Biggest first. Shares are guesses (no analytics in this repo; GA4 runs on the site).

1. International winter travellers in Kiruna (guess, confirm): couples and small groups from the UK, Europe and Asia on a northern lights trip, English, phone, planning a few weeks ahead or on the spot. Want what the experience is, how long, where, and how to ask for a date. Source: services copy (2–8 guests, 145 km north of the Arctic Circle), "Guest from London" quote.
2. Tour operators and accommodation hosts booking for their guests (guess, confirm): Kiruna and Lapland DMCs and lodges such as the ones in the recommendations (Nordic Connect Travel, Niehku Mountain Villa), English or Swedish, desktop. Want group size, duration, what is included and who to contact.
3. Swedish-speaking locals and domestic visitors: private celebrations, a crayfish party or a gift experience, Swedish, phone. Source: Swedish site, kräftskiva and surströmming copy.
4. Companies planning a team event or client dinner (guess, confirm): one organiser, English or Swedish, desktop. Want group size limits, customisation, how to get an offer. Source: FAQ ("private guests, travellers and companies").
5. Guests who don't drink alcohol or have dietary needs: travel with friends or family, English, phone. Want to know if they can join and eat. Source: FAQ items on alcohol-free and allergies.

## Core tasks

1. Find which experiences exist, how long each takes and for how many guests.
2. Find where the experiences take place.
3. Find whether alcohol-free and dietary needs are covered.
4. Find out who the host is and her credentials.
5. Send an inquiry (contact form or email) with a date and group size.

## Saved panel

1. Emily - international winter traveller, English (UK), phone 390x844, February northern lights trip to Kiruna with her partner. Needs: what the wine tasting is, how long, where, how to ask for a date.
2. Lars - booker at a Kiruna tour operator, English (Swedish native), desktop 1440x900, building a winter package. Needs: group sizes, duration, what is included, who to contact.
3. Karin - Swedish local planning a 50th birthday dinner, Swedish, phone 390x844, late summer (kräftskiva season). Needs: Swedish-language info, whether a crayfish party can be arranged, how to book.
4. Daniel - organises a team event for a Stockholm company visiting Kiruna, English (Swedish native), desktop 1440x900, spring. Needs: max group size, customisation, how to request an offer.
5. Priya - traveller who doesn't drink alcohol and is vegetarian, English, phone 390x844, winter trip with friends. Needs: alcohol-free option, vegetarian food, how to mention it when booking.
