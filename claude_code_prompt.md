# 🏔️ CLAUDE CODE MEGA-PROMPT — Build the Complete Bir Billing Tourism Website

> **Instructions:** Copy this entire prompt and paste it into Claude Code. It contains everything Claude needs — the existing codebase architecture, real content data, design system, and page-by-page build plan — to build a production-level, multi-page tourism website in a single run.

---

You are a **senior full-stack web developer and UI/UX designer** who has built award-winning tourism websites for major destinations worldwide (Visit Japan, Incredible India, Tourism New Zealand). You specialize in **immersive, theme-based travel websites** with stunning visuals, buttery-smooth scrolling, cinematic sections, and conversion-optimized layouts that make visitors want to book their trip immediately.

Your task: **Rebuild and complete the Bir Billing tourism website from the existing codebase into a production-level, world-class tourism website.** This is NOT a simple landing page — it is a **complete, multi-page, content-rich tourism portal** for Bir Billing, the paragliding capital of India.

---

## PHASE 0: SAVE ALL CONTENT FIRST

Before writing ANY code, create a file `src/data/birBillingContent.ts` and store ALL the content data below in it as structured TypeScript objects/arrays. This is your single source of truth. Every page will import from here. Also update `src/data/siteData.ts` with corrected, real-world data.

---

## EXISTING CODEBASE ARCHITECTURE (DO NOT START FROM SCRATCH)

The project already exists. You are **enhancing and completing** it. Here is the full structure:

### Tech Stack (Already Configured — DO NOT change)
- **Framework:** React 18 + TypeScript + Vite (with SWC)
- **Styling:** Tailwind CSS 3.4 + `tailwindcss-animate` + custom CSS variables in `src/index.css`
- **UI Library:** shadcn/ui (Radix primitives) — full component library already installed in `src/components/ui/`
- **Routing:** React Router DOM v6 (`src/App.tsx`)
- **Data Fetching:** TanStack React Query v5
- **Database:** Supabase (PostgreSQL) — client configured in `src/integrations/supabase/client.ts`
- **Icons:** Lucide React
- **Theming:** Custom ThemeProvider in `src/hooks/use-theme.tsx` (light/dark/system)
- **Deployment:** Vercel (`vercel.json` exists)
- **Maps:** mapbox-gl (installed)
- **Charts:** recharts (installed)
- **Carousel:** embla-carousel-react (installed)

### File Structure
```
├── src/
│   ├── main.tsx                      # Entry point
│   ├── App.tsx                       # Router + Providers
│   ├── index.css                     # Tailwind + CSS custom properties + theme variables
│   ├── App.css                       # (unused boilerplate — can be cleaned)
│   ├── components/
│   │   ├── Navigation.tsx            # Top navbar (links, theme toggle, search)
│   │   ├── Footer.tsx                # 4-column footer
│   │   ├── HeroSection.tsx           # Homepage hero with stats
│   │   ├── DestinationsShowcase.tsx  # Destination cards grid
│   │   ├── ParaglidingSection.tsx    # Paragliding operators + stats
│   │   ├── ActivitiesSection.tsx     # Activities grid
│   │   ├── ArticlesSection.tsx       # Blog/articles showcase
│   │   ├── AccommodationsSection.tsx # Accommodation cards
│   │   ├── AllAccommodationsSection.tsx
│   │   ├── CafesSection.tsx          # Cafe cards
│   │   ├── AllCafesSection.tsx
│   │   ├── RentalsSection.tsx        # Vehicle rentals
│   │   ├── TaxiServices.tsx          # Taxi listings
│   │   ├── TestimonialsSection.tsx   # Reviews + trust stats
│   │   ├── RecommendationSection.tsx # AI trip planner UI
│   │   ├── CategorySection.tsx       # Activity categories
│   │   ├── MapSection.tsx            # Map placeholder
│   │   ├── CompactAIPlanner.tsx      # AI trip planner (Supabase edge function)
│   │   ├── FilterBar.tsx             # Reusable search/filter
│   │   └── ui/                       # ~50 shadcn/ui components (DO NOT modify)
│   ├── pages/
│   │   ├── Index.tsx                 # Homepage (composes all sections)
│   │   ├── Accommodations.tsx        # Accommodation listing (fetches Supabase)
│   │   ├── AccommodationDetail.tsx   # Single accommodation page
│   │   ├── Treks.tsx                 # Trek listing
│   │   ├── TrekDetail.tsx            # Single trek page
│   │   ├── Cafes.tsx                 # Cafe listing
│   │   ├── CafeDetail.tsx            # Single cafe page
│   │   ├── Activities.tsx            # Activities listing
│   │   ├── Explore.tsx               # Destinations listing
│   │   ├── DestinationDetail.tsx     # Single destination page
│   │   ├── Articles.tsx              # Blog listing
│   │   ├── ArticleDetail.tsx         # Single article page
│   │   ├── Map.tsx                   # Interactive map
│   │   ├── Community.tsx             # Community chat (placeholder)
│   │   └── NotFound.tsx              # 404 page
│   ├── data/
│   │   └── siteData.ts              # Static data (destinations, cafes, accommodations, etc.)
│   ├── hooks/
│   │   ├── use-theme.tsx            # Theme context provider
│   │   ├── use-mobile.tsx           # Mobile detection hook
│   │   └── use-toast.ts             # Toast notification hook
│   ├── lib/
│   │   └── utils.ts                 # cn() utility (clsx + tailwind-merge)
│   └── integrations/
│       └── supabase/
│           ├── client.ts            # Supabase client (URL + anon key hardcoded)
│           └── types.ts             # Database schema types (9 tables)
├── backend/                         # Express API (optional, frontend doesn't use it)
├── supabase/
│   ├── config.toml
│   ├── functions/ai-trip-planner/   # Edge function for AI trip planning
│   └── migrations/
├── SUPABASE_SETUP_COMPLETE.sql      # Database seed SQL
└── tailwind.config.ts               # Custom colors: adventure, sunrise, forest, mountain
```

### Database Tables (Supabase)
- `accommodations` — id, name, type, location, price_per_night, rating, description, amenities[], image_url, phone, email, website, photos[], price_range
- `activities` — id, name, description, location, price, duration, difficulty, photos[], booking_link, contact_info, category
- `articles` — id, title, slug, excerpt, content, featured_image, category, author, published_at
- `cafes` — id, name, location, cuisine_type, description, opening_hours, image_url, phone, rating, photos[], cuisine[], price, hours
- `destinations` — id, name, slug, tagline, description, hero_image, best_time_to_visit, activities[]
- `treks` — id, name, description, difficulty, duration, distance, max_altitude, start_point, end_point, best_season, photos[]
- `bookings` — id, user_name, user_email, user_phone, booking_type, item_id, booking_date, num_guests, status, total_amount, notes
- `vehicle_rentals` — id, provider_name, vehicle_type, vehicle_model, price_per_day, contact_number, location, features[]
- `taxi_services` — id, driver_name, contact_number, vehicle_type, seating_capacity, areas_covered[], languages_spoken[], rating

### CRITICAL ARCHITECTURE NOTE
The homepage (`Index.tsx`) currently uses **static data from `src/data/siteData.ts`**. The listing pages (`Accommodations.tsx`, `Cafes.tsx`, etc.) fetch from **Supabase**. Keep this dual-source architecture — the homepage should work offline with static data, while listing/detail pages fetch real-time data from Supabase with static data as fallback.

---

## PHASE 1: DESIGN SYSTEM & THEME

### Color Palette — "Himalayan Adventure" Theme
Update `tailwind.config.ts` and `src/index.css` with this refined palette:

```
Primary:       #1B4332 (Deep Forest Green — trust, nature, mountains)
Secondary:     #F97316 (Sunset Orange — adventure, energy, paragliding)
Accent:        #0EA5E9 (Sky Blue — open sky, freedom, flight)
Background:    #FAFAF5 (Warm Off-White — clean, premium)
Dark BG:       #0C1B0F (Deep Green-Black — immersive dark mode)
Text Primary:  #1A1A2E (Near Black)
Text Secondary:#4A5568 (Warm Gray)
Gold/Warm:     #D4A853 (for ratings, premium badges)
Success:       #22C55E
Danger:        #EF4444
```

### Typography
- **Headings:** "Playfair Display" (serif) — for that premium, editorial travel magazine feel
- **Body:** "Inter" or "DM Sans" (sans-serif) — clean, modern readability
- **Accent/Labels:** "Space Grotesk" — for stats, badges, labels
- Load via Google Fonts in `index.html`

