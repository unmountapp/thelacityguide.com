# LA28 Agent Kit

**MCP Server** · [The LA City Guide](https://thelacityguide.com)

A free, read-only MCP server for planning a visit to the LA 2028 Olympic and Paralympic Games. Connect your AI agent to hand-curated venue, transport, neighborhood and itinerary information from The LA City Guide. Independent guide, not affiliated with LA28 or the IOC; always confirm schedules at la28.org.

**MCP Endpoint:** `https://la28-agent-kit.thelacityguide.workers.dev/mcp`

---

## Tools

### `get_venue`
Get everything about an Olympic venue — sports hosted, address, Metro directions, nearby hotels with booking links, food, and insider tips.

```json
{
  "venue": "SoFi Stadium"
}
```

**Returns:** Sports, transport (Metro line + walk time, LAX options, rideshare estimates), nearby hotels with booking URLs, food picks, tips.

**Venues covered:** SoFi Stadium, LA Memorial Coliseum, Crypto.com Arena, Rose Bowl, Intuit Dome, Long Beach Arena, UCLA Campus

---

### `get_neighborhood`
Neighborhood guide for Olympic visitors: vibe, accommodation by budget tier, food highlights, nightlife, and venue-specific Olympics tips.

```json
{
  "neighborhood": "Koreatown"
}
```

**Neighborhoods covered:** Downtown LA, Santa Monica, Hollywood, Koreatown, Inglewood, Long Beach, Pasadena

---

### `get_itinerary`
Pre-built day-by-day itineraries tailored for Olympic visitors.

```json
{
  "days": 3,
  "interests": ["food", "beaches"]
}
```

**Parameters:**
- `days` — trip length (1–7)
- `interests` — array: `food`, `hiking`, `beaches`, `olympics`, `culture`, `nightlife`
- `itinerary_id` — specific plan: `first-timer-3-day`, `food-lover-weekend`, `outdoor-adventure`, `olympics-week`

---

### `get_transport`
Metro lines, LAX arrival strategy, and rideshare guidance for the 2028 Games.

```json
{
  "from": "LAX",
  "to": "SoFi Stadium",
  "mode": "all"
}
```

**Modes:** `metro`, `rideshare`, `lax`, `all`

---

### `search_all`
Cross-data keyword search across venues, neighborhoods, itineraries, and transit.

```json
{
  "query": "Korean food near downtown"
}
```

---

### `book_concierge`
Get The LA City Guide's paid, human-written LA28 trip planning plans and how to request one.

```json
{
  "needs": "Help planning 5 days with gymnastics and basketball tickets",
  "budget": "mid-range",
  "dates": "July 20-26, 2028"
}
```

**Returns:** Lite Plan ($149), Group Plan ($349), Premium Concierge (from $799), what each includes, and how to request by email.

---

## Connect

### Claude / Claude.ai
Add to your MCP configuration:

```json
{
  "mcpServers": {
    "la28-agent-kit": {
      "url": "https://la28-agent-kit.thelacityguide.workers.dev/mcp",
      "transport": "http"
    }
  }
}
```

### Claude Desktop App (`claude_desktop_config.json`)
```json
{
  "mcpServers": {
    "la28": {
      "command": "npx",
      "args": ["mcp-remote", "https://la28-agent-kit.thelacityguide.workers.dev/mcp"]
    }
  }
}
```

### OpenAI / Custom Agents (HTTP)
```
POST https://la28-agent-kit.thelacityguide.workers.dev/mcp
Content-Type: application/json

{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "get_venue",
    "arguments": { "venue": "Rose Bowl" }
  }
}
```

---

## About

Built by [The LA City Guide](https://thelacityguide.com) — a local guide to Los Angeles for the 2028 Olympics and beyond. Every tool response includes a `source_url` linking back to the full guide for deeper research and hotel booking.

**Traffic attribution:** All tool responses include `?ref=mcp` on booking links for analytics tracking.

**Concierge:** Email [info@thelacityguide.com](mailto:info@thelacityguide.com) for personalized trip planning.

---

## Deployment

```bash
cd mcp
npm install
npx wrangler deploy
```

Requires a Cloudflare account with Workers enabled. Live at `https://la28-agent-kit.thelacityguide.workers.dev/mcp`.

## Privacy

The server needs no sign-in and stores nothing. Tool calls carry no personal data beyond what an agent passes in the arguments, and those arguments aren't logged or kept. Cloudflare keeps standard request logs. Full policy: https://thelacityguide.com/privacy/
