import { useParams, Link } from 'react-router';
import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { getParkingById } from '../data/mockData';
import { MapPin, Clock, Building2, Calendar, CheckCircle2, XCircle, Layers } from 'lucide-react';

export default function ParkingDetail() {
  const { id } = useParams<{ id: string }>();
  const parking = getParkingById(id || '');

  if (!parking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Parqueo no encontrado</p>
      </div>
    );
  }

  const isPublic = parking.category === 'public';
  const isFlexible = parking.category === 'flexible';
  const isQuick = parking.category === 'quick';
  const isAvailable = parking.isAvailable ?? true;

  const categoryLabels = {
    public: 'Público',
    flexible: 'Flexible',
    quick: 'Rápido',
  };

  const categoryColors = {
    public: 'bg-blue-100 text-blue-700',
    flexible: 'bg-green-100 text-green-700',
    quick: 'bg-orange-100 text-orange-700',
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <Header title="Detalle del Parqueo" showBack />

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Estado y Nombre */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{parking.name}</h1>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${categoryColors[parking.category]}`}>
                {categoryLabels[parking.category]}
              </span>
            </div>
            {!isPublic && (
              <div className="flex-shrink-0">
                {isAvailable ? (
                  <CheckCircle2 className="w-12 h-12 text-green-500" />
                ) : (
                  <XCircle className="w-12 h-12 text-red-500" />
                )}
              </div>
            )}
          </div>

          {!isPublic && (
            <div className={`mt-4 p-3 rounded-lg ${isAvailable ? 'bg-green-50' : 'bg-red-50'}`}>
              <p className={`text-sm font-medium ${isAvailable ? 'text-green-800' : 'text-red-800'}`}>
                {isAvailable ? '✓ Espacio disponible para reservar' : '✗ Espacio actualmente ocupado'}
              </p>
            </div>
          )}
        </div>

        {/* Información del Parqueo */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <h2 className="font-semibold text-gray-900 mb-4">Información</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-700">Ubicación</p>
                <p className="text-sm text-gray-600">{parking.location}</p>
              </div>
            </div>

            {parking.faculty && (
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Facultad / Área</p>
                  <p className="text-sm text-gray-600">{parking.faculty}</p>
                </div>
              </div>
            )}

            {parking.floor && (
              <div className="flex items-start gap-3">
                <Layers className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Piso</p>
                  <p className="text-sm text-gray-600">Nivel {parking.floor}</p>
                </div>
              </div>
            )}

            {parking.maxDuration && (
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Duración Máxima</p>
                  <p className="text-sm text-gray-600">{parking.maxDuration} minutos</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Características según tipo */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-4">
          <h2 className="font-semibold text-gray-900 mb-4">Características</h2>
          
          {isPublic && (
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Sin necesidad de reserva</p>
              <p>• Disponibilidad por orden de llegada</p>
              <p>• Sin límite de tiempo</p>
              <p>• Acceso libre durante horario universitario</p>
            </div>
          )}

          {isFlexible && (
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Requiere reserva previa</p>
              <p>• Selecciona tu horario de uso</p>
              <p>• Espacio garantizado durante tu reserva</p>
              <p>• Ideal para jornadas completas</p>
            </div>
          )}

          {isQuick && (
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Estadía máxima: {parking.maxDuration} minutos</p>
              <p>• Ideal para trámites rápidos</p>
              <p>• No requiere reserva</p>
              <p>• Alta rotación de espacios</p>
            </div>
          )}
        </div>

        {/* Botón de acción */}
        {isFlexible && isAvailable && (
          <Link
            to={`/reserve/${parking.id}`}
            className="block w-full bg-green-600 text-white text-center py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-sm"
          >
            <Calendar className="w-5 h-5 inline-block mr-2 -mt-0.5" />
            Reservar este espacio
          </Link>
        )}

        {isFlexible && !isAvailable && (
          <div className="w-full bg-gray-200 text-gray-500 text-center py-4 rounded-lg font-semibold">
            No disponible actualmente
          </div>
        )}

        {(isPublic || isQuick) && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
            <p>
              {isPublic && 'Este parqueo no requiere reserva. Dirígete directamente al área.'}
              {isQuick && 'Este parqueo es de estadía corta. No requiere reserva, solo dirígete al área y recuerda el tiempo máximo permitido.'}
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