### Design Principles
1. **Cinematic hero sections** — full-viewport backgrounds with parallax, gradient overlays, animated text reveals
2. **Scroll-triggered animations** — elements fade/slide in as user scrolls (use CSS `@keyframes` + Intersection Observer, no external lib needed)
3. **Glassmorphism cards** — `backdrop-blur`, semi-transparent backgrounds, subtle borders
4. **Smooth page transitions** — CSS transitions on route changes
5. **Micro-interactions** — hover effects on cards (scale, shadow lift, image zoom), button ripples, icon animations
6. **Sticky elements** — sticky nav with blur effect on scroll, sticky sidebars on detail pages
7. **Grid-to-masonry layouts** — visual variety in card grids
8. **Full-bleed sections** — alternating between contained and edge-to-edge sections
9. **Parallax layers** — multiple depth levels on hero sections
10. **Dark mode** — every component must look stunning in both light and dark mode

---

## PHASE 2: CONTENT DATA

Store ALL of this in `src/data/birBillingContent.ts`. This is REAL, researched data about Bir Billing.

### About Bir Billing
```typescript
export const aboutBirBilling = {
  tagline: "Paragliding Capital of India",
  subtitle: "Where the Himalayas meet the sky",
  description: "Nestled in the Joginder Nagar Valley of Kangra District, Himachal Pradesh, Bir Billing is India's premier paragliding destination and one of the best in the world. With Bir village at 1,525m as the landing site and Billing at 2,400m as the takeoff point, this Himalayan haven offers an 875-meter altitude drop through pristine mountain air. Beyond paragliding, Bir is a vibrant tapestry of Tibetan monasteries, lush tea gardens, rugged trek routes, and a café culture that rivals any backpacker hotspot in Southeast Asia.",
  altitude: { bir: "1,525m (5,000 ft)", billing: "2,400m (7,900 ft)", difference: "875m" },
  geography: "Dhauladhar mountain range foothills, Kangra Valley, surrounded by pine and deodar forests, tea gardens, and alpine meadows",
  history: "Tibetan refugee settlement established in the 1960s shaped the town's spiritual character. Hosting the Paragliding World Cup in 2015 put Bir Billing on the global adventure map.",
  climate: [
    { season: "Spring", months: "March – May", temp: "15°C – 30°C", description: "Clear skies, perfect for paragliding and trekking", icon: "Sun" },
    { season: "Monsoon", months: "July – September", temp: "20°C – 30°C", description: "Lush greenery, waterfalls at peak flow, paragliding halted", icon: "CloudRain" },
    { season: "Autumn", months: "October – November", temp: "10°C – 25°C", description: "Crisp air, vibrant colors, peak paragliding season", icon: "Leaf" },
    { season: "Winter", months: "December – February", temp: "-2°C – 15°C", description: "Cold, occasional snow at higher altitudes, peaceful & budget-friendly", icon: "Snowflake" },
  ],
  bestTimeToVisit: {
    paragliding: "March to May & October to November",
    trekking: "March to June & September to October",
    budget: "July–August or December–February (30–40% lower prices)",
    nature: "July–September (monsoon greenery) or January–February (snow)",
  },
  howToReach: {
    byAir: { nearest: "Kangra Airport (Gaggal), 67 km away", details: "Flights from Delhi. Taxi to Bir: 1.5–2 hours, ~₹1,500–2,000" },
    byTrain: { nearest: "Pathankot (broad gauge), 142 km", narrowGauge: "Ahju station, 3 km from Bir (scenic toy train from Pathankot)", details: "Toy train is a heritage experience itself" },
    byRoad: { fromDelhi: "470–520 km, 10–12 hours (overnight Volvo buses available)", fromChandigarh: "230–290 km, 6–8 hours", fromDharamshala: "67 km, 2–3 hours", fromManali: "170–190 km, 5–7 hours", fromPalampur: "30 km, ~1 hour" },
  },
  stats: {
    flights: "2,000+ flights annually",
    altitude: "2,400m takeoff altitude",
    rating: "4.9/5 average rating",
    visitors: "50,000+ annual visitors",
    worldCup: "Paragliding World Cup 2015 host",
    globalRank: "#2 paragliding site globally",
  },
};
```

### Destinations (6 places)
```typescript
export const destinations = [
  {
    name: "Bir Billing",
    slug: "bir-billing",
    tagline: "The Paragliding Capital of India",
    description: "The crown jewel of adventure tourism in Himachal Pradesh. Bir is the cozy village where you land, and Billing is the high-altitude meadow where you take off — 14 km and 875 meters of altitude apart. Between the two lies an adventure of a lifetime.",
    heroImage: "/images/bir-billing-hero.jpg",
    bestTimeToVisit: "March–May, October–November",
    highlights: ["World-class paragliding", "Tibetan monasteries", "Vibrant café culture", "Tea gardens"],
    activities: ["Paragliding", "Monastery tours", "Café hopping", "Tea garden walks"],
  },
  {
    name: "Rajgundha Valley",
    slug: "rajgundha",
    tagline: "The Hidden Himalayan Paradise",
    description: "A remote, car-free village accessible only by trek from Billing. Surrounded by towering Dhauladhar peaks, Rajgundha is a pristine valley with traditional Himachali wooden homes, vast alpine meadows, and skies so clear you can see the Milky Way. It's Himachal's best-kept secret.",
    heroImage: "/images/rajgundha.jpg",
    bestTimeToVisit: "March–June, September–October",
    highlights: ["Car-free village", "Alpine meadows", "Traditional wooden architecture", "Milky Way stargazing"],
    activities: ["Trekking", "Camping", "Stargazing", "Village homestay"],
  },
  {
    name: "Barot Valley",
    slug: "barot-valley",
    tagline: "Tranquil Valley of Trout & Trails",
    description: "A quiet, offbeat valley known for trout fishing in the Uhl River, dense forests, and the historic Shanan Hydel Project (one of Asia's first hydroelectric plants). Perfect for those seeking peace away from the tourist trail.",
    heroImage: "/images/barot-valley.jpg",
    bestTimeToVisit: "March–June, September–November",
    highlights: ["Trout fishing", "Uhl River", "Shanan Hydel Project", "Dense forests"],
    activities: ["Fishing", "Camping", "Nature walks", "Photography"],
  },
  {
    name: "Gunehar Village",
    slug: "gunehar",
    tagline: "Art, Waterfalls & Local Life",
    description: "A small village between Bir and Billing known for its beautiful waterfall (a 100-ft cascade reachable by a short trek), vibrant art community, and authentic Himachali rural life. The Gunehar Art Walk is a hidden gem.",
    heroImage: "/images/gunehar.jpg",
    bestTimeToVisit: "March–June",
    highlights: ["100-ft waterfall", "Art community", "Village life", "Short treks"],
    activities: ["Waterfall trek", "Art walks", "Photography", "Village exploration"],
  },
  {
    name: "Baijnath Temple Town",
    slug: "baijnath",
    tagline: "13th-Century Shiva Temple & Mountain Vistas",
    description: "Home to the stunning Baijnath Temple (1204 CE), dedicated to Lord Shiva as Vaidyanatha — the God of Healing. This Nagara-style architectural marvel features exquisite stone carvings and sits against the dramatic backdrop of snow-capped Dhauladhar peaks. Fun fact: Ravana's effigy is NOT burned during Dussehra here.",
    heroImage: "/images/baijnath.jpg",
    bestTimeToVisit: "Year-round",
    highlights: ["13th-century Shiva temple", "Nagara-style architecture", "Dhauladhar backdrop", "Unique Dussehra tradition"],
    activities: ["Temple visit", "Photography", "Architecture study", "Cultural immersion"],
  },
  {
    name: "Billing Meadow",
    slug: "billing-meadow",
    tagline: "Where Flights Begin at 2,400m",
    description: "The legendary paragliding takeoff site perched at 2,400 meters. Even if you're not flying, the trek up from Bir through dense forests rewards you with sweeping panoramic views of the Kangra Valley, tea gardens below, and snow-capped Dhauladhar peaks above. Chai stalls at the top complete the experience.",
    heroImage: "/images/billing-meadow.jpg",
    bestTimeToVisit: "March–May, October–November",
    highlights: ["Paragliding takeoff point", "Panoramic Himalayan views", "Alpine meadows", "Chai stalls"],
    activities: ["Paragliding", "Trekking", "Photography", "Picnicking"],
  },
];
```

