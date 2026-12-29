// LA28 Itineraries — pre-built day plans for Olympic visitors
export const itineraries = {
  "first-timer-3-day": {
    id: "first-timer-3-day",
    title: "Classic LA: 3 Days for First-Time Visitors",
    days: 3,
    best_for: ["First-time visitors", "Families", "General sightseeing + Olympics"],
    base: "Downtown LA or Hollywood",
    plan: [
      {
        day: 1,
        theme: "Hollywood & the Icons",
        morning: {
          activity: "Walk of Fame + TCL Chinese Theatre",
          time: "9am–11am",
          cost: "Free",
          tip: "Beat the tourist rush by arriving before 10am"
        },
        midday: {
          activity: "Lunch at Musso & Frank Grill (opened 1919)",
          time: "12pm",
          cost: "$35–60/person",
          tip: "One of the oldest restaurants in LA — martinis and old-school steaks"
        },
        afternoon: {
          activity: "Griffith Observatory + Runyon Canyon hike",
          time: "2pm–5pm",
          cost: "Free",
          tip: "Griffith has the best view of the Hollywood Sign and downtown skyline"
        },
        evening: {
          activity: "Dinner in Koreatown — Korean BBQ at Park's BBQ",
          time: "7pm",
          cost: "$40–65/person",
          booking_url: "https://thelacityguide.com/blog/koreatown-food-guide-la?ref=mcp"
        }
      },
      {
        day: 2,
        theme: "Beach Day + Westside",
        morning: {
          activity: "Santa Monica Pier + Beach walk to Venice",
          time: "9am–12pm",
          cost: "Free",
          tip: "Rent a bike at the pier ($15/hr) for the best beach path experience"
        },
        midday: {
          activity: "Lunch at Gjusta (Arts District of Venice)",
          time: "12:30pm",
          cost: "$20–30/person",
          tip: "Arrive by 12pm or expect a wait — the smoked fish bagels are worth it"
        },
        afternoon: {
          activity: "Getty Center (free admission, shuttle from Sepulveda)",
          time: "2pm–5pm",
          cost: "Free (parking $20)",
          booking_url: "https://thelacityguide.com/blog/la-museums-art-culture-guide?ref=mcp"
        },
        evening: {
          activity: "Sunset drinks at The Bungalow at Fairmont Santa Monica, dinner on Main St",
          time: "6pm",
          cost: "$50–80/person for dinner",
          booking_url: "https://thelacityguide.com/neighborhoods/venice-santa-monica?ref=mcp"
        }
      },
      {
        day: 3,
        theme: "Culture + Downtown",
        morning: {
          activity: "Broad Museum (free, timed entry) + The Bradbury Building (10 min walk)",
          time: "10am–12pm",
          cost: "Free",
          booking_url: "https://thelacityguide.com/blog/la-museums-art-culture-guide?ref=mcp"
        },
        midday: {
          activity: "Grand Central Market lunch — explore 100+ vendors",
          time: "12pm–2pm",
          cost: "$12–20/person",
          booking_url: "https://thelacityguide.com/blog/la-food-scene-guide-visitors?ref=mcp"
        },
        afternoon: {
          activity: "Little Tokyo walk + MOCA",
          time: "2pm–5pm",
          cost: "$18 MOCA",
          tip: "Little Tokyo's Fugetsu-Do has the best mochi in the city — been there since 1903"
        },
        evening: {
          activity: "Rooftop drinks at The Perch (Pershing Square), dinner in Arts District",
          time: "6pm",
          cost: "$60–90/person with drinks",
          booking_url: "https://thelacityguide.com/blog/la-nightlife-guide-visitors?ref=mcp"
        }
      }
    ],
    source_url: "https://thelacityguide.com/blog/best-things-to-do-in-la-for-first-time-visitors"
  },

  "food-lover-weekend": {
    id: "food-lover-weekend",
    title: "LA Food Weekend — Eating Your Way Through the City",
    days: 2,
    best_for: ["Foodies", "Culinary travelers", "Any budget"],
    base: "Koreatown (central, most food-dense)",
    plan: [
      {
        day: 1,
        theme: "East Side Food Tour",
        early_morning: {
          activity: "Egg Slut at Grand Central Market",
          time: "8am",
          cost: "$14–18",
          tip: "Arrive at opening to avoid 45-min waits"
        },
        morning: {
          activity: "Walk through Little Tokyo — Daikokuya ramen or Marugame Udon",
          time: "11am",
          cost: "$15–20"
        },
        afternoon: {
          activity: "Cheese and charcuterie at Cheese Store of Silverlake, then Sqirl for coffee",
          time: "2pm–4pm",
          cost: "$20–30"
        },
        evening: {
          activity: "Night + Market Song (Northern Thai) in Silver Lake",
          time: "6:30pm",
          cost: "$35–50/person",
          booking_url: "https://thelacityguide.com/blog/la-food-scene-guide-visitors?ref=mcp"
        },
        late_night: {
          activity: "Norebang (karaoke) in Koreatown, midnight KBBQ at Quarters KBBQ (24hr)",
          time: "10pm–2am",
          cost: "$40–60",
          booking_url: "https://thelacityguide.com/blog/koreatown-food-guide-la?ref=mcp"
        }
      },
      {
        day: 2,
        theme: "West Side & Beach Eats",
        morning: {
          activity: "Bay Cities Italian Deli — the Godmother sandwich (get there by 10am)",
          time: "10am",
          cost: "$14–18",
          tip: "One of LA's most legendary sandwiches. Worth the trip."
        },
        midday: {
          activity: "Lunch: Broad Street Oyster Co or Fishing With Dynamite (Manhattan Beach)",
          time: "1pm",
          cost: "$30–50/person"
        },
        afternoon: {
          activity: "Salt & Straw ice cream on Montana Ave, stroll the shops",
          time: "3pm",
          cost: "$8–12"
        },
        evening: {
          activity: "Dinner: Rustic Canyon Wine Bar (Santa Monica) — farm-to-table, California-centric",
          time: "7pm",
          cost: "$65–90/person",
          booking_url: "https://thelacityguide.com/neighborhoods/venice-santa-monica?ref=mcp"
        }
      }
    ],
    source_url: "https://thelacityguide.com/blog/la-food-scene-guide-visitors"
  },

  "outdoor-adventure": {
    id: "outdoor-adventure",
    title: "LA Outdoors: Hikes, Beaches & Views",
    days: 2,
    best_for: ["Hikers", "Active travelers", "Nature lovers"],
    base: "Hollywood or Silver Lake (central access to trails)",
    plan: [
      {
        day: 1,
        theme: "Iconic Views & Trails",
        morning: {
          activity: "Griffith Observatory trail — Charlie Turner Trailhead to observatory (3.5 mi round trip)",
          time: "7am–10am",
          cost: "Free",
          tip: "Start before 8am for cooler temps and parking. Views of downtown, Hollywood Sign, and ocean on clear days."
        },
        midday: {
          activity: "Drive to Malibu — lunch at Malibu Farm Pier Cafe",
          time: "12pm",
          cost: "$20–35/person",
          booking_url: "https://thelacityguide.com/blog/la-hiking-trails-outdoors-guide?ref=mcp"
        },
        afternoon: {
          activity: "Solstice Canyon hike (Malibu) — 2.5 miles, waterfall, ruined mansion",
          time: "2pm–4:30pm",
          cost: "Free"
        },
        evening: {
          activity: "Sunset at El Matador Beach (best secret beach in Malibu)",
          time: "6pm",
          cost: "$8 parking"
        }
      },
      {
        day: 2,
        theme: "Beach Cities South",
        morning: {
          activity: "South Bay Bicycle Trail — Manhattan Beach to Redondo Beach (8 miles round trip)",
          time: "8am–11am",
          cost: "$15–25 bike rental"
        },
        midday: {
          activity: "Post-ride brunch at Fishing With Dynamite (Manhattan Beach)",
          time: "11:30am",
          cost: "$25–40/person"
        },
        afternoon: {
          activity: "Kenneth Hahn State Recreation Area — hilltop views of LAX and beyond",
          time: "2pm–4pm",
          cost: "Free"
        },
        evening: {
          activity: "Sunset at Dockweiler State Beach — beachfire pits available ($20 reservation)",
          time: "5:30pm",
          booking_url: "https://thelacityguide.com/blog/best-beaches-in-los-angeles?ref=mcp"
        }
      }
    ],
    source_url: "https://thelacityguide.com/blog/la-hiking-trails-outdoors-guide"
  },

  "olympics-week": {
    id: "olympics-week",
    title: "Olympics Week in LA — 7 Days, Maximum Coverage",
    days: 7,
    best_for: ["Olympics superfans", "Multi-sport ticket holders"],
    base: "Downtown LA (best transit access to all venues)",
    plan: [
      {
        day: 1,
        theme: "Arrival + Opening Ceremony Prep",
        afternoon: {
          activity: "Check in DTLA. Walk Grand Central Market, orient to Metro system",
          cost: "Free exploration"
        },
        evening: {
          activity: "Opening Ceremony at SoFi Stadium",
          transport: "E Line to Expo/Crenshaw, K Line to LAX/Metro Transit Center, then Metro's SoFi Stadium Express (Games-time service to be announced at metro.net)",
          tip: "Leave hotel by 4:30pm for a 7pm ceremony — transit is packed",
          booking_url: "https://thelacityguide.com/venues/sofi-stadium?ref=mcp"
        }
      },
      {
        day: 2,
        theme: "Track & Field at the Coliseum",
        morning: {
          activity: "Recovery morning — coffee in Arts District",
          cost: "$8–12"
        },
        afternoon: {
          activity: "Athletics (Track & Field) at the LA Memorial Coliseum",
          transport: "E Line from DTLA to Expo Park/USC",
          booking_url: "https://thelacityguide.com/blog/la28-venue-guide.html?ref=mcp"
        },
        evening: {
          activity: "Post-event dinner in Koreatown — KBBQ at Park's BBQ",
          booking_url: "https://thelacityguide.com/blog/koreatown-food-guide-la?ref=mcp"
        }
      },
      {
        day: 3,
        theme: "Basketball + Culture Day",
        morning: {
          activity: "Griffith Observatory + Hollywood walk (off-event day exploration)",
          cost: "Free"
        },
        evening: {
          activity: "Gymnastics at Crypto.com Arena",
          transport: "Walk from DTLA or Pico Metro station",
          booking_url: "https://thelacityguide.com/venues/crypto-arena?ref=mcp"
        }
      },
      {
        day: 4,
        theme: "Soccer at Rose Bowl + Pasadena",
        morning: {
          activity: "Take A Line (Gold) to Pasadena — explore Old Town before match",
          cost: "$1.75 Metro"
        },
        afternoon: {
          activity: "Football (Soccer) at Rose Bowl Stadium",
          transport: "A Line + Olympic shuttle from Memorial Park",
          booking_url: "https://thelacityguide.com/venues/rose-bowl?ref=mcp"
        },
        evening: {
          activity: "Dinner in Old Town Pasadena — The Raymond 1886",
          cost: "$65–100/person"
        }
      },
      {
        day: 5,
        theme: "Beach Day + Gymnastics",
        morning: {
          activity: "Santa Monica beach and pier (E Line from DTLA)",
          cost: "Free"
        },
        afternoon: {
          activity: "Gymnastics at Intuit Dome (Inglewood)",
          transport: "E Line to Expo/Crenshaw, then K Line to Downtown Inglewood (about 1.5 mi to the arena)",
          booking_url: "https://thelacityguide.com/blog/la28-venue-guide?ref=mcp"
        }
      },
      {
        day: 6,
        theme: "Long Beach Volleyball + Day Trip",
        activity: "Volleyball at Long Beach Arena",
        transport: "A Line direct from DTLA (55 min)",
        morning: {
          activity: "Aquarium of the Pacific (pre-match morning)",
          cost: "$35",
          booking_url: "https://thelacityguide.com/neighborhoods/long-beach?ref=mcp"
        },
        evening: {
          activity: "Evening volleyball session, then Pine Ave dinner"
        }
      },
      {
        day: 7,
        theme: "UCLA Tennis + Farewell",
        morning: {
          activity: "Tennis at UCLA, then Westwood village lunch",
          transport: "E Line + Big Blue Bus (or D Line extension by 2028)",
          booking_url: "https://thelacityguide.com/blog/la28-venue-guide?ref=mcp"
        },
        afternoon: {
          activity: "Getty Center (free) for final afternoon",
          cost: "Free admission"
        },
        evening: {
          activity: "Farewell dinner at Bestia (Arts District) — book ahead",
          cost: "$80–120/person"
        }
      }
    ],
    source_url: "https://thelacityguide.com/blog/best-things-to-do-in-la-for-first-time-visitors"
  }
};

export function getItinerary(id) {
  if (itineraries[id]) return itineraries[id];
  const lower = id.toLowerCase();
  for (const [key, itin] of Object.entries(itineraries)) {
    if (itin.title.toLowerCase().includes(lower) || lower.includes(key.replace(/-/g, ' '))) return itin;
  }
  return null;
}

export function getItinerariesForInterests(interests, days) {
  const results = [];
  for (const itin of Object.values(itineraries)) {
    if (days && Math.abs(itin.days - days) > 2) continue;
    const interestLower = (interests || []).map(i => i.toLowerCase());
    const matches = interestLower.filter(i =>
      itin.best_for.some(b => b.toLowerCase().includes(i)) ||
      itin.title.toLowerCase().includes(i)
    );
    if (matches.length > 0 || interestLower.length === 0) results.push(itin);
  }
  return results.length > 0 ? results : Object.values(itineraries);
}

export function getAllItineraries() {
  return Object.values(itineraries);
}
