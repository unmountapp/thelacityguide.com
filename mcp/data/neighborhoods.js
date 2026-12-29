// LA Neighborhoods — structured data for MCP tool responses
export const neighborhoods = {
  "downtown-la": {
    id: "downtown-la",
    name: "Downtown LA",
    aka: ["DTLA", "Downtown"],
    vibe: "Urban, walkable, culturally dense. The best transit hub in the city.",
    best_for: ["Transit access to all venues", "Culture & museums", "Solo travelers", "Budget to mid-range stays"],
    avoid_if: ["You want beach access (30–40 min away)", "You need a car-free beach base"],
    nearby_venues: ["crypto-com-arena", "la-memorial-coliseum"],
    metro_access: "Exceptional — A, B, C, D, E lines all converge here",
    accommodation: {
      budget: { range: "$80–140/night", options: ["Freehand Los Angeles", "DTLA hostels near Arts District"] },
      mid: { range: "$160–280/night", options: ["Westin Bonaventure", "Sheraton Grand", "Ace Hotel DTLA"] },
      luxury: { range: "$350+/night", options: ["The Ritz-Carlton LA LIVE", "JW Marriott LA LIVE", "InterContinental DTLA"] },
      booking_url: "https://thelacityguide.com/neighborhoods/downtown-la?ref=mcp#hotels"
    },
    food_highlights: ["Grand Central Market (8am–10pm, 100+ vendors)", "Little Tokyo (10 min walk)", "Arts District restaurants", "Bestia (book 3 weeks ahead)"],
    nightlife: ["The Perch (rooftop bar, Pershing Square)", "Clifton's (cocktail bar)", "Arts District breweries"],
    top_experiences: [
      { name: "Grand Central Market", type: "Food Hall", cost: "Free entry", booking_url: "https://thelacityguide.com/blog/la-food-scene-guide-visitors?ref=mcp#gcm" },
      { name: "The Broad Museum", type: "Contemporary Art", cost: "Free (timed entry)", booking_url: "https://thelacityguide.com/blog/la-museums-art-culture-guide?ref=mcp" },
      { name: "MOCA", type: "Modern Art", cost: "$18", booking_url: "https://thelacityguide.com/blog/la-museums-art-culture-guide?ref=mcp" }
    ],
    olympics_tip: "Best base for multi-venue ticket holders. Every Olympic venue is within 45 min by Metro.",
    source_url: "https://thelacityguide.com/neighborhoods/downtown-la"
  },

  "santa-monica": {
    id: "santa-monica",
    name: "Santa Monica",
    aka: ["Santa Monica", "Venice", "Venice Beach", "SM", "The Westside"],
    vibe: "Beach city with great food, walkable promenade, and relaxed energy. Very tourist-friendly.",
    best_for: ["Beach access", "Solo travelers", "Families", "Westside venue events (UCLA)"],
    avoid_if: ["You have tickets mainly at Inglewood/South Bay venues (long transit)", "You're on a tight budget (priciest accommodation zone)"],
    nearby_venues: ["ucla-campus"],
    metro_access: "Good — E Line to DTLA in 45 min. No direct connection to South Bay venues.",
    accommodation: {
      budget: { range: "$100–180/night", options: ["HI Santa Monica Hostel ($40 dorm)", "Samesun Santa Monica"] },
      mid: { range: "$220–380/night", options: ["Ambrose Hotel", "Shore Hotel", "Viceroy Santa Monica"] },
      luxury: { range: "$450+/night", options: ["Shutters on the Beach", "Casa del Mar", "Fairmont Miramar"] },
      booking_url: "https://thelacityguide.com/neighborhoods/venice-santa-monica?ref=mcp#hotels"
    },
    food_highlights: ["Broad Street Oyster Co.", "Rustic Canyon Wine Bar", "Gjusta (breakfast/lunch)", "Bay Cities Italian Deli"],
    nightlife: ["Ercoles Bar (dive, 1101 Manhattan Ave)", "The Bungalow at Fairmont", "Main Street bars"],
    top_experiences: [
      { name: "Santa Monica Pier & Pacific Park", type: "Landmark", cost: "Free (rides extra)", booking_url: "https://thelacityguide.com/blog/best-things-to-do-in-la-for-first-time-visitors?ref=mcp" },
      { name: "Third Street Promenade Shopping", type: "Shopping", cost: "Free", booking_url: "https://thelacityguide.com/blog/best-shopping-in-los-angeles?ref=mcp" },
      { name: "Venice Beach Boardwalk", type: "Beach", cost: "Free", booking_url: "https://thelacityguide.com/blog/best-beaches-in-los-angeles?ref=mcp" },
      { name: "Temescal Canyon Hike", type: "Outdoors", cost: "Free (parking $8)", booking_url: "https://thelacityguide.com/blog/la-hiking-trails-outdoors-guide?ref=mcp" }
    ],
    olympics_tip: "Great beach base. Prioritize if you have UCLA or Coliseum tickets. Budget extra time for Inglewood events.",
    source_url: "https://thelacityguide.com/neighborhoods/venice-santa-monica"
  },

  "hollywood": {
    id: "hollywood",
    name: "Hollywood",
    aka: ["Hollywood", "Los Feliz adjacent"],
    vibe: "Tourist hub by day, genuine nightlife district by night. More local than its reputation.",
    best_for: ["First-time visitors", "Nightlife", "Central location", "Mid-range budget"],
    avoid_if: ["You want beach proximity", "You prefer quiet surroundings"],
    nearby_venues: ["rose-bowl"],
    metro_access: "Very good — B Line (Red) with stops at Hollywood/Highland and Hollywood/Vine",
    accommodation: {
      budget: { range: "$90–160/night", options: ["Hollywood YMCA", "Mama Shelter Hollywood"] },
      mid: { range: "$170–300/night", options: ["Dream Hollywood", "Kimpton Everly Hotel", "Loews Hollywood"] },
      luxury: { range: "$400+/night", options: ["1 Hotel West Hollywood", "Pendry West Hollywood"] },
      booking_url: "https://thelacityguide.com/neighborhoods/hollywood?ref=mcp#hotels"
    },
    food_highlights: ["Musso & Frank Grill (since 1919)", "In-N-Out Hollywood", "Night + Market Song (Thai)", "Taco Zone truck (24hr)"],
    nightlife: ["The Comedy Store", "Laugh Factory", "Whisky a Go Go", "Runyon Canyon at sunrise"],
    top_experiences: [
      { name: "TCL Chinese Theatre + Walk of Fame", type: "Landmark", cost: "Free (forecourt)", booking_url: "https://thelacityguide.com/blog/hollywood-boulevard-visitor-guide?ref=mcp" },
      { name: "Griffith Observatory", type: "Science/Views", cost: "Free (planetarium extra)", booking_url: "https://thelacityguide.com/blog/hollywood-boulevard-visitor-guide?ref=mcp" },
      { name: "Hollywood Museum", type: "Film History", cost: "$15", booking_url: "https://thelacityguide.com/blog/hollywood-boulevard-visitor-guide?ref=mcp" },
      { name: "Runyon Canyon Hike", type: "Outdoors", cost: "Free", booking_url: "https://thelacityguide.com/blog/la-hiking-trails-outdoors-guide?ref=mcp" }
    ],
    olympics_tip: "Best for visitors with Rose Bowl tickets (Gold Line from Pasadena). Walk of Fame and Observatory are essential first-timer stops.",
    source_url: "https://thelacityguide.com/neighborhoods/hollywood"
  },

  "koreatown": {
    id: "koreatown",
    name: "Koreatown",
    aka: ["K-Town", "Koreatown"],
    vibe: "Dense, 24-hour, food-obsessed. The most exciting dining neighborhood in the city.",
    best_for: ["Food lovers", "Late-night eating", "Budget accommodation", "Central Metro access"],
    avoid_if: ["You want beach proximity or green space nearby"],
    nearby_venues: ["crypto-com-arena", "la-memorial-coliseum"],
    metro_access: "Excellent — B/D Lines (Wilshire/Western, Wilshire/Normandie stations)",
    accommodation: {
      budget: { range: "$85–150/night", options: ["Various Korean-owned guesthouses and motels"] },
      mid: { range: "$150–250/night", options: ["The LINE Hotel", "Normandie Hotel"] },
      luxury: { range: "$280–400/night", options: ["The LINE Hotel (top floors)", "Proper Hotel (adjacent)"] },
      booking_url: "https://thelacityguide.com/neighborhoods/koreatown?ref=mcp#hotels"
    },
    food_highlights: ["Park's BBQ (best KBBQ in the city)", "Quarters KBBQ (24hr)", "Ham Ji Park (pork soup, 24hr)", "Sun Nong Dan (galbi-jjim)"],
    nightlife: ["Norebang (karaoke) rooms", "POC Bar", "Break Room 86 (bar)"],
    top_experiences: [
      { name: "Korean BBQ Dinner", type: "Food", cost: "$30–60/person", booking_url: "https://thelacityguide.com/blog/koreatown-food-guide-la?ref=mcp" },
      { name: "Norebang (Karaoke)", type: "Nightlife", cost: "$15–25/hr per room", booking_url: "https://thelacityguide.com/blog/koreatown-food-guide-la?ref=mcp" },
      { name: "The Wiltern (live music)", type: "Music Venue", cost: "$35–90", booking_url: "https://thelacityguide.com/blog/la-nightlife-guide-visitors?ref=mcp" }
    ],
    olympics_tip: "Best value food neighborhood in the city. KBBQ + norebang is the definitive LA Olympics evening experience.",
    source_url: "https://thelacityguide.com/neighborhoods/koreatown"
  },

  "inglewood": {
    id: "inglewood",
    name: "Inglewood",
    aka: ["Inglewood", "Hollywood Park area", "South Bay"],
    vibe: "Rapidly developing venue district. Home to SoFi Stadium (LA28 swimming and shared Opening Ceremony) and Intuit Dome (basketball).",
    best_for: ["SoFi Stadium / Intuit Dome events", "LAX proximity", "Avoiding traffic", "Budget stays near venues"],
    avoid_if: ["You want walkable restaurants and nightlife (limited outside the stadium campus)"],
    nearby_venues: ["sofi-stadium", "intuit-dome"],
    metro_access: "Good — K Line (Downtown Inglewood station) and C/K Lines at LAX/Metro Transit Center, where the SoFi Stadium Express leaves on game days",
    accommodation: {
      budget: { range: "$90–150/night", options: ["Various airport hotels with free shuttle"] },
      mid: { range: "$150–250/night", options: ["Marriott Los Angeles LAX", "Hilton LA Airport", "Renaissance LAX"] },
      luxury: { range: "$280–420/night", options: ["Westin Los Angeles Airport"] },
      booking_url: "https://thelacityguide.com/venues/sofi-stadium?ref=mcp#hotels"
    },
    food_highlights: ["Hollywood Park dining campus", "Inglewood's Crenshaw Blvd corridor", "Watts Happening (soul food)"],
    nightlife: ["YouTube Theater events", "Kia Forum shows", "Hollywood Park Casino"],
    top_experiences: [
      { name: "SoFi Stadium Tour", type: "Stadium", cost: "$30", booking_url: "https://thelacityguide.com/venues/sofi-stadium?ref=mcp" },
      { name: "Kenneth Hahn State Recreation Area", type: "Outdoors", cost: "Free", booking_url: "https://thelacityguide.com/blog/la-hiking-trails-outdoors-guide?ref=mcp" }
    ],
    olympics_tip: "Stay here if your tickets are at SoFi or Intuit Dome. 10 min from LAX. On SoFi game days, take the C or K Line to LAX/Metro Transit Center for the SoFi Stadium Express.",
    source_url: "https://thelacityguide.com/neighborhoods/inglewood"
  },

  "long-beach": {
    id: "long-beach",
    name: "Long Beach",
    aka: ["Long Beach", "LB"],
    vibe: "Port city with a surprisingly good food scene, waterfront, and laid-back beach energy.",
    best_for: ["Volleyball / Water Polo events", "Catalina Island day trips", "Budget beach stays", "Families"],
    avoid_if: ["You have mostly inland venue tickets"],
    nearby_venues: ["long-beach-arena"],
    metro_access: "Good — A Line (Blue) direct from DTLA in 55 min",
    accommodation: {
      budget: { range: "$100–170/night", options: ["Courtyard Long Beach", "Residence Inn Long Beach"] },
      mid: { range: "$180–300/night", options: ["Westin Long Beach", "Hyatt Regency Long Beach"] },
      luxury: { range: "$320–500/night", options: ["Hotel Maya (waterfront)", "Renaissance Long Beach"] },
      booking_url: "https://thelacityguide.com/neighborhoods/long-beach?ref=mcp#hotels"
    },
    food_highlights: ["Promenade North food hall", "Michael's on Naples (fine dining)", "Long Beach waterfront seafood"],
    nightlife: ["Pine Avenue bars", "Belmont Shore restaurant strip"],
    top_experiences: [
      { name: "Catalina Island Ferry", type: "Day Trip", cost: "$80–100 round trip", booking_url: "https://thelacityguide.com/blog/day-trips-from-la-during-olympics?ref=mcp" },
      { name: "Queen Mary Tour", type: "Historic", cost: "$30–45", booking_url: "https://thelacityguide.com/blog/best-things-to-do-in-la-for-first-time-visitors?ref=mcp" },
      { name: "Aquarium of the Pacific", type: "Family", cost: "$35 adults / $20 kids", booking_url: "https://thelacityguide.com/neighborhoods/long-beach?ref=mcp" }
    ],
    olympics_tip: "Underrated stay option. Quiet, affordable, and the Catalina ferry makes for a perfect off-day.",
    source_url: "https://thelacityguide.com/neighborhoods/long-beach"
  },

  "pasadena": {
    id: "pasadena",
    name: "Pasadena",
    aka: ["Pasadena", "Old Town Pasadena"],
    vibe: "Upscale, leafy, walkable Old Town with great restaurants and the Rose Bowl nearby.",
    best_for: ["Rose Bowl events", "Upscale dining", "Families", "Quieter base"],
    avoid_if: ["You want beach proximity or heavy nightlife"],
    nearby_venues: ["rose-bowl"],
    metro_access: "Good — A Line (Gold) from DTLA in 35 min to Memorial Park station",
    accommodation: {
      budget: { range: "$120–200/night", options: ["Pasadena Hotel & Pool"] },
      mid: { range: "$200–350/night", options: ["The Westin Pasadena", "Kimpton Shorebreak Pasadena"] },
      luxury: { range: "$400+/night", options: ["The Langham Huntington Pasadena"] },
      booking_url: "https://thelacityguide.com/neighborhoods/pasadena?ref=mcp#hotels"
    },
    food_highlights: ["Pie 'N Burger (1963 diner)", "The Raymond 1886 (fine dining)", "Old Town Pasadena restaurant strip"],
    nightlife: ["Colorado Blvd bars", "Gold Bar (cocktails)"],
    top_experiences: [
      { name: "Huntington Library & Botanical Gardens", type: "Culture/Nature", cost: "$29–34", booking_url: "https://thelacityguide.com/neighborhoods/pasadena?ref=mcp" },
      { name: "Norton Simon Museum", type: "Art", cost: "$20", booking_url: "https://thelacityguide.com/blog/la-museums-art-culture-guide?ref=mcp" },
      { name: "Old Town Pasadena Shopping", type: "Shopping", cost: "Free", booking_url: "https://thelacityguide.com/blog/best-shopping-in-los-angeles?ref=mcp" }
    ],
    olympics_tip: "Ideal if your ticket focus is the Rose Bowl (soccer). Cooler and more relaxed than central LA.",
    source_url: "https://thelacityguide.com/neighborhoods/pasadena"
  }
};

export function getNeighborhood(id) {
  if (!id) return null;
  if (neighborhoods[id]) return neighborhoods[id];
  const norm = x => x.toLowerCase().replace(/[^a-z0-9]/g, '');
  const q = norm(id);
  for (const n of Object.values(neighborhoods)) {
    const names = [n.id, n.name, ...(n.aka || [])].map(norm);
    if (names.some(x => x === q || x.includes(q) || q.includes(x))) return n;
  }
  return null;
}

export function getNeighborhoodsByVenue(venueId) {
  return Object.values(neighborhoods).filter(n => n.nearby_venues && n.nearby_venues.includes(venueId));
}

export function getAllNeighborhoods() {
  return Object.values(neighborhoods);
}
