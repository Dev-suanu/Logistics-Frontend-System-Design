export interface Parcel {
  trackingId: string;
  sender: string;
  recipient: string;
  status: 'pending' | 'in-transit' | 'delivered';
  currentLocation: { lat: number; lng: number };
  estimatedDelivery: string;
}

// Factory Function to create predictable parcel shapes
export function createMockParcel(overrides: Partial<Parcel> = {}): Parcel {
  return {
    trackingId: `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    sender: "John Doe",
    recipient: "Jane Smith",
    status: "in-transit",
    currentLocation: { lat: 4.8156, lng: 7.0498 }, // Default coordinates (e.g., Port Harcourt)
    estimatedDelivery: "2 Hours",
    ...overrides
  };
}



// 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