export type ShipmentStatus = 'PENDING' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'EXCEPTION';

export interface LocationCoordinates {
  lat: number;
  lng: number;
  address: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  origin: LocationCoordinates;
  destination: LocationCoordinates;
  weight: number; // in kg
  carrier: string;
  status: ShipmentStatus;
  updatedAt: string;
}