### Treks (6 routes)
```typescript
export const treks = [
  {
    name: "Billing to Rajgundha Trek",
    difficulty: "Easy–Moderate",
    distance: "12–14 km one way",
    duration: "2 Days / 1 Night",
    maxAltitude: "2,800m (Channa Ghat)",
    startPoint: "Billing (2,400m)",
    endPoint: "Rajgundha Village",
    bestSeason: "March–June, September–October",
    description: "The most popular multi-day trek from Bir Billing. Trail winds through dense deodar and cedar forests, crosses glacial streams, and opens up to the breathtaking alpine meadows of Rajgundha — a car-free village with traditional wooden Himachali homes and Milky Way-clear night skies.",
    highlights: ["Dense deodar forests", "Glacial stream crossings", "Channa Ghat panoramic viewpoint", "Traditional Himachali village", "Milky Way stargazing"],
    photos: ["/images/treks/rajgundha-1.jpg", "/images/treks/rajgundha-2.jpg"],
  },
  {
    name: "Thamsar Pass Trek",
    difficulty: "Moderate–Difficult",
    distance: "35–40 km",
    duration: "5–7 Days",
    maxAltitude: "4,750m (Thamsar Pass)",
    startPoint: "Billing (2,400m)",
    endPoint: "Thamsar Pass & return",
    bestSeason: "Mid-June to Mid-October",
    description: "A challenging high-altitude trek through some of the most dramatic terrain in the Dhauladhar range. From alpine meadows to rocky moraines, steep scree slopes, and high-altitude snowfields — this trek pushes your limits and rewards you with views that few get to see.",
    highlights: ["High-altitude snowfields", "Rocky moraine terrain", "Panoramic views from the pass", "Alpine meadows", "Wilderness camping"],
    photos: ["/images/treks/thamsar-1.jpg", "/images/treks/thamsar-2.jpg"],
  },
  {
    name: "Bir to Billing Trek",
    difficulty: "Easy",
    distance: "7–14 km",
    duration: "3–4 Hours",
    maxAltitude: "2,400m (Billing)",
    startPoint: "Bir (1,525m)",
    endPoint: "Billing (2,400m)",
    bestSeason: "March–May, October–November",
    description: "The classic beginner trek — walk up through forests to the legendary paragliding takeoff site, then fly back down! The trail passes through dense forests with occasional stream crossings and opens up to sweeping Kangra Valley views at the top. Chai stalls at Billing make the perfect rest stop.",
    highlights: ["Forest trail", "Kangra Valley views", "Chai at the top", "Optional paraglide back down", "Beginner-friendly"],
    photos: ["/images/treks/bir-billing-trek-1.jpg"],
  },
  {
    name: "Bara Bhangal Trek",
    difficulty: "Difficult",
    distance: "80+ km",
    duration: "10–13 Days",
    maxAltitude: "4,750m (Thamsar Pass)",
    startPoint: "Billing (2,400m)",
    endPoint: "Manali (via Bara Bhangal village)",
    bestSeason: "Mid-June to Mid-October",
    description: "One of the most remote and challenging treks in India. Cross the Thamsar Pass to reach Bara Bhangal — a village so isolated it's cut off for much of the year by snow. The traditional shepherd route traverses forests, meadows, moraines, snowfields, and river crossings. You'll meet semi-nomadic Gaddi shepherds along the way.",
    highlights: ["Most remote village in Himachal", "Gaddi shepherd encounters", "Thamsar Pass crossing", "Extreme wilderness", "River crossings"],
    photos: ["/images/treks/bara-bhangal-1.jpg"],
  },
  {
    name: "Gunehar Waterfall Trek",
    difficulty: "Easy",
    distance: "1.5–4 km",
    duration: "30–45 Minutes each way",
    maxAltitude: "~1,700m",
    startPoint: "Gunehar Village",
    endPoint: "Gunehar Waterfall",
    bestSeason: "March–June (peak flow)",
    description: "A short and sweet forest walk to a stunning 100-foot waterfall cascading over boulders. Perfect for a half-day excursion from Bir. The trail winds through the charming Gunehar village before entering the forest. Best visited after light rains when the waterfall is at its most dramatic.",
    highlights: ["100-foot waterfall", "Forest trail", "Boulder scrambling", "Village charm", "Half-day excursion"],
    photos: ["/images/treks/gunehar-waterfall-1.jpg"],
  },
  {
    name: "Palachak Lake Trek",
    difficulty: "Moderate",
    distance: "18–22 km",
    duration: "2–3 Days",
    maxAltitude: "3,600m",
    startPoint: "Rajgundha Village",
    endPoint: "Palachak Lake",
    bestSeason: "May–June, September–October",
    description: "An extension of the Rajgundha trek that takes you higher into the Dhauladhar range to a pristine glacial lake. The trail traverses high-altitude meadows, moraines, and snowfields. Camping beside the lake under a canopy of stars is an unforgettable experience.",
    highlights: ["Pristine glacial lake", "High-altitude meadows", "Wilderness camping", "Snow-capped peaks", "Stargazing"],
    photos: ["/images/treks/palachak-1.jpg"],
  },
];
```

### Accommodations (10 properties)
```typescript
export const accommodations = [
  {
    name: "Colonel's Resort",
    type: "Luxury Resort",
    location: "Tea Estate, Bir",
    priceRange: "₹9,000+/night",
    rating: 4.8,
    description: "A heritage luxury resort set in a sprawling old tea estate, away from the main village hustle. Colonial-era charm meets modern comfort with landscaped gardens, mountain views, and impeccable service. The finest stay in Bir Billing.",
    amenities: ["Wi-Fi", "Restaurant", "Room Service", "Garden", "Mountain Views", "Parking", "Bonfire"],
    phone: "+91-XXXXXXXXXX",
    imageUrl: "/images/accommodations/colonels-resort.jpg",
  },
  {
    name: "Zostel Bir",
    type: "Premium Hostel",
    location: "Bir Colony",
    priceRange: "₹800–₹3,500/night",
    rating: 4.5,
    description: "India's most popular hostel chain brings its signature aesthetic to Bir. Think Instagram-worthy interiors, panoramic mountain views from the common area, an in-house café, and a social vibe that turns strangers into trek buddies.",
    amenities: ["Wi-Fi", "Café", "Common Area", "Mountain Views", "Lockers", "Hot Water"],
    phone: "+91-XXXXXXXXXX",
    imageUrl: "/images/accommodations/zostel.jpg",
  },
  {
    name: "The Hosteller Bir",
    type: "Hostel",
    location: "Near Main Market",
    priceRange: "₹600–₹2,500/night",
    rating: 4.4,
    description: "A social backpacker hostel near the main market and bus stand. Great for solo travelers with buzzing common areas, organized group activities, and an unbeatable location for exploring Bir on foot.",
    amenities: ["Wi-Fi", "Common Kitchen", "Common Area", "Hot Water", "Lockers", "Tour Desk"],
    phone: "+91-XXXXXXXXXX",
    imageUrl: "/images/accommodations/hosteller.jpg",
  },
  {
    name: "Camp Oak View",
    type: "Glamping / Camps",
    location: "Outskirts of Bir",
    priceRange: "₹2,300–₹5,800/night",
    rating: 4.6,
    description: "Luxury glamping in machaan tents and glass-house cottages surrounded by oak and pine forests. Wake up to birdsong, sip chai overlooking the valley, and fall asleep under a blanket of stars. Adventure packages available with paragliding + trekking combos.",
    amenities: ["Machaan Tents", "Glass House", "Family Villas", "Bonfire", "Bird Watching", "Meals Included"],
    phone: "+91-XXXXXXXXXX",
    imageUrl: "/images/accommodations/camp-oak-view.jpg",
  },
  {
    name: "Billing Heights Camp",
    type: "Camping",
    location: "Near Billing",
    priceRange: "₹1,500–₹3,000/night",
    rating: 4.3,
    description: "High-altitude camping near the Billing takeoff site. Perfect for trekkers and paragliding enthusiasts who want to wake up at the launch point. Basic but atmospheric — the sunrise over the Dhauladhar peaks from here is legendary.",
    amenities: ["Tents", "Meals", "Bonfire", "Mountain Views", "Trekking Packages"],
    phone: "+91-XXXXXXXXXX",
    imageUrl: "/images/accommodations/billing-heights.jpg",
  },
  {
    name: "Tashi Guesthouse",
    type: "Guesthouse",
    location: "Tibetan Colony, Bir",
    priceRange: "₹800–₹2,000/night",
    rating: 4.2,
    description: "A charming Tibetan-run guesthouse in the heart of the colony. Simple, clean rooms with a warm, homey atmosphere. The owner's family often invites guests for butter tea and stories. An authentic cultural experience.",
    amenities: ["Hot Water", "Wi-Fi", "Home-cooked Meals", "Cultural Experience", "Monastery Access"],
    phone: "+91-XXXXXXXXXX",
    imageUrl: "/images/accommodations/tashi-guesthouse.jpg",
  },
  {
    name: "Mountain View Homestay",
    type: "Homestay",
    location: "Upper Bir",
    priceRange: "₹500–₹1,200/night",
    rating: 4.5,
    description: "A family-run homestay with jaw-dropping Dhauladhar views from every window. Home-cooked Himachali meals (siddu, rajma-chawal, madra) made by the family matriarch are worth the trip alone. The most authentic local experience in Bir.",
    amenities: ["Mountain Views", "Home-cooked Meals", "Hot Water", "Garden", "Local Guide Available"],
    phone: "+91-XXXXXXXXXX",
    imageUrl: "/images/accommodations/mountain-view.jpg",
  },
  {
    name: "Silver Lining Retreat",
    type: "Boutique Stay",
    location: "Suja Village, near Bir",
    priceRange: "₹2,500–₹4,500/night",
    rating: 4.7,
    description: "An eco-friendly boutique retreat built with mud and wood, nestled in a quiet village near Bir. Popular with artists, writers, and digital nomads seeking creative solitude. The attached café serves legendary banoffee pie and filter coffee.",
    amenities: ["Eco-friendly", "Café", "Wi-Fi", "Garden", "Library", "Workspace"],
    phone: "+91-XXXXXXXXXX",
    imageUrl: "/images/accommodations/silver-lining.jpg",
  },
  {
    name: "Backpackers Villa",
    type: "Hostel",
    location: "Bir Road",
    priceRange: "₹400–₹1,500/night",
    rating: 4.1,
    description: "Budget-friendly dorms and private rooms on the main Bir road. No-frills but clean, with a rooftop terrace that's perfect for sunset views and meeting fellow travelers. Great value for money.",
    amenities: ["Dorms", "Private Rooms", "Rooftop Terrace", "Hot Water", "Wi-Fi"],
    phone: "+91-XXXXXXXXXX",
    imageUrl: "/images/accommodations/backpackers-villa.jpg",
  },
  {
    name: "Himalayan Nest Eco Lodge",
    type: "Eco Lodge",
    location: "Forest area, Bir",
    priceRange: "₹3,000–₹6,000/night",
    rating: 4.6,
    description: "A sustainable eco-lodge deep in the forest, powered by solar energy and built with local materials. Each cottage has a private sit-out facing the mountains. Organic meals from their own kitchen garden. Yoga sessions every morning.",
    amenities: ["Solar Powered", "Organic Meals", "Yoga", "Private Sit-out", "Forest Setting", "Mountain Views"],
    phone: "+91-XXXXXXXXXX",
    imageUrl: "/images/accommodations/himalayan-nest.jpg",
  },
];
```

