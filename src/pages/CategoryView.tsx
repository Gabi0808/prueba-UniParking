import { useParams } from 'react-router';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { ParkingCard } from '../components/ParkingCard';
import { getParkingsByCategory, categoryInfo, getAvailableCount, getTotalCount } from '../data/mockData';
import { ParkingCategory } from '../types/parking';
import { MapPin, Calendar, Zap, Filter } from 'lucide-react';
import { useState } from 'react';

export default function CategoryView() {
  const { type } = useParams<{ type: string }>();
  const parkingList = getParkingsByCategory(type || '');
  const category = categoryInfo.find(c => c.type === type);
  const [filterAvailable, setFilterAvailable] = useState(false);

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Categoría no encontrada</p>
      </div>
    );
  }

  const Icon = category.icon === 'MapPin' ? MapPin : category.icon === 'Calendar' ? Calendar : Zap;
  const available = getAvailableCount(type as ParkingCategory);
  const total = getTotalCount(type as ParkingCategory);
  const isPublic = type === 'public';

  const filteredParkings = filterAvailable && !isPublic
    ? parkingList.filter(p => p.isAvailable)
    : parkingList;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title={category.title} showBack />

      <div className="max-w-lg mx-auto">
        {/* Info Card */}
        <div className={`${category.color} text-white px-4 py-6`}>
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-white/20 rounded-lg p-2.5">
              <Icon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-white/90 mb-1">{category.description}</p>
              {available !== undefined ? (
                <div className="text-2xl font-bold">
                  {available} de {total} disponibles
                </div>
              ) : (
                <div className="text-2xl font-bold">
                  {total} espacios
                </div>
              )}
            </div>
          </div>

          {!isPublic && (
            <div className="bg-white/10 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Mostrar solo disponibles</span>
                <button
                  onClick={() => setFilterAvailable(!filterAvailable)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    filterAvailable ? 'bg-white' : 'bg-white/30'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-blue-600 transition-transform ${
                      filterAvailable ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Lista de Parqueos */}
        <div className="px-4 py-4">
          {isPublic && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
              <p className="text-xs text-blue-800">
                ℹ️ Los parqueos públicos no muestran disponibilidad en tiempo real. Disponibilidad por orden de llegada.
              </p>
            </div>
          )}

          <div className="space-y-3">
            {filteredParkings.length > 0 ? (
              filteredParkings.map((parking) => (
                <ParkingCard
                  key={parking.id}
                  parking={parking}
                  showStatus={!isPublic}
                />
              ))
            ) : (
              <div className="text-center py-12">
                <Filter className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">No hay espacios disponibles con el filtro actual</p>
                <button
                  onClick={() => setFilterAvailable(false)}
                  className="mt-3 text-blue-600 text-sm font-medium"
                >
                  Limpiar filtro
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
