// LA Transport — Metro lines, LAX routes, rideshare, and Olympic transit info
export const metroLines = {
  "A": {
    id: "A",
    name: "A Line (Blue)",
    color: "#0072BC",
    runs: "Downtown LA ↔ Long Beach",
    key_stops: ["7th St/Metro Center (DTLA)", "Expo/Vermont", "Willowbrook/Rosa Parks", "Long Beach Downtown"],
    frequency: "Every 12 min peak, 20 min off-peak",
    first_last: "4:40am – midnight (extended during Olympics)",
    olympic_venues: ["long-beach-arena"],
    tip: "Takes you directly from DTLA to Long Beach Arena for volleyball. No transfers needed."
  },
  "B": {
    id: "B",
    name: "B Line (Red)",
    color: "#E32119",
    runs: "North Hollywood ↔ Union Station (subway)",
    key_stops: ["North Hollywood", "Universal City", "Hollywood/Highland", "Hollywood/Vine", "Wilshire/Vermont", "7th St/Metro Center", "Union Station"],
    frequency: "Every 10 min peak, 20 min off-peak",
    first_last: "4:30am – 12:30am (extended during Olympics)",
    olympic_venues: [],
    tip: "Best way into Hollywood from DTLA. Fast subway — not affected by traffic."
  },
  "C": {
    id: "C",
    name: "C Line (Green)",
    color: "#00A650",
    runs: "Norwalk ↔ LAX/Metro Transit Center",
    key_stops: ["LAX/Metro Transit Center", "Aviation/Imperial", "Harbor Freeway", "Willowbrook/Rosa Parks", "Norwalk"],
    frequency: "Every 15 min",
    first_last: "5am – 11:30pm (extended during Olympics)",
    olympic_venues: ["sofi-stadium"],
    tip: "Ends at LAX/Metro Transit Center, where Metro's free SoFi Stadium Express leaves from Bus Bay 8 on Rams, Chargers and Super Bowl game days. Transfer from the A Line at Willowbrook/Rosa Parks."
  },
  "K": {
    id: "K",
    name: "K Line (Crenshaw)",
    color: "#E56DB1",
    runs: "Expo/Crenshaw ↔ Redondo Beach (via LAX/Metro Transit Center)",
    key_stops: ["Expo/Crenshaw", "Downtown Inglewood", "Westchester/Veterans", "LAX/Metro Transit Center", "Aviation/Century", "Redondo Beach"],
    frequency: "Check metro.net",
    first_last: "Check metro.net (extended service expected during Olympics)",
    olympic_venues: ["sofi-stadium", "intuit-dome"],
    tip: "The line for Inglewood venues. Ride to LAX/Metro Transit Center for the SoFi Stadium Express on game days; Downtown Inglewood station is about 1.5 mi from SoFi and Intuit Dome. Change from the E Line at Expo/Crenshaw."
  },
  "D": {
    id: "D",
    name: "D Line (Purple)",
    color: "#7B2D8B",
    runs: "Wilshire corridor (subway, expanding to UCLA by 2028)",
    key_stops: ["Union Station", "Wilshire/Vermont", "Wilshire/Western", "Wilshire/La Cienega", "Wilshire/Rodeo (Beverly Hills)", "Century City/Constellation"],
    frequency: "Every 10 min peak",
    first_last: "4:30am – 1am (extended during Olympics)",
    olympic_venues: [],
    tip: "The D Line extension to UCLA (Westwood) is confirmed to open before the 2028 Games — will serve the UCLA venue cluster."
  },
  "E": {
    id: "E",
    name: "E Line (Expo)",
    color: "#F9A825",
    runs: "DTLA ↔ Santa Monica (light rail)",
    key_stops: ["7th St/Metro Center (DTLA)", "Expo/Vermont (Coliseum)", "Culver City", "17th St/SMC", "Downtown Santa Monica"],
    frequency: "Every 12 min peak",
    first_last: "5am – midnight (extended during Olympics)",
    olympic_venues: ["la-memorial-coliseum"],
    tip: "Runs the entire Westside corridor. Best way to get between Santa Monica and DTLA. Stops near the Coliseum."
  },
  "A-Gold": {
    id: "A-Gold",
    name: "A Line (Gold) — Pasadena",
    color: "#F5A623",
    runs: "East LA ↔ Azusa (via DTLA and Pasadena)",
    key_stops: ["Union Station", "Memorial Park (Old Town Pasadena)", "Sierra Madre Villa", "Irwindale"],
    frequency: "Every 12 min peak",
    first_last: "5am – midnight",
    olympic_venues: ["rose-bowl"],
    tip: "Get off at Memorial Park for the Olympic shuttle to the Rose Bowl. Don't try to Uber — roads close on event days."
  }
};