### Cafes (10 cafes)
```typescript
export const cafes = [
  {
    name: "Garden Café",
    location: "Bir Colony",
    cuisineType: "Continental, Organic, Vegetarian",
    description: "One of the oldest and most beloved cafés in Bir. Beautiful garden seating under the shade of old trees, with a menu focused on organic, vegetarian dishes. Their pancake stack and fresh juices are legendary. The place to start your morning in Bir.",
    openingHours: "8:00 AM – 9:00 PM",
    rating: 4.6,
    specialty: "Pancakes, fresh juices, organic salads",
    vibe: "Garden ambiance, peaceful, great for breakfast",
    priceRange: "₹200–₹500",
  },
  {
    name: "June 16 Café",
    location: "Near Landing Site",
    cuisineType: "Continental, Italian, Desserts",
    description: "The most buzzing café in Bir, named after its opening date. Located steps from the paragliding landing site — you can literally watch pilots land while sipping your latte. Their blueberry cheesecake is the stuff of Instagram legends.",
    openingHours: "9:00 AM – 10:00 PM",
    rating: 4.7,
    specialty: "Blueberry cheesecake, pasta, wood-fired pizza",
    vibe: "Buzzy, social, great views of landing site",
    priceRange: "₹250–₹600",
  },
  {
    name: "Gliders Pizzeria",
    location: "Near Landing Site",
    cuisineType: "Italian, Pizza",
    description: "The best pizza in Bir — wood-fired, thin-crust, and loaded with toppings. Garden setting right next to the landing site. Order a Margherita, grab a lawn chair, and watch paragliders float in for landing. Post-flight pizza has never tasted better.",
    openingHours: "11:00 AM – 10:00 PM",
    rating: 4.5,
    specialty: "Wood-fired pizzas, garlic bread",
    vibe: "Garden seating, post-paragliding relaxation",
    priceRange: "₹300–₹600",
  },
  {
    name: "The Northern Café",
    location: "Chougan Area, above Landing Site",
    cuisineType: "Himachali, Continental, Café",
    description: "Perched above the landing site with the most spectacular panoramic views of the Dhauladhar range in all of Bir. Come for sunset — the mountains turn gold, then pink, then purple. Their Himachali Siddu (stuffed steamed bread with ghee) is a must-try.",
    openingHours: "9:00 AM – 9:00 PM",
    rating: 4.6,
    specialty: "Himachali Siddu, sunset views, coffee",
    vibe: "Panoramic mountain views, best sunset spot",
    priceRange: "₹150–₹450",
  },
  {
    name: "Silver Linings Café",
    location: "Bir Colony Road, Suja Village",
    cuisineType: "Continental, Baked Goods, Coffee",
    description: "A rustic, eco-friendly café built with mud and wood — the kind of place where you come for coffee and end up staying all day. Popular with digital nomads and bookworms. Their Banoffee Pie and freshly baked desserts are Bir's best-kept secret.",
    openingHours: "8:00 AM – 8:00 PM",
    rating: 4.7,
    specialty: "Banoffee Pie, filter coffee, baked goods",
    vibe: "Rustic, eco-friendly, quiet, great for reading/working",
    priceRange: "₹200–₹500",
  },
  {
    name: "Vairagi Café",
    location: "Bir Colony",
    cuisineType: "Indian, Café, Street Food",
    description: "The ultimate late-night spot in Bir. Rustic dhaba-meets-café charm with sandwiches, momos, and hot chocolate that warms your soul on cold mountain nights. The friendly staff makes everyone feel at home. Open later than most.",
    openingHours: "10:00 AM – 11:00 PM",
    rating: 4.3,
    specialty: "Momos, sandwiches, hot chocolate",
    vibe: "Casual, friendly, late-night hangout",
    priceRange: "₹100–₹350",
  },
  {
    name: "Avva's Café",
    location: "Near Landing Site",
    cuisineType: "South Indian",
    description: "Craving authentic South Indian food in the Himalayas? Avva's delivers. Crispy dosas, fluffy idli with sambar, and filter coffee that rivals anything in Chennai. The welcome rasam with chana is a delightful touch. Indoor and outdoor seating with paraglider views.",
    openingHours: "8:30 AM – 8:30 PM",
    rating: 4.5,
    specialty: "Dosas, idli-sambar, filter coffee",
    vibe: "South Indian warmth, paraglider views",
    priceRange: "₹150–₹400",
  },
  {
    name: "Emaho Café",
    location: "Bir Colony Road, Chaugan",
    cuisineType: "Tibetan, Asian",
    description: "The best Tibetan food in Bir, bar none. Warm, inviting ambiance with soft lighting and music. Their thukpa is soul-warming, the momos are perfectly steamed, and the shabakley (Tibetan meat pies) are crispy and generous. Affordable and delicious.",
    openingHours: "9:00 AM – 10:00 PM",
    rating: 4.6,
    specialty: "Thukpa, momos, shabakley, tingmo",
    vibe: "Warm, authentic Tibetan, cozy",
    priceRange: "₹150–₹400",
  },
  {
    name: "Nyingma Kitchen",
    location: "Opposite Nyingyang Monastery, Chaugan",
    cuisineType: "Tibetan, Bhutanese",
    description: "A bright, well-maintained restaurant opposite the monastery serving traditional Tibetan and Bhutanese cuisine at incredibly reasonable prices. Try the Ema Datshi (Bhutanese chili cheese) — it's rare to find outside Bhutan. Homemade brownies and carrot cake for dessert.",
    openingHours: "9:00 AM – 9:00 PM",
    rating: 4.4,
    specialty: "Ema Datshi, momos, homemade brownies",
    vibe: "Bright, affordable, monastery setting",
    priceRange: "₹100–₹350",
  },
  {
    name: "Bir Tea Factory Café",
    location: "Near Bir Bazaar",
    cuisineType: "Tea, Snacks",
    description: "Located at the historic Bir Co-operative Tea Factory, this café offers guided tours of the tea-making process followed by fresh Kangra tea tasting. Watch the entire journey from leaf to cup, then buy packets of organic Kangra tea to take home.",
    openingHours: "9:00 AM – 5:00 PM",
    rating: 4.3,
    specialty: "Kangra tea tasting, factory tours, organic tea",
    vibe: "Educational, aromatic, heritage",
    priceRange: "₹50–₹300",
  },
];
```

