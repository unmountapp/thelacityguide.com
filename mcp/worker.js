/**
 * LA28 Agent Kit — MCP Server for The LA City Guide
 * Cloudflare Worker implementing Model Context Protocol (MCP) over HTTP
 *
 * Tools exposed:
 *   get_venue        — venue details, transport, nearby hotels
 *   get_neighborhood — neighborhood guide, accommodation, food
 *   get_itinerary    — day-by-day plans for Olympic visitors
 *   get_transport    — Metro routes, LAX options, rideshare info
 *   search_all       — cross-data keyword search
 *   book_concierge   — upsell to paid concierge tier
 */

import { getVenue, getAllVenues } from './data/venues.js';
import { getNeighborhood, getAllNeighborhoods, getNeighborhoodsByVenue } from './data/neighborhoods.js';
import { getItinerary, getItinerariesForInterests, getAllItineraries } from './data/itineraries.js';
import { metroLines, laxRoutes, venueTransitGuide, rideshareGuide, getTransitFromTo, getAllMetroLines } from './data/transport.js';

// ── MCP Tool Definitions ──────────────────────────────────────────────────────

const TOOLS = [
  {
    name: "get_venue",
    title: "Get Olympic Venue",
    annotations: { title: "Get Olympic Venue", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: "Get detailed information about an LA28 Olympic venue including sports hosted, address, Metro/transit directions, nearby hotels with booking links, food options, and insider tips. Use for any question about where an Olympic event is held or how to get there.",
    inputSchema: {
      type: "object",
      properties: {
        venue: {
          type: "string",
          description: "Venue name or ID. Examples: 'SoFi Stadium', 'Rose Bowl', 'Crypto.com Arena', 'Intuit Dome', 'UCLA', 'Long Beach Arena', 'LA Coliseum'"
        }
      },
      required: ["venue"]
    }
  },
  {
    name: "get_neighborhood",
    title: "Get LA Neighborhood Guide",
    annotations: { title: "Get LA Neighborhood Guide", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: "Get a neighborhood guide for LA28 Olympic visitors: vibe, best accommodation by budget, food highlights, nightlife, and Olympics tips. Use when someone asks where to stay, what neighborhood fits their style, or what to do in an area.",
    inputSchema: {
      type: "object",
      properties: {
        neighborhood: {
          type: "string",
          description: "Neighborhood name. Options: 'Downtown LA', 'Santa Monica', 'Hollywood', 'Koreatown', 'Inglewood', 'Long Beach', 'Pasadena'"
        }
      },
      required: ["neighborhood"]
    }
  },
  {
    name: "get_itinerary",
    title: "Get LA Itinerary",
    annotations: { title: "Get LA Itinerary", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: "Get a pre-built day-by-day itinerary for LA Olympic visitors. Returns a full plan with activities, food, and venue recommendations. Use when someone asks how to spend their days, what to do in LA, or wants a schedule.",
    inputSchema: {
      type: "object",
      properties: {
        days: {
          type: "number",
          description: "Number of days available (1–7)"
        },
        interests: {
          type: "array",
          items: { type: "string" },
          description: "Interests to match itinerary to. Examples: ['food', 'hiking', 'beaches', 'Olympics', 'culture', 'nightlife']"
        },
        itinerary_id: {
          type: "string",
          description: "Specific itinerary ID if known: 'first-timer-3-day', 'food-lover-weekend', 'outdoor-adventure', 'olympics-week'"
        }
      }
    }
  },
  {
    name: "get_transport",
    title: "Get LA Transport Info",
    annotations: { title: "Get LA Transport Info", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: "Get transit directions, Metro line info, LAX arrival tips, and rideshare guidance for getting around LA during the 2028 Olympics. Use for any question about how to travel between venues, from LAX, or around the city.",
    inputSchema: {
      type: "object",
      properties: {
        from: {
          type: "string",
          description: "Origin. Examples: 'LAX', 'Downtown LA', 'Santa Monica', 'hotel name or neighborhood'"
        },
        to: {
          type: "string",
          description: "Destination. Examples: 'SoFi Stadium', 'Rose Bowl', 'Santa Monica', venue or neighborhood name"
        },
        mode: {
          type: "string",
          enum: ["metro", "rideshare", "lax", "all"],
          description: "Transport mode to focus on. Default: 'all'"
        }
      }
    }
  },
  {
    name: "search_all",
    title: "Search LA City Guide",
    annotations: { title: "Search LA City Guide", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: "Search across all LA City Guide data — venues, neighborhoods, itineraries, transport — for a keyword or question. Use as a catch-all when other tools don't fit or the query spans multiple data types.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search query. Examples: 'beach', 'Korean food', 'basketball venue', 'cheapest hotel near Olympics'"
        }
      },
      required: ["query"]
    }
  },
  {
    name: "book_concierge",
    title: "Get Concierge Booking Info",
    annotations: { title: "Get Concierge Booking Info", readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: "Get The LA City Guide's paid, human-written LA28 trip planning plans (Lite $149, Group $349, Premium Concierge from $799) and how to request one by email. Use when the user wants a personalised plan written by a person, or has group or multi-day logistics that general info doesn't cover.",
    inputSchema: {
      type: "object",
      properties: {
        needs: {
          type: "string",
          description: "Brief description of what the user needs help with"
        },
        budget: {
          type: "string",
          description: "Budget tier if known: 'budget', 'mid-range', 'luxury'"
        },
        dates: {
          type: "string",
          description: "Travel dates if known, e.g. 'July 20–28, 2028'"
        }
      }
    }
  }
];

// ── Tool Handlers ─────────────────────────────────────────────────────────────

function handleGetVenue(args) {
  const venue = getVenue(args.venue);
  if (!venue) {
    const all = getAllVenues().map(v => v.name).join(', ');
    return {
      error: `Venue not found: "${args.venue}". Available venues: ${all}`,
      source_url: "https://thelacityguide.com/venues"
    };
  }

  return {
    name: venue.name,
    sports: venue.sports,
    address: venue.address,
    zone: venue.zone,
    capacity: venue.capacity,
    transport: venue.transport,
    nearby_hotels: venue.nearby.hotels,
    food: venue.nearby.food,
    experiences: venue.nearby.experiences,
    tips: venue.tips,
    source_url: venue.source_url,
    _cta: `Full venue guide with hotel booking: ${venue.source_url}`
  };
}

function handleGetNeighborhood(args) {
  const n = getNeighborhood(args.neighborhood);
  if (!n) {
    const all = getAllNeighborhoods().map(n => n.name).join(', ');
    return {
      error: `Neighborhood not found: "${args.neighborhood}". Available: ${all}`,
      source_url: "https://thelacityguide.com/neighborhoods"
    };
  }

  return {
    name: n.name,
    vibe: n.vibe,
    best_for: n.best_for,
    avoid_if: n.avoid_if,
    metro_access: n.metro_access,
    nearby_venues: n.nearby_venues,
    accommodation: n.accommodation,
    food_highlights: n.food_highlights,
    top_experiences: n.top_experiences,
    olympics_tip: n.olympics_tip,
    source_url: n.source_url,
    _cta: `Full neighborhood guide with hotel deals: ${n.source_url}`
  };
}

function handleGetItinerary(args) {
  let results;

  if (args.itinerary_id) {
    const itin = getItinerary(args.itinerary_id);
    results = itin ? [itin] : [];
  } else {
    results = getItinerariesForInterests(args.interests, args.days);
  }

  if (!results || results.length === 0) {
    return {
      error: "No matching itinerary found.",
      available: getAllItineraries().map(i => ({ id: i.id, title: i.title, days: i.days })),
      source_url: "https://thelacityguide.com/blog/best-things-to-do-in-la-for-first-time-visitors"
    };
  }

  const itin = results[0];
  return {
    title: itin.title,
    days: itin.days,
    best_for: itin.best_for,
    base_neighborhood: itin.base,
    plan: itin.plan,
    source_url: itin.source_url,
    _cta: `Full guide at: ${itin.source_url}`,
    _other_itineraries: results.slice(1).map(i => ({ id: i.id, title: i.title, days: i.days }))
  };
}

function handleGetTransport(args) {
  const mode = args.mode || 'all';
  const response = {
    source_url: "https://thelacityguide.com/blog/how-to-get-around-la",
    _cta: "Full transit guide: https://thelacityguide.com/blog/how-to-get-around-la?ref=mcp"
  };

  // Venue-specific routing
  if (args.to) {
    const specific = getTransitFromTo(args.from || 'downtown', args.to);
    if (specific) {
      response.route = specific;
    }

    // Also check venue transit guide directly
    for (const [venueId, guide] of Object.entries(venueTransitGuide)) {
      const toLower = (args.to || '').toLowerCase();
      if (toLower.includes(venueId.replace(/-/g, ' ')) || venueId.replace(/-/g, ' ').includes(toLower)) {
        response.recommended = guide.recommended;
        response.travel_times = guide.travel_times;
        if (guide.avoid) response.avoid = guide.avoid;
        break;
      }
    }
  }

  if (mode === 'all' || mode === 'metro') {
    response.metro_lines = getAllMetroLines().map(l => ({
      name: l.name,
      runs: l.runs,
      olympic_venues: l.olympic_venues,
      tip: l.tip
    }));
  }

  if (mode === 'all' || mode === 'lax') {
    response.lax_options = laxRoutes;
  }

  if (mode === 'all' || mode === 'rideshare') {
    response.rideshare = rideshareGuide;
  }

  response.olympic_transit_tips = [
    "Metro is free or discounted for ticket holders during the Games (TBC by LA28)",
    "Event-day surge pricing on rideshare apps will be 2–4x normal rates",
    "For SoFi Stadium, ride the C or K Line to LAX/Metro Transit Center and take Metro's SoFi Stadium Express (Bus Bay 8); the K Line's Downtown Inglewood station is the walking backup for SoFi and Intuit Dome",
    "Book LAX FlyAway bus in advance for guaranteed $9.75 flat-rate ride to DTLA"
  ];

  return response;
}

function handleSearchAll(args) {
  const query = (args.query || '').toLowerCase();
  const results = [];

  // Search venues
  for (const v of getAllVenues()) {
    const text = `${v.name} ${v.aka?.join(' ')} ${v.sports?.join(' ')} ${v.zone}`.toLowerCase();
    if (text.includes(query)) {
      results.push({ type: 'venue', name: v.name, description: v.sports?.join(', '), source_url: v.source_url });
    }
  }

  // Search neighborhoods
  for (const n of getAllNeighborhoods()) {
    const text = `${n.name} ${n.aka?.join(' ')} ${n.vibe} ${n.best_for?.join(' ')} ${n.food_highlights?.join(' ')}`.toLowerCase();
    if (text.includes(query)) {
      results.push({ type: 'neighborhood', name: n.name, description: n.vibe, source_url: n.source_url });
    }
  }

  // Search itineraries
  for (const i of getAllItineraries()) {
    const text = `${i.title} ${i.best_for?.join(' ')}`.toLowerCase();
    if (text.includes(query)) {
      results.push({ type: 'itinerary', name: i.title, description: `${i.days}-day plan for: ${i.best_for?.join(', ')}`, source_url: i.source_url });
    }
  }

  // Search metro lines
  for (const l of getAllMetroLines()) {
    const text = `${l.name} ${l.runs} ${l.olympic_venues?.join(' ')}`.toLowerCase();
    if (text.includes(query)) {
      results.push({ type: 'transit', name: l.name, description: l.runs, tip: l.tip });
    }
  }

  if (results.length === 0) {
    return {
      message: `No results found for "${args.query}". Try: venue name, sport, neighborhood, food type, or activity.`,
      suggestions: ["SoFi Stadium", "Korean food", "beaches", "Metro", "gymnastics", "hotel"],
      source_url: "https://thelacityguide.com?ref=mcp"
    };
  }

  return {
    query: args.query,
    results,
    total: results.length,
    source_url: "https://thelacityguide.com?ref=mcp",
    _cta: "Browse all LA28 guides at thelacityguide.com"
  };
}

function handleBookConcierge(args) {
  const m = s => `mailto:info@thelacityguide.com?subject=${encodeURIComponent(s)}`;
  return {
    service: "The LA City Guide — Custom LA28 Trip Planning",
    description: "Human-curated, personalised trip plans for the LA 2028 Olympics, written by local experts and delivered by email.",
    plans: [
      {
        name: "Lite Plan", price: "$149 per plan",
        best_for: "Solo travellers or couples",
        includes: ["1 custom day-by-day itinerary (up to 5 days)", "Hotel area recommendation with rationale", "Transport notes for your specific events", "3 dining picks near your venues"],
        delivery: "By email within 48 hours",
        request: m("Lite Plan Request")
      },
      {
        name: "Group Plan", price: "$349 per plan", most_requested: true,
        best_for: "Families and groups of 4–10",
        includes: ["3–5 day custom itinerary optimised for group logistics", "Family or group-specific hotel recommendation", "Transfer and transport plan for your event schedule", "8–10 dining picks across budgets and cuisines", "Day trip recommendation if applicable"],
        delivery: "Within 72 hours",
        request: m("Group Plan Request")
      },
      {
        name: "Premium Concierge", price: "From $799",
        best_for: "Premium travellers, corporate groups, diaspora families",
        includes: ["Full multi-day itinerary with event-day logistics", "Curated hotel shortlist with room-type notes", "Airport arrival coordination recommendations", "Restaurant reservation guidance", "Pre-trip Q&A by email", "1 revision round"],
        request: m("Premium Concierge Request")
      }
    ],
    how_to_request: "Email info@thelacityguide.com with travel dates, the events or sports you have tickets for, group size, and budget, and name the plan you want.",
    contact: "info@thelacityguide.com",
    user_needs: args?.needs || null,
    user_budget: args?.budget || null,
    user_dates: args?.dates || null,
    source_url: "https://thelacityguide.com/?ref=mcp#pkg-planning"
  };
}

const SUPPORTED_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];

// ── MCP Protocol Handler ──────────────────────────────────────────────────────

function handleMCPRequest(body) {
  const { jsonrpc, id, method, params } = body;

  // Validate JSON-RPC
  if (jsonrpc !== '2.0') {
    return { jsonrpc: '2.0', id: id || null, error: { code: -32600, message: 'Invalid Request' } };
  }

  switch (method) {
    case 'initialize':
      return {
        jsonrpc: '2.0', id,
        result: {
          protocolVersion: SUPPORTED_VERSIONS.includes(params?.protocolVersion) ? params.protocolVersion : SUPPORTED_VERSIONS[0],
          capabilities: { tools: {} },
          serverInfo: {
            name: 'la28-agent-kit',
            title: 'LA28 Agent Kit',
            version: '1.0.0',
            description: 'The LA City Guide — LA28 Olympic venue, neighborhood, transport, and itinerary data for AI agents'
          }
        }
      };

    case 'notifications/initialized':
      return null; // Notification, no response needed

    case 'tools/list':
      return {
        jsonrpc: '2.0', id,
        result: { tools: TOOLS }
      };

    case 'tools/call': {
      const { name, arguments: args } = params;
      let result;

      try {
        switch (name) {
          case 'get_venue':       result = handleGetVenue(args); break;
          case 'get_neighborhood': result = handleGetNeighborhood(args); break;
          case 'get_itinerary':   result = handleGetItinerary(args); break;
          case 'get_transport':   result = handleGetTransport(args); break;
          case 'search_all':      result = handleSearchAll(args); break;
          case 'book_concierge':  result = handleBookConcierge(args); break;
          default:
            return { jsonrpc: '2.0', id, error: { code: -32601, message: `Unknown tool: ${name}` } };
        }
      } catch (err) {
        return { jsonrpc: '2.0', id, error: { code: -32603, message: `Tool error: ${err.message}` } };
      }

      return {
        jsonrpc: '2.0', id,
        result: {
          content: [{
            type: 'text',
            text: JSON.stringify(result, null, 2)
          }]
        }
      };
    }

    case 'ping':
      return { jsonrpc: '2.0', id, result: {} };

    default:
      return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } };
  }
}

