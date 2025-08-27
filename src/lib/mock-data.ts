import type { Shipment } from '@/lib/types';

export const mockShipments: Shipment[] = [
  { id: 'SHP-001', origin: 'Shanghai, CN', destination: 'Los Angeles, US', mode: 'Sea', weightKg: 15000, emissionsKg: 4500, date: '2023-10-15', carrier: 'Oceanic Transport', status: 'Delivered' },
  { id: 'SHP-002', origin: 'Frankfurt, DE', destination: 'New York, US', mode: 'Air', weightKg: 2000, emissionsKg: 8000, date: '2023-10-20', carrier: 'Global Air Cargo', status: 'Delivered' },
  { id: 'SHP-003', origin: 'Lyon, FR', destination: 'Warsaw, PL', mode: 'Truck', weightKg: 5000, emissionsKg: 750, date: '2023-10-22', carrier: 'EuroTruck Logistics', status: 'Delivered' },
  { id: 'SHP-004', origin: 'Singapore, SG', destination: 'Rotterdam, NL', mode: 'Sea', weightKg: 18000, emissionsKg: 5200, date: '2023-11-05', carrier: 'Seven Seas Shipping', status: 'In Transit' },
  { id: 'SHP-005', origin: 'Chicago, US', destination: 'Mexico City, MX', mode: 'Rail', weightKg: 25000, emissionsKg: 2500, date: '2023-11-08', carrier: 'North American Rail', status: 'In Transit' },
  { id: 'SHP-006', origin: 'Shenzhen, CN', destination: 'London, GB', mode: 'Air', weightKg: 1500, emissionsKg: 6500, date: '2023-11-10', carrier: 'SkyHigh Freight', status: 'In Transit' },
  { id: 'SHP-007', origin: 'Mumbai, IN', destination: 'Dubai, AE', mode: 'Sea', weightKg: 12000, emissionsKg: 1800, date: '2023-11-12', carrier: 'Arabian Sea Lines', status: 'In Transit' },
  { id: 'SHP-008', origin: 'Tokyo, JP', destination: 'Sydney, AU', mode: 'Air', weightKg: 3000, emissionsKg: 12000, date: '2023-11-15', carrier: 'Pacific Air Express', status: 'Delayed' },
  { id: 'SHP-009', origin: 'Dallas, US', destination: 'Toronto, CA', mode: 'Truck', weightKg: 6000, emissionsKg: 900, date: '2023-11-18', carrier: 'Cross-Border Haulers', status: 'In Transit' },
  { id: 'SHP-010', origin: 'Hamburg, DE', destination: 'St. Petersburg, RU', mode: 'Rail', weightKg: 30000, emissionsKg: 1500, date: '2023-11-20', carrier: 'Baltic Rail Co', status: 'In Transit' },
];