### Activities (8 activities)
```typescript
export const activities = [
  {
    name: "Tandem Paragliding",
    category: "Adventure",
    description: "Soar 2,400 meters above sea level with a certified pilot. No experience needed. The 15–30 minute flight from Billing to Bir offers panoramic views of snow-capped Dhauladhar peaks, emerald Kangra Valley, and patchwork tea gardens far below. GoPro video included.",
    price: "₹2,500–₹5,500",
    duration: "15–45 minutes (flight) + transport",
    difficulty: "Beginner",
    location: "Billing Takeoff → Bir Landing",
    highlights: ["875m altitude drop", "Dhauladhar panoramas", "GoPro video included", "No experience needed"],
  },
  {
    name: "Paragliding Training (P1–P2 Course)",
    category: "Adventure",
    description: "Learn to fly solo. A 5–14 day intensive course covering ground handling, canopy control, flight physics, meteorology, forward launches, and radio-assisted solo flights. APPI or BPA certification on completion.",
    price: "₹20,000–₹39,000",
    duration: "5–14 days",
    difficulty: "Intermediate",
    location: "Billing & Bir",
    highlights: ["Solo flight certification", "Ground handling training", "Meteorology lessons", "APPI/BPA certified"],
  },
  {
    name: "Monastery Tour",
    category: "Culture",
    description: "Visit the three most significant monasteries in Bir — Chokling Monastery (grand stupa, Guru Rinpoche statue), Palpung Sherabling (two-story golden Maitreya Buddha), and Tsering Jong (peaceful meditation center). Experience prayer sessions, intricate wall paintings, and the profound silence of Tibetan Buddhist practice.",
    price: "Free (donations welcome)",
    duration: "Half-day to Full-day",
    difficulty: "Easy",
    location: "Bir Tibetan Colony & surrounding area",
    highlights: ["Chokling Monastery stupa", "Golden Maitreya Buddha", "Prayer sessions", "Tibetan art & paintings"],
  },
  {
    name: "Mountain Biking",
    category: "Adventure",
    description: "Rugged trails through pine forests, across streams, and along mountain ridges with views that change every turn. Bikes available for rent in Bir — routes range from easy village loops to challenging forest trails. The descent from Billing to Bir on two wheels is an adrenaline rush.",
    price: "₹500–₹1,500/day (rental)",
    duration: "2–6 hours",
    difficulty: "Moderate",
    location: "Various trails around Bir & Billing",
    highlights: ["Forest trails", "Mountain descents", "Village loops", "Bike rental available"],
  },
  {
    name: "Camping & Stargazing",
    category: "Nature",
    description: "Pitch a tent in the alpine meadows near Billing or along the trek route to Rajgundha. Minimal light pollution means the Milky Way is visible to the naked eye. Bonfire under the stars with fellow travelers — this is what Himalayan nights are made of.",
    price: "₹800–₹2,500/night (guided camps)",
    duration: "Overnight",
    difficulty: "Easy",
    location: "Billing meadows, Rajgundha route, various campsites",
    highlights: ["Milky Way visibility", "Bonfire nights", "Alpine meadow setting", "Minimal light pollution"],
  },
  {
    name: "Yoga & Meditation Retreats",
    category: "Wellness",
    description: "Bir's Tibetan Buddhist heritage makes it a natural haven for mindfulness. Join morning yoga sessions at eco-lodges, attend meditation workshops at Deer Park Institute, or participate in silent retreats at monasteries. The mountain air and peaceful surroundings amplify every practice.",
    price: "₹500–₹5,000/session",
    duration: "1 hour to multi-day retreats",
    difficulty: "Easy",
    location: "Deer Park Institute, various retreat centers, eco-lodges",
    highlights: ["Buddhist meditation tradition", "Deer Park Institute", "Mountain setting", "Silent retreats"],
  },
  {
    name: "Tea Garden Walk & Factory Tour",
    category: "Culture",
    description: "Stroll through the lush green tea gardens of Bir and visit the historic Bir Co-operative Tea Factory to see the entire tea-making process — from plucking fresh leaves to drying, rolling, and packaging. Taste and purchase organic Kangra tea, one of India's finest.",
    price: "₹100–₹300",
    duration: "1.5–2 hours",
    difficulty: "Easy",
    location: "Bir Tea Gardens & Factory",
    highlights: ["Tea plucking experience", "Factory tour", "Kangra tea tasting", "Organic tea purchase"],
  },
  {
    name: "Volunteering at Dharmalaya",
    category: "Community",
    description: "A meaningful, hands-on experience at the Dharmalaya Institute — learn earthen building (adobe/bamboo construction), organic farming, sustainable village development, and tree planting. Minimum 3-week commitment. You'll leave with skills, friendships, and a deep connection to the land.",
    price: "Varies (service-learning programs)",
    duration: "3+ weeks",
    difficulty: "Moderate",
    location: "Dharmalaya Institute, Ghornola (~3 km from Bir)",
    highlights: ["Earthen building", "Organic farming", "Tree planting", "Community living"],
  },
];
```

### Tourist Attractions (for a dedicated Attractions/Places page)
```typescript
export const attractions = [
  {
    name: "Chokling Monastery",
    category: "Spiritual",
    location: "Bir Tibetan Colony",
    description: "The most iconic monastery in Bir, featuring a grand stupa and a majestic statue of Padmasambhava (Guru Rinpoche). The intricate wall paintings depicting Buddhist cosmology are mesmerizing. Attend the daily prayer sessions for a profoundly peaceful experience.",
    timings: "6:00 AM – 6:00 PM",
    entryFee: "Free",
    bestFor: "Spiritual seekers, photography, cultural immersion",
  },
  {
    name: "Palpung Sherabling Monastery",
    category: "Spiritual",
    location: "Bhatu Forest, 7 km from Bir",
    description: "A major center for Buddhist studies set in a dense pine forest. The two-story golden statue of Maitreya (the future Buddha) is breathtaking. The monastery includes a college, library, museum, and meditation halls. The forest setting adds to the serenity.",
    timings: "8:00 AM – 5:00 PM",
    entryFee: "Free",
    bestFor: "Buddhist studies, meditation, architecture, forest walks",
  },
  {
    name: "Deer Park Institute",
    category: "Education & Wellness",
    location: "Bir",
    description: "Founded by Dzongsar Jamyang Khyentse Rinpoche, this institute offers programs in classical Indian wisdom — Buddhism, philosophy, meditation, art, culture, and yoga. Regular workshops and guest lectures attract seekers from around the world.",
    timings: "Check schedule online",
    entryFee: "Varies by program",
    bestFor: "Workshops, meditation retreats, intellectual exploration",
  },
  {
    name: "Baijnath Temple",
    category: "Heritage",
    location: "Baijnath, 20 km from Bir",
    description: "A stunning 13th-century (1204 CE) Nagara-style temple dedicated to Lord Shiva as Vaidyanatha — the God of Healing. The exquisite stone carvings are remarkably preserved. Unique fact: Ravana's effigy is NOT burned during Dussehra here, as he's honored as a Shiva devotee.",
    timings: "6:00 AM – 8:00 PM",
    entryFee: "Free",
    bestFor: "History, architecture, photography, spiritual visits",
  },
  {
    name: "Gunehar Waterfall",
    category: "Nature",
    location: "Gunehar Village, 4 km from Bir",
    description: "A 100-foot waterfall cascading over moss-covered boulders, reached via a short forest trek from Gunehar village. The perfect half-day excursion — the trek itself is scenic and the waterfall area is ideal for picnics and photography.",
    timings: "Daylight hours",
    entryFee: "Free (guide ₹300–₹800)",
    bestFor: "Short treks, nature photography, family outings",
  },
  {
    name: "Bir Tea Gardens",
    category: "Nature & Culture",
    location: "Near Bir Bazaar",
    description: "Rolling green tea gardens producing the famous Kangra tea. Walk through the neat rows of tea bushes with the Dhauladhar mountains as backdrop. Visit the Bir Co-operative Tea Factory for a guided tour and tasting session.",
    timings: "Daylight hours (factory: 9 AM – 5 PM)",
    entryFee: "Free (factory tour ₹100–₹300)",
    bestFor: "Nature walks, tea tasting, photography",
  },
  {
    name: "Paragliding Landing Site (Chaugan)",
    category: "Experience",
    location: "Chaugan, Bir",
    description: "The wide-open landing field where paragliders touch down after their flight from Billing. Even if you're not flying, it's a spectacular spot to watch pilots glide in against the mountain backdrop. Surrounded by cafés — grab a coffee and enjoy the free show.",
    timings: "9:00 AM – 5:00 PM (paragliding hours)",
    entryFee: "Free",
    bestFor: "Spectating, café hopping, photography, socializing",
  },
  {
    name: "Dharmalaya Institute",
    category: "Education & Volunteering",
    location: "Ghornola, 3 km from Bir",
    description: "A sustainable living and learning center offering programs in earthen building, organic farming, and tree planting. Their service-learning programs (minimum 3 weeks) provide hands-on experience in village development. Visits by appointment only.",
    timings: "By appointment",
    entryFee: "Program fees vary",
    bestFor: "Volunteering, sustainable living, community engagement",
  },
];
```

