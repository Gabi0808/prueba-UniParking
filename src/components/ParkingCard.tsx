import { MapPin, Clock, Building2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { ParkingSpot } from '../types/parking';

interface ParkingCardProps {
  parking: ParkingSpot;
  showStatus?: boolean;
}

export function ParkingCard({ parking, showStatus = true }: ParkingCardProps) {
  const isPublic = parking.category === 'public';
  const isAvailable = parking.isAvailable ?? true;

  return (
    <Link
      to={`/parking/${parking.id}`}
      className="block bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200"
    >
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">{parking.name}</h3>
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{parking.location}</span>
            </div>
          </div>
          {showStatus && !isPublic && (
            <div className="flex-shrink-0">
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                  isAvailable
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {isAvailable ? 'Disponible' : 'Ocupado'}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 text-xs text-gray-500">
          {parking.faculty && (
            <div className="flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5" />
              <span>{parking.faculty}</span>
            </div>
          )}
          {parking.maxDuration && (
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Máx. {parking.maxDuration} min</span>
            </div>
          )}
          {parking.floor && (
            <div className="flex items-center gap-1">
              <span>Piso {parking.floor}</span>
            </div>
          )}
        </div>

        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-600">
            {parking.category === 'public' && 'Sin reserva'}
            {parking.category === 'flexible' && 'Reservable'}
            {parking.category === 'quick' && 'Estadía corta'}
          </span>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </Link>
  );
}
