import { ParkingSpot, Reservation, CategoryInfo } from '../types/parking';

export const parkingSpots: ParkingSpot[] = [
  // Parqueos Públicos
  { id: 'PUB-001', name: 'Parqueo Central A', category: 'public', location: 'Edificio Principal', faculty: 'General' },
  { id: 'PUB-002', name: 'Parqueo Central B', category: 'public', location: 'Edificio Principal', faculty: 'General' },
  { id: 'PUB-003', name: 'Parqueo Ingeniería', category: 'public', location: 'Facultad de Ingeniería', faculty: 'Ingeniería' },
  { id: 'PUB-004', name: 'Parqueo Medicina', category: 'public', location: 'Facultad de Medicina', faculty: 'Medicina' },
  { id: 'PUB-005', name: 'Parqueo Deportivo', category: 'public', location: 'Zona Deportiva', faculty: 'General' },
  
  // Parqueos Flexibles (con reserva)
  { id: 'FLEX-001', name: 'Espacio Flexible 1A', category: 'flexible', location: 'Edificio Principal - Piso 1', isAvailable: true, floor: 1 },
  { id: 'FLEX-002', name: 'Espacio Flexible 1B', category: 'flexible', location: 'Edificio Principal - Piso 1', isAvailable: false, floor: 1 },
  { id: 'FLEX-003', name: 'Espacio Flexible 1C', category: 'flexible', location: 'Edificio Principal - Piso 1', isAvailable: true, floor: 1 },
  { id: 'FLEX-004', name: 'Espacio Flexible 2A', category: 'flexible', location: 'Edificio Principal - Piso 2', isAvailable: true, floor: 2 },
  { id: 'FLEX-005', name: 'Espacio Flexible 2B', category: 'flexible', location: 'Edificio Principal - Piso 2', isAvailable: true, floor: 2 },
  { id: 'FLEX-006', name: 'Espacio Flexible 2C', category: 'flexible', location: 'Edificio Principal - Piso 2', isAvailable: false, floor: 2 },
  { id: 'FLEX-007', name: 'Espacio Flexible 3A', category: 'flexible', location: 'Zona Norte', isAvailable: true },
  { id: 'FLEX-008', name: 'Espacio Flexible 3B', category: 'flexible', location: 'Zona Norte', isAvailable: true },
  { id: 'FLEX-009', name: 'Espacio Flexible 4A', category: 'flexible', location: 'Zona Sur', isAvailable: false },
  { id: 'FLEX-010', name: 'Espacio Flexible 4B', category: 'flexible', location: 'Zona Sur', isAvailable: true },
  
  // Parqueos Rápidos (estadía corta)
  { id: 'QUICK-001', name: 'Rápido R1', category: 'quick', location: 'Entrada Principal', isAvailable: true, maxDuration: 30 },
  { id: 'QUICK-002', name: 'Rápido R2', category: 'quick', location: 'Entrada Principal', isAvailable: false, maxDuration: 30 },
  { id: 'QUICK-003', name: 'Rápido R3', category: 'quick', location: 'Entrada Principal', isAvailable: true, maxDuration: 30 },
  { id: 'QUICK-004', name: 'Rápido R4', category: 'quick', location: 'Biblioteca', isAvailable: true, maxDuration: 30 },
  { id: 'QUICK-005', name: 'Rápido R5', category: 'quick', location: 'Biblioteca', isAvailable: false, maxDuration: 30 },
  { id: 'QUICK-006', name: 'Rápido R6', category: 'quick', location: 'Cafetería', isAvailable: true, maxDuration: 30 },
  { id: 'QUICK-007', name: 'Rápido R7', category: 'quick', location: 'Cafetería', isAvailable: true, maxDuration: 30 },
  { id: 'QUICK-008', name: 'Rápido R8', category: 'quick', location: 'Administración', isAvailable: false, maxDuration: 30 },
];

export const mockReservations: Reservation[] = [
  {
    id: 'RES-001',
    parkingSpotId: 'FLEX-002',
    parkingSpotName: 'Espacio Flexible 1B',
    startTime: '08:00',
    endTime: '12:00',
    date: new Date().toISOString().split('T')[0],
    status: 'active',
  },
];

export const categoryInfo: CategoryInfo[] = [
  {
    type: 'public',
    title: 'Parqueos Públicos',
    description: 'Sin restricciones ni reservas. Disponibilidad por orden de llegada.',
    icon: 'MapPin',
    color: 'bg-blue-500',
  },
  {
    type: 'flexible',
    title: 'Parqueos Flexibles',
    description: 'Reserva tu espacio con anticipación para periodos específicos.',
    icon: 'Calendar',
    color: 'bg-green-500',
  },
  {
    type: 'quick',
    title: 'Parqueos Rápidos',
    description: 'Estadía máxima de 30 minutos. Ideal para trámites rápidos.',
    icon: 'Zap',
    color: 'bg-orange-500',
  },
];

// Helper functions
export const getParkingsByCategory = (category: string) => {
  return parkingSpots.filter(spot => spot.category === category);
};

export const getAvailableCount = (category: string) => {
  const spots = getParkingsByCategory(category);
  if (category === 'public') return undefined; // No se muestra estado para públicos
  return spots.filter(spot => spot.isAvailable).length;
};

export const getTotalCount = (category: string) => {
  return getParkingsByCategory(category).length;
};

export const getParkingById = (id: string) => {
  return parkingSpots.find(spot => spot.id === id);
};