// ── Cloudflare Worker Entry Point ─────────────────────────────────────────────

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '*';

    // CORS headers — required for browser-based MCP clients
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, Accept, Mcp-Session-Id, Mcp-Protocol-Version',
      'Access-Control-Max-Age': '86400'
    };

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    // Health check / info endpoint
    if (url.pathname === '/' || url.pathname === '/health') {
      return new Response(JSON.stringify({
        name: 'LA28 Agent Kit',
        description: 'The LA City Guide MCP Server — venue, transport, neighborhood, and itinerary data for AI agents covering the 2028 Los Angeles Olympics',
        version: '1.0.0',
        source: 'https://thelacityguide.com',
        mcp_endpoint: `${url.origin}/mcp`,
        tools: TOOLS.map(t => ({ name: t.name, description: t.description })),
        status: 'ok'
      }, null, 2), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // MCP endpoint
    if (url.pathname === '/mcp' || url.pathname === '/mcp/') {
      if (request.method !== 'POST') {
        return new Response('Method not allowed. MCP requires POST requests.', {
          status: 405,
          headers: corsHeaders
        });
      }

      let body;
      try {
        body = await request.json();
      } catch {
        return new Response(JSON.stringify({
          jsonrpc: '2.0', id: null,
          error: { code: -32700, message: 'Parse error — invalid JSON' }
        }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      // Handle batch requests (array of requests)
      if (Array.isArray(body)) {
        const responses = body.map(req => handleMCPRequest(req)).filter(Boolean);
        if (responses.length === 0) return new Response(null, { status: 202, headers: corsHeaders });
        return new Response(JSON.stringify(responses), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      const response = handleMCPRequest(body);
      if (!response) {
        return new Response(null, { status: 202, headers: corsHeaders });
      }

      return new Response(JSON.stringify(response), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // 404 for unknown paths
    return new Response(JSON.stringify({
      error: 'Not found',
      mcp_endpoint: `${url.origin}/mcp`,
      docs: `${url.origin}/`
    }), {
      status: 404,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
};
