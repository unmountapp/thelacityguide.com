// LA28 Olympic Venues — structured data for MCP tool responses
export const venues = {
  "sofi-stadium": {
    id: "sofi-stadium",
    name: "SoFi Stadium",
    aka: ["SoFi", "Hollywood Park"],
    sports: ["Swimming", "Opening Ceremony (shared with the Coliseum)"],
    address: "1001 Stadium Dr, Inglewood, CA 90301",
    capacity: 70240,
    zone: "Inglewood / South Bay",
    coordinates: { lat: 33.9535, lng: -118.3392 },
    transport: {
      metro: { line: "C or K Line", station: "LAX/Metro Transit Center", walk: "Free SoFi Stadium Express from Bus Bay 8 on Rams, Chargers and Super Bowl game days (confirm at metro.net). Walking backup: Downtown Inglewood station, about 1.5 mi." },
      lax: { drive: "10 min", rideshare_est: "$12–18" },
      downtown_la: { metro: "E Line to Expo/Crenshaw, then K Line to LAX/Metro Transit Center for the SoFi Stadium Express", rideshare_est: "$28–40" },
      santa_monica: { metro: "E Line to Expo/Crenshaw, then K Line to LAX/Metro Transit Center for the SoFi Stadium Express", rideshare_est: "$30–45" },
      parking: "Limited event parking $40–60. Use Metro."
    },
    nearby: {
      hotels: [
        { name: "Marriott Los Angeles LAX", stars: 4, distance: "LAX hotel area, a short drive", booking_url: "https://thelacityguide.com/venues/sofi-stadium.html?ref=mcp#hotels" },
        { name: "Hilton Los Angeles Airport", stars: 4, distance: "LAX hotel area, a short drive", booking_url: "https://thelacityguide.com/venues/sofi-stadium.html?ref=mcp#hotels" },
        { name: "Renaissance Los Angeles Airport Hotel", stars: 4, distance: "LAX hotel area, a short drive", booking_url: "https://thelacityguide.com/venues/sofi-stadium.html?ref=mcp#hotels" }
      ],
      food: ["In-N-Out Burger (10 min)", "Inglewood Park Casino dining (5 min)", "Crenshaw Blvd restaurant corridor (15 min)"],
      experiences: ["YouTube Theater (adjacent)", "Kia Forum (10 min walk)", "Hollywood Park Casino"]
    },
    tips: [
      "On game days take Metro to LAX/Metro Transit Center and the free SoFi Stadium Express — rideshare surges sharply after big events",
      "Gates open 90 min before events. Arrive early for best transit connection timing.",
      "SoFi has a fixed translucent canopy roof with open sides — dress for summer heat"
    ],
    source_url: "https://thelacityguide.com/venues/sofi-stadium.html"
  },

  "la-memorial-coliseum": {
    id: "la-memorial-coliseum",
    name: "LA Memorial Coliseum",
    aka: ["The Coliseum", "USC Coliseum"],
    sports: ["Athletics (Track & Field)", "Opening and Closing Ceremonies"],
    address: "3911 S Figueroa St, Los Angeles, CA 90037",
    capacity: 77500,
    zone: "Exposition Park / South LA",
    coordinates: { lat: 34.0141, lng: -118.2879 },
    transport: {
      metro: { line: "E Line (Expo)", station: "Expo/Vermont", walk: "10 min" },
      lax: { drive: "25 min", rideshare_est: "$22–35" },
      downtown_la: { metro: "15 min via E Line", rideshare_est: "$12–18" },
      santa_monica: { metro: "35 min via E Line", rideshare_est: "$28–38" },
      parking: "Expo Park structures, $25–40 event day"
    },
    nearby: {
      hotels: [
        { name: "Courtyard LA L.A. LIVE", stars: 3, note: "DTLA, 15 min by Metro", booking_url: "https://thelacityguide.com/blog/la28-venue-guide?ref=mcp#hotels" },
        { name: "Figueroa Hotel", stars: 3, walk: "12 min", booking_url: "https://thelacityguide.com/blog/la28-venue-guide?ref=mcp#hotels" }
      ],
      food: ["Grand Central Market (15 min by Metro)", "USC Village dining (5 min)", "Chano's Drive-In (10 min)"],
      experiences: ["California Science Center (Space Shuttle Endeavour, free — adjacent)", "Natural History Museum (adjacent)", "IMAX at Science Center"]
    },
    tips: [
      "Combined with Exposition Park museums — plan 3–4 hours to see both",
      "The Coliseum hosted the 1932 and 1984 Olympics — there's real history here",
      "E Line runs frequently from Santa Monica to DTLA — no car needed"
    ],
    source_url: "https://thelacityguide.com/blog/la28-venue-guide"
  },

  "crypto-com-arena": {
    id: "crypto-com-arena",
    name: "Crypto.com Arena",
    aka: ["Crypto Arena", "Staples Center"],
    sports: ["Gymnastics (artistic, trampoline)", "Boxing (finals)"],
    address: "1111 S Figueroa St, Los Angeles, CA 90015",
    capacity: 20000,
    zone: "Downtown LA",
    coordinates: { lat: 34.0430, lng: -118.2673 },
    transport: {
      metro: { line: "A/E Lines", station: "Pico", walk: "5 min" },
      lax: { drive: "25 min", rideshare_est: "$22–35" },
      downtown_la: { walk: "Central DTLA location" },
      santa_monica: { metro: "35 min via E Line" },
      parking: "LA LIVE structures, $30–50 event day"
    },
    nearby: {
      hotels: [
        { name: "JW Marriott / The Ritz-Carlton LA LIVE", stars: 5, walk: "2 min", booking_url: "https://thelacityguide.com/venues/crypto-arena?ref=mcp#hotels" },
        { name: "Sheraton Grand Los Angeles", stars: 4, walk: "8 min", booking_url: "https://thelacityguide.com/venues/crypto-arena?ref=mcp#hotels" },
        { name: "Figueroa Hotel", stars: 3, walk: "5 min", booking_url: "https://thelacityguide.com/venues/crypto-arena?ref=mcp#hotels" }
      ],
      food: ["LA LIVE restaurant row (adjacent)", "Grand Central Market (10 min walk)", "Little Tokyo (15 min walk)"],
      experiences: ["Grammy Museum (LA LIVE, 2 min walk)", "Broad Museum (12 min walk)", "MOCA (15 min walk)"]
    },
    tips: [
      "Best-connected venue on the Metro network — A, E, and B lines all within 10 min walk",
      "LA LIVE has 20+ restaurants and bars — arrive early for dinner before events",
      "Walkable to most DTLA hotels — no transit needed if staying downtown"
    ],
    source_url: "https://thelacityguide.com/venues/crypto-arena"
  },

  "rose-bowl": {
    id: "rose-bowl",
    name: "Rose Bowl Stadium",
    aka: ["The Rose Bowl"],
    sports: ["Football (Soccer)"],
    address: "1001 Rose Bowl Dr, Pasadena, CA 91103",
    capacity: 92542,
    zone: "Pasadena",
    coordinates: { lat: 34.1613, lng: -118.1676 },
    transport: {
      metro: { line: "A Line (Gold) to Pasadena, then shuttle", station: "Memorial Park", note: "Event shuttles from Memorial Park station" },
      lax: { drive: "45 min", rideshare_est: "$45–65" },
      downtown_la: { metro: "40 min via A Line + shuttle", rideshare_est: "$35–50" },
      santa_monica: { drive: "45 min", rideshare_est: "$40–60" },
      parking: "On-site parking available, $30–50. Shuttle from Metro recommended."
    },
    nearby: {
      hotels: [
        { name: "Langham Huntington Pasadena", stars: 5, drive: "10 min", booking_url: "https://thelacityguide.com/venues/rose-bowl?ref=mcp#hotels" },
        { name: "Westin Pasadena", stars: 4, drive: "8 min", booking_url: "https://thelacityguide.com/venues/rose-bowl?ref=mcp#hotels" },
        { name: "Kimpton Shorebreak Pasadena", stars: 4, drive: "10 min", booking_url: "https://thelacityguide.com/venues/rose-bowl?ref=mcp#hotels" }
      ],
      food: ["Old Town Pasadena restaurants (15 min drive)", "Fair Oaks Ave dining corridor", "The Raymond 1886 (fine dining, 15 min)"],
      experiences: ["Old Town Pasadena shopping", "Huntington Library & Gardens (20 min)", "Norton Simon Museum (15 min)"]
    },
    tips: [
      "The Rose Bowl Flea Market runs the 2nd Sunday of each month in this parking lot",
      "Pasadena is 10–15°F cooler than coastal LA in July — bring a layer for evening matches",
      "Old Town Pasadena is walkable from the Gold Line and worth exploring pre-match"
    ],
    source_url: "https://thelacityguide.com/venues/rose-bowl"
  },

  "intuit-dome": {
    id: "intuit-dome",
    name: "Intuit Dome",
    aka: ["Clippers Arena"],
    sports: ["Basketball"],
    address: "3900 W Century Blvd, Inglewood, CA 90303",
    capacity: 18000,
    zone: "Inglewood / South Bay",
    coordinates: { lat: 33.9578, lng: -118.3418 },
    transport: {
      metro: { line: "K Line", station: "Downtown Inglewood", walk: "About 1.5 mi; walk or rideshare. Games-time service to be announced (check metro.net)" },
      lax: { drive: "8 min", rideshare_est: "$10–15" },
      downtown_la: { metro: "E Line to Expo/Crenshaw, then K Line", rideshare_est: "$28–40" },
      parking: "Hollywood Park structures, $35–50"
    },
    nearby: {
      hotels: [
        { name: "Marriott Los Angeles LAX", stars: 4, drive: "10 min", booking_url: "https://thelacityguide.com/blog/la28-venue-guide?ref=mcp#hotels" },
        { name: "Renaissance LAX", stars: 4, drive: "12 min", booking_url: "https://thelacityguide.com/blog/la28-venue-guide?ref=mcp#hotels" }
      ],
      food: ["Hollywood Park dining", "SoFi Stadium area food options", "Inglewood restaurant corridor"],
      experiences: ["Adjacent to SoFi Stadium", "YouTube Theater (5 min walk)", "Kia Forum (10 min walk)"]
    },
    tips: [
      "Brand new venue opened 2024 — the most modern arena at the Games",
      "Indoor, fully air-conditioned — the best venue for hot days",
      "Next door to SoFi Stadium — expect crowds on double-event days"
    ],
    source_url: "https://thelacityguide.com/blog/la28-venue-guide"
  },

  "long-beach-arena": {
    id: "long-beach-arena",
    name: "Long Beach Arena",
    aka: ["Long Beach Convention Center Arena"],
    sports: ["Handball"],
    address: "300 E Ocean Blvd, Long Beach, CA 90802",
    capacity: 13000,
    zone: "Long Beach",
    coordinates: { lat: 33.7676, lng: -118.1894 },
    transport: {
      metro: { line: "A Line (Blue) to Downtown Long Beach", station: "1st St / Transit Mall", walk: "10 min" },
      lax: { drive: "25 min", rideshare_est: "$22–32" },
      downtown_la: { metro: "55 min via A Line", rideshare_est: "$35–50" },
      ferry: "Catalina Express ferry terminal adjacent — combine with Catalina day trip"
    },
    nearby: {
      hotels: [
        { name: "Westin Long Beach", stars: 4, walk: "5 min", booking_url: "https://thelacityguide.com/blog/long-beach-la28-olympics-visitor-guide?ref=mcp#hotels" },
        { name: "Hotel Maya Long Beach", stars: 4, walk: "10 min", booking_url: "https://thelacityguide.com/blog/long-beach-la28-olympics-visitor-guide?ref=mcp#hotels" },
        { name: "Hyatt Regency Long Beach", stars: 4, walk: "5 min", booking_url: "https://thelacityguide.com/blog/long-beach-la28-olympics-visitor-guide?ref=mcp#hotels" }
      ],
      food: ["Pine Avenue restaurant corridor", "Long Beach waterfront dining", "Promenade North food hall"],
      experiences: ["Queen Mary (10 min walk)", "Aquarium of the Pacific (15 min walk)", "Catalina Island ferry (adjacent)"]
    },
    tips: [
      "Long Beach has a genuinely great dining and bar scene — worth staying an evening",
      "The Catalina Express ferry departs from right next to the venue — perfect day-trip combo",
      "Sailing events are also held off Long Beach coast — check schedule for concurrent events"
    ],
    source_url: "https://thelacityguide.com/blog/long-beach-la28-olympics-visitor-guide"
  },

  "ucla-campus": {
    id: "ucla-campus",
    name: "UCLA Campus Venues",
    aka: ["UCLA", "Pauley Pavilion", "UCLA Tennis Center", "Drake Stadium"],
    sports: ["Olympic and Paralympic Village (no competition events)"],
    address: "405 Hilgard Ave, Los Angeles, CA 90095",
    capacity: { pauley: 13800, tennis: 7200 },
    zone: "Westside / Westwood",
    coordinates: { lat: 34.0689, lng: -118.4452 },
    transport: {
      metro: { line: "No direct Metro. Big Blue Bus lines 2 and 12 from Westwood/VA Hospital station (E Line)." },
      lax: { drive: "25 min", rideshare_est: "$22–35" },
      downtown_la: { rideshare_est: "$30–45", drive: "30 min" },
      santa_monica: { drive: "15 min", rideshare_est: "$18–25", bus: "Big Blue Bus line 1" }
    },
    nearby: {
      hotels: [
        { name: "Hotel Bel-Air", stars: 5, drive: "10 min", booking_url: "https://thelacityguide.com/blog/la28-venue-guide?ref=mcp#hotels" },
        { name: "W Los Angeles Westwood", stars: 4, walk: "15 min", booking_url: "https://thelacityguide.com/blog/la28-venue-guide?ref=mcp#hotels" },
        { name: "UCLA Guest House", stars: 3, walk: "5 min", booking_url: "https://thelacityguide.com/blog/la28-venue-guide?ref=mcp#hotels" }
      ],
      food: ["Westwood Village restaurants (10 min walk)", "Hammer Museum cafe (15 min)", "In-N-Out Westwood (15 min)"],
      experiences: ["Hammer Museum (always free)", "Getty Center (15 min drive, free)", "Westwood Village cinema"]
    },
    tips: [
      "UCLA campus is beautiful — arrive early to walk the grounds",
      "Westwood Village is a college town with great cheap eats within walking distance",
      "Hammer Museum (on campus edge) is always free and world-class"
    ],
    source_url: "https://thelacityguide.com/blog/la28-venue-guide"
  }
};

export function getVenue(id) {
  // Try exact match first
  if (venues[id]) return venues[id];
  // Try fuzzy name match
  const lower = id.toLowerCase().replace(/[^a-z0-9]/g, '-');
  for (const [key, v] of Object.entries(venues)) {
    if (key.includes(lower) || lower.includes(key)) return v;
    if (v.name.toLowerCase().includes(id.toLowerCase())) return v;
    if (v.aka && v.aka.some(a => a.toLowerCase().includes(id.toLowerCase()))) return v;
  }
  return null;
}

export function getAllVenues() {
  return Object.values(venues);
}
