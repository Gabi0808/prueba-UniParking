import { MapPin, Calendar, Zap, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { BottomNav } from '../components/BottomNav';
import { categoryInfo, getAvailableCount, getTotalCount } from '../data/mockData';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white px-4 pt-6 pb-8">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-bold mb-2">UniParking</h1>
          <p className="text-blue-100 text-sm">Sistema de Gestión de Estacionamiento</p>
        </div>
      </div>

      {/* Estadísticas Globales */}
      <div className="max-w-lg mx-auto px-4 -mt-4">
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">Disponibilidad Global</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-green-600">
                {getAvailableCount('flexible')}
              </div>
              <div className="text-xs text-gray-600 mt-1">Flexibles Disponibles</div>
              <div className="text-xs text-gray-500">de {getTotalCount('flexible')} totales</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-orange-600">
                {getAvailableCount('quick')}
              </div>
              <div className="text-xs text-gray-600 mt-1">Rápidos Disponibles</div>
              <div className="text-xs text-gray-500">de {getTotalCount('quick')} totales</div>
            </div>
          </div>
        </div>

        {/* Categorías de Parqueo */}
        <div className="space-y-3 mb-6">
          <h2 className="text-sm font-semibold text-gray-700 px-1">Categorías de Parqueo</h2>
          
          {categoryInfo.map((category) => {
            const Icon = category.icon === 'MapPin' ? MapPin : category.icon === 'Calendar' ? Calendar : Zap;
            const available = getAvailableCount(category.type);
            const total = getTotalCount(category.type);
            
            return (
              <Link
                key={category.type}
                to={`/category/${category.type}`}
                className="block bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`${category.color} rounded-lg p-2.5 flex-shrink-0`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-1">{category.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{category.description}</p>
                      {available !== undefined ? (
                        <div className="flex items-center gap-2">
                          <div className="flex-1">
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${category.color} transition-all`}
                                style={{ width: `${(available / total) * 100}%` }}
                              />
                            </div>
                          </div>
                          <span className="text-xs font-medium text-gray-700">
                            {available}/{total}
                          </span>
                        </div>
                      ) : (
                        <div className="text-xs text-gray-500">
                          {total} espacios disponibles
                        </div>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Información Adicional */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2 text-sm">💡 Consejos</h3>
          <ul className="space-y-1 text-xs text-blue-800">
            <li>• Reserva con anticipación para asegurar tu espacio</li>
            <li>• Los parqueos rápidos son ideales para trámites cortos</li>
            <li>• Comparte vehículo para contribuir a la movilidad sostenible</li>
          </ul>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
