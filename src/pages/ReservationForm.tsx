import { useParams, useNavigate } from 'react-router';
import { Header } from '../components/Header';
import { getParkingById } from '../data/mockData';
import { useState } from 'react';
import { useForm } from 'react-hook-form@7.55.0';
import { Calendar, Clock, CheckCircle } from 'lucide-react';
import { saveReservation, generateReservationId, isSpotReserved } from '../utils/reservations';
import { Reservation } from '../types/parking';

interface ReservationFormData {
  date: string;
  startTime: string;
  endTime: string;
}

export default function ReservationForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const parking = getParkingById(id || '');
  const [showSuccess, setShowSuccess] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<ReservationFormData>({
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      startTime: '08:00',
      endTime: '12:00',
    },
  });

  const watchDate = watch('date');
  const watchStartTime = watch('startTime');
  const watchEndTime = watch('endTime');

  if (!parking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Parqueo no encontrado</p>
      </div>
    );
  }

  const onSubmit = (data: ReservationFormData) => {
    // Validación de conflicto de horario
    if (isSpotReserved(parking.id, data.date, data.startTime, data.endTime)) {
      alert('Este espacio ya está reservado en el horario seleccionado. Por favor, elige otro horario.');
      return;
    }

    // Validación de hora de fin posterior a hora de inicio
    if (data.endTime <= data.startTime) {
      alert('La hora de fin debe ser posterior a la hora de inicio.');
      return;
    }

    const reservation: Reservation = {
      id: generateReservationId(),
      parkingSpotId: parking.id,
      parkingSpotName: parking.name,
      startTime: data.startTime,
      endTime: data.endTime,
      date: data.date,
      status: 'active',
    };

    saveReservation(reservation);
    setShowSuccess(true);

    // Redirigir después de 2 segundos
    setTimeout(() => {
      navigate('/reservations');
    }, 2000);
  };

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 30); // Permitir reservas hasta 30 días adelante
    return date.toISOString().split('T')[0];
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">¡Reserva Confirmada!</h2>
          <p className="text-gray-600 mb-1">Tu espacio ha sido reservado exitosamente</p>
          <p className="text-sm text-gray-500">Redirigiendo a tus reservas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <Header title="Reservar Espacio" showBack />

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Info del Parqueo */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <h2 className="font-semibold text-gray-900 mb-1">{parking.name}</h2>
          <p className="text-sm text-gray-600">{parking.location}</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Fecha */}
          <div className="bg-white rounded-lg shadow-sm p-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
              <Calendar className="w-4 h-4" />
              Fecha
            </label>
            <input
              type="date"
              {...register('date', { required: 'La fecha es requerida' })}
              min={getTodayDate()}
              max={getMaxDate()}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-base"
            />
            {errors.date && (
              <p className="mt-2 text-sm text-red-600">{errors.date.message}</p>
            )}
          </div>

          {/* Horario */}
          <div className="bg-white rounded-lg shadow-sm p-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-4">
              <Clock className="w-4 h-4" />
              Horario
            </label>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Hora de inicio</label>
                <select
                  {...register('startTime', { required: 'La hora de inicio es requerida' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-base"
                >
                  {Array.from({ length: 14 }, (_, i) => i + 6).map(hour => (
                    <option key={`start-${hour}`} value={`${hour.toString().padStart(2, '0')}:00`}>
                      {hour.toString().padStart(2, '0')}:00
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">Hora de fin</label>
                <select
                  {...register('endTime', { required: 'La hora de fin es requerida' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-base"
                >
                  {Array.from({ length: 14 }, (_, i) => i + 7).map(hour => (
                    <option key={`end-${hour}`} value={`${hour.toString().padStart(2, '0')}:00`}>
                      {hour.toString().padStart(2, '0')}:00
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            {errors.startTime && (
              <p className="mt-2 text-sm text-red-600">{errors.startTime.message}</p>
            )}
            {errors.endTime && (
              <p className="mt-2 text-sm text-red-600">{errors.endTime.message}</p>
            )}
          </div>

          {/* Resumen */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-semibold text-green-900 mb-2 text-sm">Resumen de Reserva</h3>
            <div className="space-y-1 text-sm text-green-800">
              <p>📅 Fecha: {new Date(watchDate + 'T00:00:00').toLocaleDateString('es-ES', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</p>
              <p>🕐 Horario: {watchStartTime} - {watchEndTime}</p>
              <p>📍 Espacio: {parking.name}</p>
            </div>
          </div>

          {/* Botón de envío */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-sm text-base"
          >
            Confirmar Reserva
          </button>
        </form>

        {/* Advertencia */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-xs text-yellow-800">
            ⚠️ Por favor, asegúrate de llegar a tiempo. Las reservas no reclamadas después de 15 minutos pueden ser liberadas automáticamente.
          </p>
        </div>
      </div>
    </div>
  );
}
