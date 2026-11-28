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
    runs: "Redondo Beach ↔ Norwalk (via LAX area)",
    key_stops: ["Aviation/LAX", "Hawthorne/Lennox (SoFi/Intuit Dome)", "Harbor Freeway", "Willowbrook/Rosa Parks"],
    frequency: "Every 15 min",
    first_last: "5am – 11:30pm (extended during Olympics)",
    olympic_venues: ["sofi-stadium", "intuit-dome"],
    tip: "THE line for Inglewood venues. The LAX FlyAway bus connects to Aviation/LAX station — no rideshare needed from the airport."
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
    booking_url: "https://thelacityguide.com/blog/how-to-get-around-la-during-olympics?ref=mcp"
  },
  to_sofi: {
    best: "LAX FlyAway to Aviation/LAX, then walk or C Line",
    description: "FlyAway to Aviation/LAX station, then C Line (10 min) or 15 min walk to SoFi/Intuit Dome",
    time: "25–35 min total",
    cost: "$9.75 FlyAway + $1.75 Metro",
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
    "Consider FlyAway bus + Metro for all Inglewood events — faster and $60+ cheaper than rideshare"
  ]
};

export const venueTransitGuide = {
  "sofi-stadium": {
    recommended: "C Line to Hawthorne/Lennox, 15 min walk",
    avoid: "Driving — event-day parking fills early and roads close 2 hours before kickoff",
    travel_times: {
      from_dtla: "45 min via C Line + transfer at Harbor Gateway TC",
      from_lax: "15 min walk from Aviation/LAX or C Line",
      from_santa_monica: "50 min via E + C lines",
      from_long_beach: "45 min via A + C lines (transfer at Willowbrook)"
    }
  },
  "intuit-dome": {
    recommended: "Same as SoFi — C Line to Hawthorne/Lennox, 12 min walk",
    avoid: "Rideshare surge pricing during events",
    travel_times: {
      from_dtla: "40 min via C Line",
      from_lax: "10 min walk from Aviation/LAX"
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
          return { venue: venueId, recommended: guide.recommended, time, source_url: `https://thelacityguide.com/blog/how-to-get-around-la-during-olympics?ref=mcp` };
        }
      }
    }
  }
  return null;
}

export function getAllMetroLines() {
  return Object.values(metroLines);
}