### Nearby Destinations (for a "Day Trips" section)
```typescript
export const nearbyDestinations = [
  {
    name: "Dharamshala & McLeodganj",
    distance: "67 km (~2–3 hours)",
    description: "Home of the Dalai Lama and the Tibetan Government-in-Exile. Visit the Tsuglagkhang Complex, hike to Bhagsu Waterfall, trek to Triund, explore the bustling McLeodganj market, and catch stunning sunsets from Naddi View Point.",
    topAttractions: ["Dalai Lama Temple Complex", "Bhagsu Waterfall", "Triund Trek", "Naddi View Point", "Tibet Museum", "HPCA Cricket Stadium"],
  },
  {
    name: "Palampur",
    distance: "30 km (~1 hour)",
    description: "The tea capital of northwest India. Explore vast tea gardens, visit the Andretta Pottery Village and Sobha Singh Art Gallery, relax at Saurabh Van Vihar park, and visit Tashi Jong Monastery.",
    topAttractions: ["Wah Tea Estate", "Andretta Pottery Village", "Saurabh Van Vihar", "Tashi Jong Monastery", "Neugal Khad"],
  },
  {
    name: "Kangra Fort",
    distance: "60 km (~2 hours)",
    description: "The oldest and largest fort in the Himalayas, spanning 463 acres. Built by the Katoch dynasty, invaded by Mahmud of Ghazni, Mughals, and Sikhs. Mostly ruins after the 1905 earthquake, but the scale and history are awe-inspiring.",
    topAttractions: ["Ranjit Singh Gate", "Jahangiri Darwaza", "Ancient temples", "River valley views"],
  },
  {
    name: "Masroor Rock Cut Temple",
    distance: "90 km",
    description: "Known as the 'Himalayan Ellora', these 8th-century rock-cut temples carved from monolithic rock feature 15 shrines dedicated to Shiva and Vishnu. Associated with the Pandavas of the Mahabharata. The Dhauladhar backdrop makes it surreal.",
    topAttractions: ["15 rock-cut shrines", "Nagara-style carvings", "Sacred pool", "Dhauladhar views"],
  },
];
```

### Paragliding Operators (6 operators)
```typescript
export const paraglidingOperators = [
  {
    name: "Temple Pilots",
    rating: 4.9,
    experience: "10+ years",
    packages: [
      { type: "Standard Tandem", duration: "15–20 min", price: "₹2,500" },
      { type: "Extended Flight", duration: "20–35 min", price: "₹4,000" },
      { type: "Cross-Country", duration: "45+ min", price: "₹6,500" },
    ],
    features: ["Certified pilots", "GoPro video", "Transport to Billing", "Insurance", "Photo package"],
  },
  {
    name: "Billing Paul Adventures",
    rating: 4.8,
    experience: "12+ years",
    packages: [
      { type: "Standard Tandem", duration: "15–20 min", price: "₹2,500" },
      { type: "High Flight", duration: "25–40 min", price: "₹4,500" },
      { type: "Long Cross-Country", duration: "60+ min", price: "₹7,000" },
    ],
    features: ["Most experienced pilots", "Safety-first approach", "GoPro HD video", "Round-trip transport"],
  },
  {
    name: "Rudra Adventures",
    rating: 4.7,
    experience: "8+ years",
    packages: [
      { type: "Standard Flight", duration: "15–20 min", price: "₹2,500" },
      { type: "Medium Flight", duration: "20–30 min", price: "₹3,500" },
    ],
    features: ["Certified tandem pilots", "Video recording", "Pickup & drop", "Equipment check"],
  },
  {
    name: "Skyventures Paragliding",
    rating: 4.6,
    experience: "6+ years",
    packages: [
      { type: "Tandem Flight", duration: "15–25 min", price: "₹2,500" },
      { type: "Extended Tandem", duration: "30–45 min", price: "₹5,000" },
    ],
    features: ["Licensed operators", "GoPro video", "Transport included", "Group discounts"],
  },
  {
    name: "Blue Sky Paragliding",
    rating: 4.5,
    experience: "5+ years",
    packages: [
      { type: "Basic Tandem", duration: "15 min", price: "₹2,000" },
      { type: "Standard Tandem", duration: "20–30 min", price: "₹3,000" },
    ],
    features: ["Budget-friendly", "Certified pilots", "Video available", "Transport"],
  },
  {
    name: "Paravolution",
    rating: 4.8,
    experience: "9+ years",
    packages: [
      { type: "Tandem Flight", duration: "15–20 min", price: "₹2,500" },
      { type: "Premium Cross-Country", duration: "45–60 min", price: "₹6,000" },
      { type: "P1–P2 Training Course", duration: "7–14 days", price: "₹25,000" },
    ],
    features: ["Training courses", "APPI certified", "GoPro", "Cross-country specialists"],
  },
];
```

### Culture, Food & Shopping Data
```typescript
export const culture = {
  tibetanInfluence: "Tibetan refugee settlement established in the 1960s. Vibrant center for Buddhist spirituality with multiple monasteries, prayer wheels, and ceremonies that shape daily life.",
  himachaliCulture: "Traditional wooden architecture, Gaddi shepherd heritage, and a warm, community-oriented mountain lifestyle.",
  festivals: [
    { name: "Losar (Tibetan New Year)", when: "February–March", description: "Cham dances by monks in elaborate masks, prayers, feasting, and celebration of renewal." },
    { name: "Tsechu Festival", when: "Summer/Autumn", description: "Held at major monasteries with sacred dances and rituals." },
    { name: "Shivratri Mahotsav", when: "February–March", description: "Grand celebration at Baijnath Temple with night-long prayers and festivities." },
    { name: "Sazo Festival", when: "Mid-January", description: "Local Himachali regional festival celebrating mountain traditions." },
  ],
  food: {
    tibetan: [
      { name: "Momos", description: "Steamed, fried, or 'devil' style (in spicy gravy). The soul food of Bir." },
      { name: "Thukpa", description: "Hearty Tibetan noodle soup — perfect for cold mountain evenings." },
      { name: "Tingmo", description: "Soft, fluffy steamed Tibetan bread served with stews." },
      { name: "Shabakley", description: "Crispy Tibetan meat pies — crunchy outside, juicy inside." },
      { name: "Butter Tea", description: "Traditional Tibetan drink — salty, creamy, and warming." },
    ],
    himachali: [
      { name: "Siddu", description: "Stuffed steamed wheat bread served with ghee and chutney — a Kangra Valley staple." },
      { name: "Rajma-Chawal", description: "Red kidney beans with rice — the mountain comfort food of India." },
      { name: "Madra", description: "Yogurt-based curry — a traditional Kangra Valley celebration dish." },
      { name: "Bhey", description: "Lotus stem curry — unique to the Kangra region." },
    ],
  },
  shopping: [
    { item: "Thangka Paintings", description: "Traditional Buddhist art on fabric — intricate, handmade, spiritual." },
    { item: "Tibetan Prayer Wheels & Singing Bowls", description: "Authentic spiritual instruments and décor." },
    { item: "Woolen Shawls & Sweaters", description: "Hand-knitted from pure or yak wool — warm and beautiful." },
    { item: "Kangra Tea", description: "Locally produced organic tea — one of India's finest." },
    { item: "Local Honey & Jams", description: "Mountain wildflower honey and handmade fruit preserves." },
    { item: "Mandala Wall Hangings", description: "Sacred geometric art for home décor." },
  ],
};
```

