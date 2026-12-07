const LOCATION_COORDINATES = {
  'Koramangala': { lat: 12.9352, lng: 77.6245 },
  'Market Road': { lat: 12.9613, lng: 77.5746 },
  'Indiranagar': { lat: 12.9784, lng: 77.6408 },
  'Whitefield': { lat: 12.9698, lng: 77.7499 },
  'Central Depot': { lat: 12.9789, lng: 77.5905 },
  'West Substation 2': { lat: 12.9469, lng: 77.6138 },
  'Maintenance Dept': { lat: 12.9569, lng: 77.5946 },
  'Inspection Unit 1': { lat: 13.0051, lng: 77.5507 },
  'Inspection Unit 2': { lat: 12.9141, lng: 77.6102 },
  'South Zone': { lat: 12.9226, lng: 77.5861 },
  'Central Logistics': { lat: 12.9592, lng: 77.6433 }
};

/**
 * Resolve Bengaluru coordinates for an assigned location with a small
 * deterministic offset per binId so multiple bins in one zone do not overlap.
 */
export function getCoordinatesForLocation(location, binId = 0) {
  const numericId = Number(binId) || 0;
  const base = location && LOCATION_COORDINATES[location];
  if (base) {
    const jitterLat = ((numericId % 7) - 3) * 0.0015;
    const jitterLng = (((numericId * 3) % 7) - 3) * 0.0015;
    return {
      lat: Number((base.lat + jitterLat).toFixed(6)),
      lng: Number((base.lng + jitterLng).toFixed(6))
    };
  }
  const latOffset = ((numericId * 17) % 100) / 1000 - 0.05;
  const lngOffset = ((numericId * 31) % 100) / 1000 - 0.05;
  return {
    lat: Number((12.9716 + latOffset).toFixed(6)),
    lng: Number((77.5946 + lngOffset).toFixed(6))
  };
}
