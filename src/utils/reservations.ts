import { Reservation } from '../types/parking';

const STORAGE_KEY = 'uniparking_reservations';

export const getReservations = (): Reservation[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveReservation = (reservation: Reservation): void => {
  const reservations = getReservations();
  reservations.push(reservation);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
};

export const deleteReservation = (id: string): void => {
  const reservations = getReservations();
  const filtered = reservations.filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const getActiveReservations = (): Reservation[] => {
  return getReservations().filter(r => r.status === 'active');
};

export const isSpotReserved = (spotId: string, date: string, startTime: string, endTime: string): boolean => {
  const reservations = getActiveReservations();
  return reservations.some(r => {
    if (r.parkingSpotId !== spotId || r.date !== date) return false;
    
    // Check for time overlap
    const existingStart = r.startTime;
    const existingEnd = r.endTime;
    
    return (
      (startTime >= existingStart && startTime < existingEnd) ||
      (endTime > existingStart && endTime <= existingEnd) ||
      (startTime <= existingStart && endTime >= existingEnd)
    );
  });
};

export const generateReservationId = (): string => {
  return `RES-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