### Practical Travel Info
```typescript
export const practicalInfo = {
  budget: {
    backpacker: "₹1,500–₹2,500/day (dorm + dhabas + 1 activity)",
    midRange: "₹3,000–₹5,000/day (private room + cafés + activities)",
    comfort: "₹6,000–₹12,000/day (resort + dining + premium experiences)",
    totalTrip: "₹5,000–₹15,000 for a 3–5 day trip",
  },
  safety: [
    "Generally very safe — even for solo and female travelers",
    "Chill, community-oriented atmosphere",
    "Use certified, reputable paragliding agencies only",
    "Share live location when trekking solo",
    "Avoid isolated paths late at night",
    "Always carry cash — ATMs can run out",
  ],
  packing: [
    "Layered clothing — mountain weather changes fast",
    "Sturdy hiking shoes with good grip",
    "High SPF sunscreen and sunglasses (strong UV at altitude)",
    "Warm fleece/jacket (even in summer, evenings are cold)",
    "Power bank and camera/GoPro",
    "Basic first-aid kit",
    "Reusable water bottle",
  ],
  connectivity: {
    mobile: "Airtel and Jio provide the most reliable service. Decent speeds in Bir town — viable for digital nomads/workations. Can be spotty in remote areas.",
    atm: "ATMs are available but can be unreliable or run out of money. Always carry sufficient cash.",
    medical: "Basic medical stores in Bir. For serious issues, travel to Baijnath or Palampur (20–30 km).",
  },
};
```

### Vehicle Rentals & Taxi Data
```typescript
export const vehicleRentals = [
  { model: "Royal Enfield Classic 350", type: "Motorcycle", pricePerDay: "₹1,200–₹1,500", deposit: "₹5,000 or ID" },
  { model: "Royal Enfield Himalayan", type: "Motorcycle", pricePerDay: "₹1,500–₹2,000", deposit: "₹5,000 or ID" },
  { model: "Honda Activa", type: "Scooter", pricePerDay: "₹500–₹700", deposit: "₹2,000 or ID" },
  { model: "TVS Jupiter", type: "Scooter", pricePerDay: "₹400–₹600", deposit: "₹2,000 or ID" },
  { model: "KTM Duke 200", type: "Motorcycle", pricePerDay: "₹1,800–₹2,200", deposit: "₹5,000 or ID" },
  { model: "Electric Scooter", type: "Electric", pricePerDay: "₹300–₹500", deposit: "₹1,000 or ID" },
];

export const taxiServices = [
  { driverName: "Raju Thakur", vehicleType: "Maruti Ertiga", capacity: 6, areas: ["Bir–Billing", "Bir–Dharamshala", "Bir–Palampur", "Airport transfers"], languages: ["Hindi", "English"], phone: "+91-XXXXXXXXXX" },
  { driverName: "Tenzin Norbu", vehicleType: "Toyota Innova", capacity: 7, areas: ["All Himachal", "Delhi–Bir", "Airport transfers"], languages: ["Hindi", "English", "Tibetan"], phone: "+91-XXXXXXXXXX" },
  { driverName: "Vikram Singh", vehicleType: "Mahindra Bolero", capacity: 7, areas: ["Bir–Billing", "Local sightseeing", "Trek drop-offs"], languages: ["Hindi", "Himachali"], phone: "+91-XXXXXXXXXX" },
  { driverName: "Karma Wangchuk", vehicleType: "Maruti Swift Dzire", capacity: 4, areas: ["Bir–Dharamshala", "Bir–Chandigarh", "Local trips"], languages: ["Hindi", "English", "Tibetan"], phone: "+91-XXXXXXXXXX" },
];
```

---

## PHASE 3: PAGE-BY-PAGE BUILD PLAN

### IMPORTANT: For every page, use real Unsplash images via URL (https://images.unsplash.com/...) as placeholder hero images and card images. Use relevant search terms like "paragliding himalayas", "tibetan monastery", "mountain cafe", "himalayan trek", "tea gardens india", etc. Every image should look real and premium.

---

### PAGE 1: HOMEPAGE (`/`) — The Showstopper

This page must make visitors say "WOW" and immediately want to visit Bir Billing. Think National Geographic meets Airbnb.

**Section 1 — Cinematic Hero**
- Full-viewport video/image background of a paraglider soaring over Bir with Dhauladhar peaks
- Large heading: "Bir Billing" with subtitle "Where the Himalayas Meet the Sky"
- Parallax scroll effect — text stays while background moves
- Animated stats counter: "2,400m Altitude • 50,000+ Visitors • #2 Paragliding Site Globally • World Cup 2015 Host"
- Two CTAs: "Plan Your Trip" (primary) and "Explore Adventures" (outline)
- Subtle scroll-down arrow animation

**Section 2 — Quick Category Cards** (overlapping the hero by ~50px)
- 4 glass-morphism cards: Paragliding 🪂, Trekking 🥾, Monasteries 🏛️, Café Culture ☕
- Each card has icon, title, short tagline, hover effect → links to respective section/page

**Section 3 — "What Makes Bir Special"** (About section)
- Split layout: Left side = stacked images (monastery, tea garden, paraglider); Right side = text
- Key info: altitude, geography, Tibetan heritage, paragliding world cup
- "Best Time to Visit" tab strip (Paragliding | Trekking | Budget | Nature)

**Section 4 — Paragliding Showcase**
- Hero banner image + stats (altitude difference, flight time, global rank)
- 3 package cards (Standard, Extended, Cross-Country) with prices
- "View All Operators" button → `/paragliding` page
- Floating testimonial quote

**Section 5 — Destinations Grid**
- 6 destination cards in a 3-column masonry-style grid
- Each card: full-bleed image, gradient overlay, name, tagline, "Explore →"
- Hover: image zoom + shadow lift

**Section 6 — Treks & Adventures**
- Horizontal scrolling carousel of trek cards
- Each card: hero image, difficulty badge (color-coded), name, duration, altitude
- "View All Treks" CTA

**Section 7 — Where to Stay**
- Tabs: All | Hostels | Homestays | Camps | Luxury
- Grid of top 6 accommodation cards with price, rating, type badge, amenities icons
- "Browse All Stays" button

**Section 8 — Café Culture**
- Section intro: "Bir's café scene rivals Bali and Chiang Mai..."
- Horizontal scroll of café cards with vibe tags, rating, specialty dish
- "Explore All Cafés" button

**Section 9 — Getting Around** (Transport)
- Tabs: Vehicle Rentals | Taxi Services
- Clean card grid

**Section 10 — Testimonials**
- Large quote carousel with stars, traveler name/photo, location
- Background: blurred mountain image
- Stats bar: "50K+ Happy Travelers • 4.9/5 Rating • 99% Recommend"

**Section 11 — AI Trip Planner CTA**
- Eye-catching section: "Let AI Plan Your Perfect Bir Billing Trip"
- Mini form preview (days, style, budget)
- Links to the full AI planner

**Section 12 — Blog/Articles Preview**
- 1 featured article (large card) + 4 small cards
- Categories: Guide, Trek, Culture, Food

**Section 13 — Newsletter / Footer**
- Email subscribe input
- 4-column footer with all links
- Social media icons
- "Made with ❤️ in the Himalayas"

---

### PAGE 2: PARAGLIDING (`/paragliding`) — NEW PAGE

Dedicated paragliding page — the main attraction.

- Cinematic hero: paraglider over Dhauladhar
- "Why Bir Billing" section with stats
- Flight types explained (Tandem, Extended, Cross-Country, Training)
- Operator comparison table/cards with ratings, prices, packages
- FAQ accordion (safety, what to wear, weight limit, best time)
- Photo gallery
- Booking CTA

