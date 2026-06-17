import { Shipment, ShipmentStatus } from '@/types/logistics';

// Define internal enterprise distribution regions and truck classifications
const DOMESTIC_HUBS = [
  'Northeast Logistics Node (NYC)',
  'Southwest Fulfilment Cluster (LAX)',
  'Midwest Intermodal Terminal (ORD)',
  'Southeast Transshipment Point (ATL)',
  'Pacific Northwest Freight Center (SEA)'
];

const FLEET_VEHICLES = [
  'Freightliner Cascadia (Class 8 Heavy Duty)',
  'Volvo VNL 860 (Long-Haul Sleeper)',
  'Peterbilt 579 (Regional Daycab)',
  'Isuzu NPR-HD (Last-Mile Box Truck)'
];

const STATUSES: ShipmentStatus[] = ['PENDING', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED', 'EXCEPTION'];

export function generateMockShipments(count: number): Shipment[] {
  return Array.from({ length: count }, (_, index) => {
    const id = `ship_${index + 1}`;
    
    // Deterministically pick distinct origin and destination hubs from our company network
    const originHubIndex = Math.floor(Math.random() * DOMESTIC_HUBS.length);
    let destHubIndex = Math.floor(Math.random() * DOMESTIC_HUBS.length);
    while (destHubIndex === originHubIndex) {
      destHubIndex = Math.floor(Math.random() * DOMESTIC_HUBS.length);
    }

    return {
      id,
      // Corporate serialized tracking standard
      trackingNumber: `LOGI-${2026}${100000 + index}-${Math.random().toString(36).substring(2, 4).toUpperCase()}`,
      origin: { lat: 40.7128, lng: -74.0060, address: DOMESTIC_HUBS[originHubIndex] },
      destination: { lat: 34.0522, lng: -118.2437, address: DOMESTIC_HUBS[destHubIndex] },
      weight: Math.floor(Math.random() * 8000) + 150, // Internal freight payloads skew heavier
      carrier: FLEET_VEHICLES[Math.floor(Math.random() * FLEET_VEHICLES.length)], // Carries assigned fleet vehicle class instead
      status: STATUSES[Math.floor(Math.random() * STATUSES.length)],
      updatedAt: new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000).toISOString(),
    };
  });
}