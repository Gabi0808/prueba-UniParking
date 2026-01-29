import { Header } from '../components/Header';
import { BottomNav } from '../components/BottomNav';
import { getActiveReservations, deleteReservation } from '../utils/reservations';
import { useState, useEffect } from 'react';
import { Reservation } from '../types/parking';
import { Calendar, Clock, MapPin, Trash2, CheckCircle2 } from 'lucide-react';

export default function MyReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [showCancelDialog, setShowCancelDialog] = useState<string | null>(null);

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = () => {
    const active = getActiveReservations();
    // Ordenar por fecha y hora
    const sorted = active.sort((a, b) => {
      const dateA = new Date(a.date + 'T' + a.startTime);
      const dateB = new Date(b.date + 'T' + b.startTime);
      return dateA.getTime() - dateB.getTime();
    });
    setReservations(sorted);
  };

  const handleCancelReservation = (id: string) => {
    deleteReservation(id);
    setShowCancelDialog(null);
    loadReservations();
  };

  const isToday = (dateString: string) => {
    const today = new Date().toISOString().split('T')[0];
    return dateString === today;
  };

  const isPast = (dateString: string, endTime: string) => {
    const reservationEnd = new Date(dateString + 'T' + endTime);
    return reservationEnd < new Date();
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title="Mis Reservas" />

      <div className="max-w-lg mx-auto px-4 py-6">
        {reservations.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No tienes reservas</h2>
            <p className="text-gray-600 mb-6">Reserva un espacio flexible para asegurar tu parqueo</p>
            <a
              href="/category/flexible"
              className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              Ver parqueos flexibles
            </a>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Tienes {reservations.length} {reservations.length === 1 ? 'reserva activa' : 'reservas activas'}
            </p>

            {reservations.map((reservation) => {
              const today = isToday(reservation.date);
              const past = isPast(reservation.date, reservation.endTime);

              return (
                <div
                  key={reservation.id}
                  className={`bg-white rounded-lg shadow-sm border-l-4 ${
                    today ? 'border-green-500' : 'border-blue-500'
                  }`}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {reservation.parkingSpotName}
                        </h3>
                        {today && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                            <CheckCircle2 className="w-3 h-3" />
                            Hoy
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => setShowCancelDialog(reservation.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                        disabled={past}
                      >
                        <Trash2 className={`w-5 h-5 ${past ? 'text-gray-300' : 'text-gray-400 group-hover:text-red-600'}`} />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {new Date(reservation.date + 'T00:00:00').toLocaleDateString('es-ES', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>
                          {reservation.startTime} - {reservation.endTime}
                        </span>
                      </div>
                    </div>

                    {today && !past && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <p className="text-xs text-green-700 font-medium">
                          ✓ Recuerda llegar con anticipación
                        </p>
                      </div>
                    )}

                    {past && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <p className="text-xs text-gray-500">
                          Esta reserva ya ha finalizado
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal de confirmación de cancelación */}
      {showCancelDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center px-4 z-50">
          <div className="bg-white rounded-lg max-w-sm w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              ¿Cancelar reserva?
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Esta acción liberará el espacio y no se puede deshacer.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelDialog(null)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Mantener
              </button>
              <button
                onClick={() => handleCancelReservation(showCancelDialog)}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Cancelar reserva
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