export const laxRoutes = {
  to_downtown: {
    best: "FlyAway Bus",
    description: "LAX FlyAway bus to Union Station (DTLA) — $9.75 one way",
    time: "35–50 min depending on traffic",
    frequency: "Every 30 min, 24/7",
    booking_url: "https://thelacityguide.com/blog/how-to-get-around-la?ref=mcp"
  },
  to_sofi: {
    best: "Free LAX shuttle to LAX/Metro Transit Center, then the SoFi Stadium Express",
    description: "From the terminals, take LAX's free shuttle (signed Metro Connector; the LAX People Mover replaces it once open) to LAX/Metro Transit Center. On Rams, Chargers and Super Bowl game days, board Metro's free SoFi Stadium Express at Bus Bay 8, every 10 min or less from 3 hours before kickoff. Other days: Metro bus or rideshare (about 3 mi).",
    cost: "Free (airport shuttle and SoFi Stadium Express); $1.75 Metro fare only if you ride a train or bus first",
    source: "https://www.metro.net/riding/sofi-stadium/",
    booking_url: "https://thelacityguide.com/venues/sofi-stadium?ref=mcp"
  },
  to_santa_monica: {
    best: "LAX FlyAway to Union Station, E Line to Santa Monica",
    description: "FlyAway to Union Station ($9.75), E Line to Downtown Santa Monica (45 min)",
    time: "90 min total",
    alternative: "Rideshare $45–65, avoid peak hours"
  },
  rideshare_tips: [
    "Olympic surge pricing will be extreme — budget 2–3x normal rates during peak event times",
    "Use the LAX-it lot rideshare pickup zone (not Terminal 1–8 direct pickup)",
    "Lyft tends to be 10–20% cheaper than Uber at LAX",
    "For SoFi game days, the free LAX shuttle + SoFi Stadium Express beats rideshare surge pricing"
  ]
};

