import { tourGallerySlot } from "@/lib/images";
import type { TourDetail } from "@/types/tour";

const uzGallery = "uzbekistan-essential";
const pamirGallery = "pamir-highway";
const crossingGallery = "silk-road-crossing";

export const tourDetails: TourDetail[] = [
  {
    id: "1",
    slug: "uzbekistan-essential",
    title: "Uzbekistan Essential",
    subtitle: "Samarkand · Bukhara · Khiva",
    summary:
      "The classic introduction — high-speed rail between cities, guided mornings at monuments, and afternoons free to wander the mahallas.",
    imageAlt: "Registan Square at sunrise, Samarkand",
    heroVariant: "tilework",
    countries: ["Uzbekistan"],
    duration: { days: 12, nights: 11 },
    season: "March – November",
    groupSize: { min: 2, max: 8 },
    price: { amount: 2450, currency: "USD", display: "From $2,450" },
    quickSummary: {
      travelStyle: "Cultural · City-based · Rail between hubs",
      difficulty: "gentle",
      bestFor: "First-time Silk Road travelers, couples, small groups",
      accommodation: "Boutique hotels & restored merchant houses",
      transport: "High-speed rail, private airport transfers",
    },
    itinerary: [
      {
        day: 1,
        title: "Arrive in Tashkent",
        location: "Tashkent",
        description:
          "Private airport pickup. Evening walk through Amir Timur Square and welcome dinner with your guide.",
        highlights: ["Airport transfer", "Welcome dinner", "Guide introduction"],
      },
      {
        day: 2,
        title: "Tashkent to Samarkand",
        location: "Samarkand",
        description:
          "Afrosiyob high-speed train to Samarkand. Afternoon at Shah-i-Zinda necropolis as light shifts across turquoise tilework.",
        highlights: ["Afrosiyob train", "Shah-i-Zinda", "Hotel check-in"],
      },
      {
        day: 3,
        title: "Registan at dawn",
        location: "Samarkand",
        description:
          "Early entry to Registan Square before gates open. Guided tour of three madrasas. Afternoon free in the old city.",
        highlights: ["Dawn at Registan", "Ulugbek Madrasa", "Free afternoon"],
      },
      {
        day: 4,
        title: "Samarkand depth",
        location: "Samarkand",
        description:
          "Bibi-Khanym Mosque, Siab Bazaar, and Ulugbek Observatory. Optional hammam in the evening.",
        highlights: ["Bibi-Khanym", "Siab Bazaar", "Observatory"],
      },
      {
        day: 5,
        title: "Samarkand to Bukhara",
        location: "Bukhara",
        description:
          "Morning train to Bukhara. Evening walk to Lyabi-Hauz plaza — tea houses, mulberry trees, and the hum of the old town.",
        highlights: ["Rail transfer", "Lyabi-Hauz", "Evening stroll"],
      },
      {
        day: 6,
        title: "Bukhara old city",
        location: "Bukhara",
        description:
          "Po-i-Kalyan complex, trading domes, and the Ark Fortress. Lunch in a family-run chaikhana.",
        highlights: ["Po-i-Kalyan", "Trading domes", "Ark Fortress"],
      },
      {
        day: 7,
        title: "Bukhara at your pace",
        location: "Bukhara",
        description:
          "Unscheduled day. Wander the Jewish Quarter, visit a suzani workshop, or rest in the courtyard of your hotel.",
        highlights: ["Free exploration", "Craft workshop option"],
      },
      {
        day: 8,
        title: "Bukhara to Khiva",
        location: "Khiva",
        description:
          "Overland through the Kyzylkum Desert to Itchan Kala — the walled inner city that feels frozen in the 10th century.",
        highlights: ["Desert drive", "Itchan Kala", "Sunset on walls"],
      },
      {
        day: 9,
        title: "Khiva monuments",
        location: "Khiva",
        description:
          "Kalta Minor minaret, Juma Mosque's carved columns, and the Islam Khodja minaret. Quietest of the three cities.",
        highlights: ["Kalta Minor", "Juma Mosque", "City walls walk"],
      },
      {
        day: 10,
        title: "Khiva to Tashkent",
        location: "Tashkent",
        description:
          "Morning flight to Tashkent. Afternoon at Chorsu Bazaar — the city's living market under a green dome.",
        highlights: ["Domestic flight", "Chorsu Bazaar"],
      },
      {
        day: 11,
        title: "Tashkent free day",
        location: "Tashkent",
        description:
          "Metro art tour, Applied Arts Museum, or rest before departure. Final group dinner.",
        highlights: ["Metro stations", "Museum option", "Farewell dinner"],
      },
      {
        day: 12,
        title: "Departure",
        location: "Tashkent",
        description:
          "Private transfer to airport. Your guide stays available on WhatsApp until you board.",
        highlights: ["Airport transfer", "24/7 support"],
      },
    ],
    routeStops: [
      { id: "tashkent", name: "Tashkent", country: "Uzbekistan", dayRange: "Day 1", x: 72, y: 58 },
      { id: "samarkand", name: "Samarkand", country: "Uzbekistan", dayRange: "Days 2–4", x: 58, y: 62 },
      { id: "bukhara", name: "Bukhara", country: "Uzbekistan", dayRange: "Days 5–7", x: 48, y: 58 },
      { id: "khiva", name: "Khiva", country: "Uzbekistan", dayRange: "Days 8–9", x: 32, y: 52 },
    ],
    included: [
      "11 nights accommodation with breakfast",
      "All private airport and station transfers",
      "Afrosiyob high-speed rail tickets",
      "Domestic flight Khiva–Tashkent",
      "Licensed local guides in each city",
      "All entrance fees listed in itinerary",
      "Welcome and farewell dinners",
      "24/7 WhatsApp support during the trip",
    ],
    notIncluded: [
      "International flights to Tashkent",
      "Uzbekistan e-visa (if required)",
      "Lunches and dinners except where listed",
      "Travel insurance (required)",
      "Personal expenses and tips",
    ],
    gallery: [
      { id: "g1", alt: "Registan Square tilework at dawn", slotKey: tourGallerySlot(uzGallery, "g1") },
      { id: "g2", alt: "Shah-i-Zinda necropolis corridor", slotKey: tourGallerySlot(uzGallery, "g2") },
      { id: "g3", alt: "Po-i-Kalyan minaret, Bukhara", slotKey: tourGallerySlot(uzGallery, "g3") },
      { id: "g4", alt: "Itchan Kala walls at sunset, Khiva", slotKey: tourGallerySlot(uzGallery, "g4") },
      { id: "g5", alt: "Siab Bazaar spices, Samarkand", slotKey: tourGallerySlot(uzGallery, "g5") },
      { id: "g6", alt: "Merchant house courtyard, Bukhara", slotKey: tourGallerySlot(uzGallery, "g6") },
    ],
    reviews: [
      {
        id: "r1",
        author: "Sarah W.",
        location: "London, UK",
        rating: 5,
        date: "2025-10-14",
        text: "The dawn Registan entry alone justified the trip. Our guide in Bukhara knew every alley — we never touched a generic restaurant.",
      },
      {
        id: "r2",
        author: "Marcus & Lin",
        location: "Melbourne, Australia",
        rating: 5,
        date: "2025-09-03",
        text: "Perfect pacing. Enough structure to see everything, enough free time to get lost. Khiva was the surprise highlight.",
      },
      {
        id: "r3",
        author: "Elena K.",
        location: "Berlin, Germany",
        rating: 4,
        date: "2025-06-22",
        text: "Clear pricing, fast responses before booking, and the rail between cities was seamless. Would book again for Tajikistan.",
      },
    ],
    faq: [
      {
        question: "Do I need a visa for Uzbekistan?",
        answer:
          "Many nationalities qualify for 30-day visa-free entry. Others use a simple e-visa ($20, 2–3 days). We send a checklist after you enquire.",
      },
      {
        question: "How much walking is involved?",
        answer:
          "Samarkand and Bukhara are walkable but involve 2–4 hours on foot daily. Khiva is compact. Pacing is gentle with rest time built in.",
      },
      {
        question: "Can I extend with the Fergana Valley?",
        answer:
          "Yes — add 3 days for Margilan silk workshops and Kokand. Ask when requesting your journey.",
      },
    ],
    similarSlugs: ["pamir-highway", "silk-road-crossing"],
  },
  {
    id: "2",
    slug: "pamir-highway",
    title: "The Pamir Highway",
    subtitle: "Dushanbe to Osh via the Roof of the World",
    summary:
      "Overland through Tajikistan's Gorno-Badakhshan — homestays, border crossings, and some of the highest paved roads on earth.",
    imageAlt: "Pamir Highway winding through mountain pass",
    heroVariant: "mountain-pass",
    countries: ["Tajikistan", "Kyrgyzstan"],
    duration: { days: 14, nights: 13 },
    season: "June – September",
    groupSize: { min: 2, max: 6 },
    price: { amount: 3200, currency: "USD", display: "From $3,200" },
    quickSummary: {
      travelStyle: "Overland · Adventure · Homestays",
      difficulty: "adventurous",
      bestFor: "Experienced travelers, photographers, altitude-ready adventurers",
      accommodation: "Guesthouses, Pamiri homestays, basic hotels",
      transport: "Private 4x4 with experienced Pamir driver",
    },
    itinerary: [
      {
        day: 1,
        title: "Arrive in Dushanbe",
        location: "Dushanbe",
        description:
          "Airport pickup. Briefing on altitude, route, and border formalities. Evening at Rudaki Park.",
        highlights: ["Route briefing", "Altitude prep", "Welcome dinner"],
      },
      {
        day: 2,
        title: "Dushanbe to Kalai-Khumb",
        location: "Kalai-Khumb",
        description:
          "Drive along the Panj River — Afghanistan visible across the water. First night in a riverside guesthouse.",
        highlights: ["Panj River valley", "Border views"],
      },
      {
        day: 3,
        title: "Kalai-Khumb to Khorog",
        location: "Khorog",
        description:
          "Capital of Gorno-Badakhshan. Botanic garden, Afghan market, and supplies for the high road ahead.",
        highlights: ["Khorog bazaar", "Botanic garden"],
      },
      {
        day: 4,
        title: "Khorog to Ishkashim",
        location: "Ishkashim",
        description:
          "Wakhan Corridor gateway. Optional Afghan market on the border (Thursdays). Hot springs stop.",
        highlights: ["Wakhan views", "Hot springs"],
      },
      {
        day: 5,
        title: "Ishkashim to Langar",
        location: "Langar",
        description:
          "Petroglyphs above the Wakhan. First Pamiri homestay — apricot tea, pilaf, and stories from your hosts.",
        highlights: ["Petroglyphs", "Pamiri homestay"],
      },
      {
        day: 6,
        title: "Langar to Murghab",
        location: "Murghab",
        description:
          "Cross the Koitezek Pass (4,271 m). Lunar landscapes and the highest town in Tajikistan.",
        highlights: ["Koitezek Pass", "High-altitude drive"],
      },
      {
        day: 7,
        title: "Murghab to Karakul Lake",
        location: "Karakul",
        description:
          "Drive along Karakul Lake at 3,914 m. Yurt camp or homestay. Stars unlike anywhere else.",
        highlights: ["Karakul Lake", "Yurt stay"],
      },
      {
        day: 8,
        title: "Karakul to Sary-Tash",
        location: "Sary-Tash",
        description:
          "Cross into Kyrgyzstan at Kyzyl-Art Pass (4,282 m). Border formalities handled by your team.",
        highlights: ["Border crossing", "Kyzyl-Art Pass"],
      },
      {
        day: 9,
        title: "Sary-Tash to Osh",
        location: "Osh",
        description:
          "Descent through Kyrgyz highlands. Arrive in Osh — Sulayman Mountain and Jayma Bazaar.",
        highlights: ["Sulayman Mountain", "Jayma Bazaar"],
      },
      {
        day: 10,
        title: "Osh exploration",
        location: "Osh",
        description:
          "Free day in Kyrgyzstan's oldest city. Market, mountain viewpoint, or rest after the high road.",
        highlights: ["Free day", "Market visit"],
      },
      {
        day: 11,
        title: "Osh to Song-Kul",
        location: "Song-Kul",
        description:
          "Drive to alpine lake at 3,016 m. Yurt camp, horse riding optional, nomadic summer pastures.",
        highlights: ["Song-Kul Lake", "Yurt camp"],
      },
      {
        day: 12,
        title: "Song-Kul to Bishkek",
        location: "Bishkek",
        description:
          "Descend to the capital. Soviet architecture, oak parks, and a proper hotel bed.",
        highlights: ["Scenic descent", "Bishkek evening"],
      },
      {
        day: 13,
        title: "Bishkek free day",
        location: "Bishkek",
        description:
          "Ala-Archa gorge excursion or city rest. Farewell dinner.",
        highlights: ["Ala-Archa option", "Farewell dinner"],
      },
      {
        day: 14,
        title: "Departure",
        location: "Bishkek",
        description:
          "Airport transfer. Flights home via Istanbul, Dubai, or Moscow.",
        highlights: ["Airport transfer"],
      },
    ],
    routeStops: [
      { id: "dushanbe", name: "Dushanbe", country: "Tajikistan", dayRange: "Day 1", x: 68, y: 48 },
      { id: "khorog", name: "Khorog", country: "Tajikistan", dayRange: "Day 3", x: 72, y: 58 },
      { id: "murghab", name: "Murghab", country: "Tajikistan", dayRange: "Day 6", x: 62, y: 52 },
      { id: "karakul", name: "Karakul", country: "Tajikistan", dayRange: "Day 7", x: 55, y: 48 },
      { id: "osh", name: "Osh", country: "Kyrgyzstan", dayRange: "Days 9–10", x: 48, y: 44 },
      { id: "bishkek", name: "Bishkek", country: "Kyrgyzstan", dayRange: "Days 12–14", x: 38, y: 36 },
    ],
    included: [
      "13 nights accommodation (homestays, guesthouses, hotels)",
      "Private 4x4 vehicle with Pamir-experienced driver",
      "All fuel, tolls, and border assistance",
      "Licensed guide throughout Tajikistan",
      "Gorno-Badakhshan permit (GBAO)",
      "All meals during homestay nights",
      "Border crossing support",
      "24/7 emergency support",
    ],
    notIncluded: [
      "International flights",
      "Tajikistan e-visa and Kyrgyzstan entry",
      "Travel insurance with altitude coverage (required)",
      "Meals except homestay nights",
      "Horse riding and optional excursions",
      "Personal gear for cold nights",
    ],
    gallery: [
      { id: "g1", alt: "Pamir Highway hairpin above Murghab", slotKey: tourGallerySlot(pamirGallery, "g1") },
      { id: "g2", alt: "Karakul Lake reflection", slotKey: tourGallerySlot(pamirGallery, "g2") },
      { id: "g3", alt: "Pamiri homestay interior", slotKey: tourGallerySlot(pamirGallery, "g3") },
      { id: "g4", alt: "Wakhan Corridor panorama", slotKey: tourGallerySlot(pamirGallery, "g4") },
      { id: "g5", alt: "Song-Kul yurt camp", slotKey: tourGallerySlot(pamirGallery, "g5") },
      { id: "g6", alt: "Jayma Bazaar, Osh", slotKey: tourGallerySlot(pamirGallery, "g6") },
    ],
    reviews: [
      {
        id: "r1",
        author: "James T.",
        location: "Toronto, Canada",
        rating: 5,
        date: "2025-08-19",
        text: "The homestay in Murghab changed me. Altitude is real — but the driver knew every pass and never rushed us.",
      },
      {
        id: "r2",
        author: "Priya S.",
        location: "Singapore",
        rating: 5,
        date: "2025-07-11",
        text: "Not comfortable. Absolutely worth it. Border crossing was handled completely — zero stress.",
      },
      {
        id: "r3",
        author: "Henrik L.",
        location: "Oslo, Norway",
        rating: 5,
        date: "2025-09-28",
        text: "Best overland trip I have done. Small group of four felt like traveling with friends who knew the road.",
      },
    ],
    faq: [
      {
        question: "What altitude will we reach?",
        answer:
          "The highest pass is Kyzyl-Art at 4,282 m. We ascend gradually over four days. We recommend consulting your doctor if you have heart or lung conditions.",
      },
      {
        question: "How rough are the roads?",
        answer:
          "The Pamir Highway is paved but rough in sections. Expect 6–8 hours driving on several days. The 4x4 and driver are the most important part of this trip.",
      },
      {
        question: "What is homestay accommodation like?",
        answer:
          "Basic but clean. Shared bathrooms, floor mattresses with blankets, and home-cooked meals. Hot showers are not guaranteed above Murghab.",
      },
    ],
    similarSlugs: ["uzbekistan-essential", "silk-road-crossing"],
  },
  {
    id: "3",
    slug: "silk-road-crossing",
    title: "The Full Crossing",
    subtitle: "Kyrgyzstan · China · Uzbekistan",
    summary:
      "For travelers who want the whole arc — yurt camps on Song-Kul, Kashgar's Sunday market, then west through the Fergana Valley into tilework and tea.",
    imageAlt: "Caravan route across mountain pass",
    heroVariant: "caravan",
    countries: ["Kyrgyzstan", "China", "Uzbekistan"],
    duration: { days: 21, nights: 20 },
    season: "May – October",
    groupSize: { min: 2, max: 8 },
    price: { amount: 4800, currency: "USD", display: "From $4,800" },
    quickSummary: {
      travelStyle: "Multi-country · Overland + rail · Cultural depth",
      difficulty: "moderate",
      bestFor: "Committed travelers wanting the full corridor experience",
      accommodation: "Yurt camps, boutique hotels, traditional guesthouses",
      transport: "Private 4x4, Torugart Pass crossing, high-speed rail",
    },
    itinerary: [
      {
        day: 1,
        title: "Arrive in Bishkek",
        location: "Bishkek",
        description: "Airport pickup, route briefing, and group dinner.",
        highlights: ["Briefing", "Welcome dinner"],
      },
      {
        day: 2,
        title: "Bishkek to Song-Kul",
        location: "Song-Kul",
        description: "Alpine lake yurt camp. First night on the steppe.",
        highlights: ["Yurt camp", "Horse riding option"],
      },
      {
        day: 3,
        title: "Song-Kul to Naryn",
        location: "Naryn",
        description: "Descend through Naryn gorge toward the Chinese border.",
        highlights: ["Scenic gorge", "Border prep"],
      },
      {
        day: 4,
        title: "Naryn to Kashgar",
        location: "Kashgar",
        description:
          "Cross Torugart Pass (3,752 m) into China. Clear customs with our border team.",
        highlights: ["Torugart Pass", "Border crossing"],
      },
      {
        day: 5,
        title: "Kashgar Sunday market",
        location: "Kashgar",
        description:
          "Livestock market at dawn, Id Kah Mosque, and Old City alleyways.",
        highlights: ["Sunday bazaar", "Id Kah Mosque"],
      },
      {
        day: 6,
        title: "Kashgar free day",
        location: "Kashgar",
        description: "Explore at your pace or visit Karakul Lake day trip.",
        highlights: ["Free day", "Karakul option"],
      },
      {
        day: 7,
        title: "Kashgar to Tashkent",
        location: "Tashkent",
        description: "Flight over the Pamirs into Uzbekistan.",
        highlights: ["Cross-border flight", "Tashkent evening"],
      },
      {
        day: 8,
        title: "Tashkent to Fergana Valley",
        location: "Margilan",
        description: "Atlas silk workshop and traditional dye pits.",
        highlights: ["Silk weaving", "Craft demonstration"],
      },
      {
        day: 9,
        title: "Fergana to Samarkand",
        location: "Samarkand",
        description: "Train to Samarkand. Evening at Registan.",
        highlights: ["Afrosiyob train", "Registan at dusk"],
      },
      {
        day: 10,
        title: "Samarkand",
        location: "Samarkand",
        description: "Shah-i-Zinda, Bibi-Khanym, and Siab Bazaar.",
        highlights: ["Shah-i-Zinda", "Bazaar"],
      },
      {
        day: 11,
        title: "Samarkand free day",
        location: "Samarkand",
        description: "Unscheduled. Observatory, hammam, or rest.",
        highlights: ["Free exploration"],
      },
      {
        day: 12,
        title: "Samarkand to Bukhara",
        location: "Bukhara",
        description: "Train to Bukhara. Lyabi-Hauz at sunset.",
        highlights: ["Rail transfer", "Lyabi-Hauz"],
      },
      {
        day: 13,
        title: "Bukhara",
        location: "Bukhara",
        description: "Po-i-Kalyan, trading domes, and Ark Fortress.",
        highlights: ["Old city tour"],
      },
      {
        day: 14,
        title: "Bukhara free day",
        location: "Bukhara",
        description: "Suzani workshop or wander the mahallas.",
        highlights: ["Craft option", "Free time"],
      },
      {
        day: 15,
        title: "Bukhara to Khiva",
        location: "Khiva",
        description: "Desert drive to the walled city of Itchan Kala.",
        highlights: ["Kyzylkum crossing", "Itchan Kala"],
      },
      {
        day: 16,
        title: "Khiva",
        location: "Khiva",
        description: "Kalta Minor, Juma Mosque, city walls.",
        highlights: ["Monument tour"],
      },
      {
        day: 17,
        title: "Khiva to Tashkent",
        location: "Tashkent",
        description: "Flight west. Chorsu Bazaar evening.",
        highlights: ["Domestic flight", "Bazaar"],
      },
      {
        day: 18,
        title: "Tashkent",
        location: "Tashkent",
        description: "Metro art tour and Applied Arts Museum.",
        highlights: ["City culture day"],
      },
      {
        day: 19,
        title: "Tashkent free day",
        location: "Tashkent",
        description: "Rest or explore before the journey ends.",
        highlights: ["Free day"],
      },
      {
        day: 20,
        title: "Farewell day",
        location: "Tashkent",
        description: "Final group dinner and trip reflections.",
        highlights: ["Farewell dinner"],
      },
      {
        day: 21,
        title: "Departure",
        location: "Tashkent",
        description: "Private airport transfer.",
        highlights: ["Airport transfer"],
      },
    ],
    routeStops: [
      { id: "bishkek", name: "Bishkek", country: "Kyrgyzstan", dayRange: "Day 1", x: 28, y: 34 },
      { id: "songkul", name: "Song-Kul", country: "Kyrgyzstan", dayRange: "Day 2", x: 32, y: 38 },
      { id: "kashgar", name: "Kashgar", country: "China", dayRange: "Days 4–6", x: 48, y: 42 },
      { id: "margilan", name: "Margilan", country: "Uzbekistan", dayRange: "Day 8", x: 58, y: 50 },
      { id: "samarkand", name: "Samarkand", country: "Uzbekistan", dayRange: "Days 9–11", x: 54, y: 56 },
      { id: "bukhara", name: "Bukhara", country: "Uzbekistan", dayRange: "Days 12–14", x: 46, y: 54 },
      { id: "khiva", name: "Khiva", country: "Uzbekistan", dayRange: "Days 15–16", x: 34, y: 50 },
    ],
    included: [
      "20 nights accommodation across three countries",
      "Torugart Pass border assistance and permits",
      "Private 4x4 in Kyrgyzstan",
      "Domestic and cross-border flights as listed",
      "Afrosiyob rail tickets in Uzbekistan",
      "Licensed guides in each country",
      "All entrance fees in itinerary",
      "24/7 multilingual support",
    ],
    notIncluded: [
      "International flights",
      "China visa (required — we provide invitation letter)",
      "Uzbekistan and Kyrgyzstan entry fees",
      "Travel insurance (required)",
      "Most lunches and dinners",
      "Tips for guides and drivers",
    ],
    gallery: [
      { id: "g1", alt: "Song-Kul yurt camp at dawn", slotKey: tourGallerySlot(crossingGallery, "g1") },
      { id: "g2", alt: "Torugart Pass snow line", slotKey: tourGallerySlot(crossingGallery, "g2") },
      { id: "g3", alt: "Kashgar Sunday livestock market", slotKey: tourGallerySlot(crossingGallery, "g3") },
      { id: "g4", alt: "Atlas silk drying in Margilan", slotKey: tourGallerySlot(crossingGallery, "g4") },
      { id: "g5", alt: "Registan Square, Samarkand", slotKey: tourGallerySlot(crossingGallery, "g5") },
      { id: "g6", alt: "Khiva city walls at dusk", slotKey: tourGallerySlot(crossingGallery, "g6") },
    ],
    reviews: [
      {
        id: "r1",
        author: "David & Anne",
        location: "Chicago, USA",
        rating: 5,
        date: "2025-05-30",
        text: "Three countries in three weeks sounds exhausting — it wasn't. Pacing was perfect. Torugart crossing was seamless.",
      },
      {
        id: "r2",
        author: "Yuki M.",
        location: "Tokyo, Japan",
        rating: 5,
        date: "2025-09-15",
        text: "The full arc from yurt to tilework. Kashgar market day is something I will never forget.",
      },
      {
        id: "r3",
        author: "Claire B.",
        location: "Dublin, Ireland",
        rating: 4,
        date: "2025-07-08",
        text: "Ambitious but doable. China visa took time — start early. Worth every day of planning.",
      },
    ],
    faq: [
      {
        question: "How difficult is the China visa?",
        answer:
          "We provide an invitation letter. Processing takes 2–4 weeks depending on your country. Start the visa process before booking flights.",
      },
      {
        question: "Is the Torugart Pass reliable?",
        answer:
          "Weather can close the pass briefly in shoulder season. We build a buffer day and monitor conditions daily with our border team.",
      },
      {
        question: "Can I join for just one country section?",
        answer:
          "This is designed as a full crossing. Shorter versions are available — ask about Kyrgyzstan–China or Uzbekistan-only segments.",
      },
    ],
    similarSlugs: ["uzbekistan-essential", "pamir-highway"],
  },
];