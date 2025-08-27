export type Shipment = {
  id: string;
  origin: string;
  destination:string;
  mode: 'Air' | 'Sea' | 'Truck' | 'Rail';
  weightKg: number;
  emissionsKg: number;
  date: string;
  carrier: string;
  status: 'Delivered' | 'In Transit' | 'Delayed';
};