export const venueTransitGuide = {
  "sofi-stadium": {
    recommended: "C or K Line to LAX/Metro Transit Center, then Metro's free SoFi Stadium Express from Bus Bay 8 (Rams, Chargers and Super Bowl game days; every 10 min or less from 3 hours before kickoff). Walking backup: K Line to Downtown Inglewood, about 1.5 mi.",
    avoid: "Driving — event-day parking fills early and roads close 2 hours before kickoff",
    travel_times: {
      from_dtla: "E Line to Expo/Crenshaw, K Line to LAX/Metro Transit Center, then the SoFi Stadium Express",
      from_lax: "Free LAX shuttle to LAX/Metro Transit Center, then the SoFi Stadium Express",
      from_santa_monica: "E Line to Expo/Crenshaw, K Line to LAX/Metro Transit Center, then the SoFi Stadium Express",
      from_long_beach: "A Line to Willowbrook/Rosa Parks, C Line to LAX/Metro Transit Center, then the SoFi Stadium Express"
    },
    games_note: "Metro's SoFi Stadium Express is published for NFL games. LA28 and Metro will announce Olympic service closer to 2028.",
    source: "https://www.metro.net/riding/sofi-stadium/"
  },
  "intuit-dome": {
    recommended: "K Line to Downtown Inglewood, about 1.5 mi; walk or rideshare. Games-time service to be announced (check metro.net)",
    avoid: "Rideshare surge pricing during events",
    travel_times: {
      from_dtla: "E Line to Expo/Crenshaw, then K Line to Downtown Inglewood",
      from_lax: "Free LAX shuttle to LAX/Metro Transit Center, then K Line to Downtown Inglewood"
    }
  },
  "crypto-com-arena": {
    recommended: "Walk from any DTLA hotel, or A/E Line to Pico station",
    avoid: "Nothing specific — most central venue",
    travel_times: {
      from_dtla: "5 min walk",
      from_santa_monica: "35 min via E Line",
      from_lax: "25 min Uber or 45 min via C + A lines"
    }
  },
  "la-memorial-coliseum": {
    recommended: "E Line to Expo/Vermont, 10 min walk",
    travel_times: {
      from_dtla: "15 min via E Line",
      from_santa_monica: "35 min via E Line",
      from_lax: "25 min rideshare or E Line via DTLA transfer"
    }
  },
  "rose-bowl": {
    recommended: "A Line (Gold) to Memorial Park, then Olympic shuttle",
    avoid: "Driving — extremely limited parking, roads close on event days",
    travel_times: {
      from_dtla: "35 min A Line + 15 min shuttle = 50 min total",
      from_hollywood: "55 min via B Line + transfer to A Line",
      from_santa_monica: "75 min via E + A lines"
    }
  },
  "long-beach-arena": {
    recommended: "A Line (Blue) to Long Beach Downtown, 10 min walk",
    travel_times: {
      from_dtla: "55 min via A Line direct",
      from_lax: "25 min rideshare or A Line via transfer"
    }
  },
  "ucla-campus": {
    recommended: "Big Blue Bus from Westwood/VA Hospital station (E Line), or Uber from Westside",
    note: "D Line extension to UCLA Westwood opens before 2028 — will be the fastest option",
    travel_times: {
      from_santa_monica: "15 min drive or Big Blue Bus line 1",
      from_dtla: "30–45 min drive or E Line + bus transfer"
    }
  }
};

export const rideshareGuide = {
  apps: ["Uber", "Lyft"],
  olympic_warnings: [
    "Event surge pricing will be 2–4x normal rates immediately after major events end",
    "Wait times of 20–45 min are common at venue exits when 70,000+ fans leave at once",
    "Pre-book if the app allows it; leave before the final whistle to beat the rush",
    "Pool/Share options may not be available during Olympic surge periods"
  ],
  base_estimates: {
    lax_to_downtown: "$28–40 (normal) → $60–90 (event surge)",
    lax_to_santa_monica: "$35–50 (normal) → $70–100 (event surge)",
    downtown_to_sofi: "$22–35 (normal) → $55–80 (event surge)",
    downtown_to_rose_bowl: "$35–50 (normal) → $65–95 (event surge)"
  },
  tip: "The LAX FlyAway bus + Metro combo saves $40–80 per trip vs rideshare to Inglewood venues."
};

export function getTransitFromTo(from, to) {
  const fromLower = from.toLowerCase();
  const toLower = to.toLowerCase();

  // Try to match venue transit guide
  for (const [venueId, guide] of Object.entries(venueTransitGuide)) {
    if (toLower.includes(venueId.replace(/-/g, ' ')) || venueId.includes(toLower.replace(/\s+/g, '-'))) {
      const times = guide.travel_times;
      for (const [origin, time] of Object.entries(times || {})) {
        if (fromLower.includes(origin.replace('from_', '').replace(/_/g, ' '))) {
          return { venue: venueId, recommended: guide.recommended, time, source_url: `https://thelacityguide.com/blog/how-to-get-around-la?ref=mcp` };
        }
      }
    }
  }
  return null;
}

export function getAllMetroLines() {
  return Object.values(metroLines);
}