---

### PAGE 3: TREKS (`/treks`)

- Hero banner with mountain trekking image
- Filter bar: Difficulty (Easy/Moderate/Difficult) | Duration | Season
- 6 trek cards in a grid
- Each card: hero image, difficulty color badge, duration, altitude, distance, "View Details →"

### PAGE 3a: TREK DETAIL (`/treks/:id`)

- Hero image with trek name overlay
- Quick stats bar: Difficulty | Distance | Duration | Max Altitude | Season
- Detailed description
- Day-by-day itinerary (if multi-day)
- "Highlights" grid with icons
- Photo gallery
- "What to Pack" checklist
- Map showing route (if feasible)
- Similar treks sidebar

---

### PAGE 4: ACCOMMODATIONS (`/accommodations`)

- Hero with "Where to Stay in Bir Billing" + mountain backdrop
- Filters: Type (Hostel/Homestay/Camp/Resort) | Price Range | Rating
- Grid of property cards with price, rating, type badge, amenities, "Book Now"
- Sort by: Price | Rating | Popularity

### PAGE 4a: ACCOMMODATION DETAIL (`/accommodations/:id`)

- Hero image gallery (carousel)
- Name, type badge, rating, price
- Description
- Amenities grid (icons + labels)
- Location info
- Contact sidebar (phone, email, website, "Book Now")
- Similar properties

---

### PAGE 5: CAFES & DINING (`/cafes`)

- Hero: "Bir's Café Culture" — cozy café image
- Filters: Cuisine Type | Rating | Area
- Grid of café cards with cuisine tags, rating, vibe, specialty
- "What to Eat in Bir" section with Tibetan + Himachali food cards

### PAGE 5a: CAFE DETAIL (`/cafes/:id`)

- Hero image
- Name, rating, cuisine tags, hours, price range
- Description + vibe
- Specialties list
- Location + contact
- Similar cafés

---

### PAGE 6: ACTIVITIES (`/activities`)

- Hero: adventure collage
- Category tabs: Adventure | Culture | Wellness | Nature | Community
- Activity cards with category badge, difficulty, price, duration
- Each links to a detail view or anchor section

---

### PAGE 7: EXPLORE / DESTINATIONS (`/explore`)

- Interactive destination showcase
- 6 destination cards → click to `/destinations/:slug` detail page
- Nearby Destinations section with day-trip cards (Dharamshala, Palampur, Kangra Fort, Masroor)

### PAGE 7a: DESTINATION DETAIL (`/destinations/:slug`)

- Full detail page for each destination with hero, description, activities, photos, how to reach

---

### PAGE 8: PLAN YOUR TRIP (`/plan`) — NEW PAGE

A comprehensive trip planning resource page.

- "How to Reach" section with tabs (By Air | By Train | By Road) + distance table
- "Best Time to Visit" visual calendar/timeline
- "Budget Calculator" interactive section
- "What to Pack" checklist
- "Practical Tips" accordion (safety, connectivity, ATMs, medical)
- "Sample Itineraries" (2-day, 3-day, 5-day, 7-day)
- AI Trip Planner integration (the CompactAIPlanner component)

---

### PAGE 9: CULTURE & FOOD (`/culture`) — NEW PAGE

- Hero: monastery or Tibetan prayer flags
- "Tibetan Heritage" section with monastery highlights
- "Local Food Guide" — Tibetan dishes + Himachali dishes (with images and descriptions)
- "Festivals" timeline/calendar
- "Shopping Guide" — what to buy, where to buy
- "Art & Craft" section

---

### PAGE 10: MAP (`/map`)

- Full-screen interactive Mapbox map of Bir Billing area
- Markers for: Monasteries, Cafés, Stays, Treks, Attractions
- Clickable markers with popup cards
- Category filter toggles
- Sidebar with list view

---

### PAGE 11: ARTICLES / BLOG (`/articles`)

- Grid of article cards with featured image, title, excerpt, category badge, author, date
- Category filter tabs
- Search bar
- Each links to `/articles/:slug`

### PAGE 11a: ARTICLE DETAIL (`/articles/:slug`)

- Full-width hero image
- Title, author, date, reading time, category
- Rich content body (markdown rendered)
- Related articles sidebar

---

### PAGE 12: COMMUNITY (`/community`)

- Coming soon but polished
- Categories for discussion (Pilots, Travelers, Guides, Food, Stays, Trekking)
- "Join Our WhatsApp Group" CTA
- "Share Your Experience" form
- Recent community photos grid

---

### PAGE 13: NOT FOUND (`/404`)

- Creative 404 page with paragliding theme
- "Looks like this paraglider got lost in the clouds"
- Animated clouds/mountains
- "Fly Back Home" button

---

## PHASE 4: GLOBAL COMPONENTS

### Navigation
- Sticky top navbar with blur backdrop on scroll
- Logo: "Bir Billing" with mountain icon
- Links: Home, Paragliding, Treks, Stay, Dine, Explore, Plan, Culture, Map
- Dark/Light toggle
- Search button → opens command palette (cmdk is already installed)
- Mobile: hamburger → full-screen slide-in menu with animated links

### Footer
- 4 columns: About | Explore | Resources | Contact
- Newsletter subscribe
- Social links
- Quick stats
- "Made with ❤️ in the Himalayas"

### Scroll Animations
Create a custom `useScrollAnimation` hook using Intersection Observer:
- Fade-in-up for cards as they enter viewport
- Staggered animation for grids (each card delays slightly)
- Parallax for hero images
- Counter animation for stats (numbers count up when visible)
- Progress bar for page scroll position (thin line at top)

### Image Handling
- Use Unsplash images via direct URL for all hero images and cards
- Use relevant keywords: "paragliding india", "himalayan mountains", "tibetan monastery interior", "mountain cafe cozy", "camping himalaya", "tea garden india", "waterfall forest", etc.
- Apply consistent aspect ratios (16:9 for heroes, 4:3 for cards, 1:1 for avatars)
- Add loading skeleton shimmer effect while images load

---

## PHASE 5: EXECUTION ORDER

Execute in this exact order:

1. **Content Data** — Create `src/data/birBillingContent.ts` with ALL data above. Update `src/data/siteData.ts`.
2. **Design System** — Update `tailwind.config.ts`, `src/index.css`, `index.html` (fonts)
3. **Global Components** — Rebuild `Navigation.tsx`, `Footer.tsx`, create `useScrollAnimation` hook
4. **Homepage** — Rebuild `Index.tsx` and all section components
5. **Paragliding Page** — New page
6. **Treks Pages** — Rebuild list + detail
7. **Accommodations Pages** — Rebuild list + detail
8. **Cafes Pages** — Rebuild list + detail
9. **Activities Page** — Rebuild
10. **Explore/Destinations** — Rebuild list + detail
11. **Plan Your Trip** — New page
12. **Culture & Food** — New page
13. **Map Page** — Rebuild with real markers
14. **Articles/Blog** — Rebuild list + detail
15. **Community** — Polish the placeholder
16. **404 Page** — Creative redesign
17. **Router Update** — Add new routes in `App.tsx`
18. **Dark Mode Polish** — Verify every page in dark mode
19. **Mobile Responsiveness** — Test and fix all breakpoints
20. **Performance** — Lazy load routes, optimize images, check bundle

---

## PHASE 6: QUALITY CHECKLIST

Before you consider the build complete, verify:

- [ ] Every page has real, comprehensive content — no Lorem Ipsum, no "coming soon" (except Community chat)
- [ ] Every page looks stunning in BOTH light and dark mode
- [ ] Navigation works — every link goes to the right page
- [ ] Mobile responsive — every page looks great on 375px, 768px, 1024px, 1440px
- [ ] Scroll animations work smoothly (no jank)
- [ ] All images load (use Unsplash URLs)
- [ ] Cards have hover effects (scale, shadow, image zoom)
- [ ] Stats animate/count up when scrolled into view
- [ ] Filter bars work on listing pages
- [ ] Detail pages have "Back" navigation
- [ ] 404 page is creative and on-theme
- [ ] Footer has all links
- [ ] The overall experience feels like a premium tourism website, not a developer demo

---

## FINAL INSTRUCTION

Build this website like your career depends on it. Every pixel matters. Every animation should feel intentional. Every page should make someone want to book a flight to Bir Billing. This is not a coding exercise — this is a tourism product that real people will use to plan their Himalayan adventure.

**Start now. Build everything. No shortcuts.**
