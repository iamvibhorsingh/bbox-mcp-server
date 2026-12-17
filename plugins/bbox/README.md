# BBox Spatial Intelligence

Free geospatial tools and spatial intelligence workflows for AI agents, with results you can inspect on an interactive map.

Connects to the hosted Streamable HTTP MCP server at `https://mcp.vibhorsingh.com/mcp` with zero configuration and no API keys required. Spatial responses include shareable links to the [interactive map](https://vibhorsingh.com/boundingbox/).

## Try asking

- "Find cafes near Times Square."
- "Eiffel Tower to the Louvre: walk or bike? Compare the routes with elevation profiles."
- "Where are Manhattan's coffee hotspots as H3 hexagons?"
- "EV road trip: find chargers within 5km of Monterey."
- "How high up is Denver, really?"
- "Find the route with the fewest traffic lights from Times Square to Central Park."

## Included Components

- **Remote MCP Server (`bbox`):** `https://mcp.vibhorsingh.com/mcp` (12 read-only geospatial tools)
- **Skill (`spatial-intelligence`):** Cross-tool guidance for coordinate conventions, route comparisons, H3 density mapping, offline geometry calculations, and map verification links.

## Tools

| Tool | What it does |
|---|---|
| `get_bounds` | Find, buffer, convert, and project bounding boxes across 3,900+ EPSG systems and 9 output formats. |
| `get_h3_indices` | Generate H3 cells for a bounding box or exact polygon boundary, including interior holes. |
| `generate_share_url` | Create a shareable map verification link for any geometry or bounding box. |
| `reverse_geocode` | Resolve coordinates to an address and OpenStreetMap details. |
| `search_overpass` | Find or count OpenStreetMap features within an area, bounding box, or radius. |
| `search_places` | Query Overture Maps Places POIs with confidence scores, brands, websites, phones, and addresses. |
| `list_osm_tags` | Look up OpenStreetMap tags by category using curated suggestions and Taginfo fallback. |
| `aggregate_overpass_h3` | Group OpenStreetMap query results into H3 hexagons for density hotspot analysis. |
| `calculate_route` | Calculate driving, walking, or cycling routes with waypoints, alternatives, and GeoJSON geometry. |
| `get_elevation` | Sample 90m Copernicus DEM terrain elevation for points, grids, 3D line-of-sight, and route profiles. |
| `spatial_calc` | Offline geometry relations, point containment, WGS84 distance/bearing, grids, and 3D camera footprints. |
| `check_traffic_controls` | Check traffic signals and stop signs at a junction, within a bbox/radius, or along a route. |

## Self-Hosted & Local Usage

Source code and self-hosted setup documentation are available in the [bbox-mcp-server GitHub repository](https://github.com/iamvibhorsingh/bbox-mcp-server).

## Data Attribution & Policies

Data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) and [Overture Maps Foundation](https://overturemaps.org/) (`CDLA-Permissive-2.0`). Elevation data via [Open-Meteo](https://open-meteo.com/en/terms) (90m Copernicus DEM, non-commercial free tier). Public upstream services have usage limits intended for interactive queries.

- [Privacy Policy](https://mcp.vibhorsingh.com/privacy)
- [MIT License](./LICENSE)
