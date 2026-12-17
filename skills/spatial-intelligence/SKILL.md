---
name: spatial-intelligence
description: Spatial intelligence workflows for bbox-mcp-server. Use when combining place searches, OpenStreetMap Overpass queries, H3 density analysis, routing, elevation profiles, traffic controls, or offline spatial calculations.
---

# Spatial Intelligence (BBox)

Use this guide to choose the right `bbox-mcp-server` tools, avoid coordinate-order bugs, and chain spatial queries effectively.

## Choosing POI & Feature Search Tools

- **`search_places` (Overture Maps):** Use for commercial POIs where rich metadata matters—existence confidence scores, brands, phone numbers, websites, emails, socials, and structured addresses. Note that `use_area_boundary` defaults to `false` (searches by bbox/radius unless enabled).
- **`search_overpass` (OpenStreetMap):** Use for general OSM features (parks, transit, EV chargers, roads, intersections, amenities, buildings). Note that `use_area_boundary` defaults to `true`.
  - Call **`list_osm_tags`** first whenever you are unsure of the exact OSM key/value selector.
  - Pass only the bare selector (for example `nwr["amenity"="cafe"]`) in `query`—the server automatically wraps spatial filters and output directives.

## Coordinate Conventions

- Raw `bbox` strings default to `lat1,lng1,lat2,lng2` and raw points use `lat,lng`.
- GeoJSON bboxes use `[west, south, east, north]` and GeoJSON coordinates use `[lng, lat]`.
- **Prefer GeoJSON or WKT** when passing geometries or bounding boxes between tools to prevent latitude/longitude axis-order mistakes.
- `coord_order` on `get_bounds` changes formatted output only, not input parsing.

## Common Multi-Tool Workflows

1. **Route comparison (elevation & traffic controls):**
   - Call `calculate_route` with `alternatives` enabled (and omit `waypoints`, since OSRM disables alternatives when `waypoints` is non-empty).
   - Pass each returned `route_geometry` into `get_elevation` (`mode: "profile"`) for cumulative climb/descent and max grade %, and into `check_traffic_controls` to count traffic signals and stop signs along each route.
2. **Spatial density & hotspot mapping:**
   - Call `list_osm_tags` to confirm the OSM tag selector.
   - Call `aggregate_overpass_h3` with an appropriate H3 `resolution` (typically `7`–`9` for city neighborhoods) to bin features and plot top hotspots.
3. **Offline geometry before network calls:**
   - Use `spatial_calc` (zero network calls) for geometry relations (`intersects`/`contains`/overlap %), point-in-polygon checks (respecting interior holes), WGS84 ellipsoidal distance/bearing, bbox grid subdivision, or 3D camera frustum footprints before querying remote services.
4. **Exact polygon H3 indexing:**
   - Pass a WKT/GeoJSON polygon or named location boundary to `get_h3_indices` to fill the exact polygon (subtracting holes) rather than its outer rectangle.
5. **Visual verification:**
   - Always include the returned `share_url` (or call `generate_share_url`) so the user can inspect and verify spatial results on the interactive map.

## Limits & Caveats

- **Elevation (`get_elevation`):** Uses 90m Copernicus DEM via Open-Meteo (free for non-commercial use; grid mode returns sample statistics, not guaranteed terrain-wide extrema).
- **Rate limits:** Public Nominatim, Overpass, and FOSSGIS routing endpoints enforce rate limits (typically 1 req/s)—avoid bulk polling loops.
- **Safety caps:** `get_h3_indices` caps output via `MAX_H3_CELLS` (default `50000`), and `search_places` caps Parquet row-group scans via `OVERTURE_MAX_ROW_GROUPS` (default `40`). Check `complete` and `warnings` in tool outputs.
