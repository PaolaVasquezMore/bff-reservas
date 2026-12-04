import { ReservaApi } from '../dto/reserva-api.dto';
import { ReservaDto } from '../dto/reserva.dto';

const PORCENTAJE_ABONO = { DESAYUNO: 0.1, ALMUERZO: 0.2, CENA: 0.3 };

export class ReservaMapper {
  static toDto(r: ReservaApi): ReservaDto {
    const consumoTotal = r.consumoBasePersona * r.numeroPersonas;
    return {
      id: r.id,
      cliente: `${r.clienteNombre.charAt(0).toUpperCase()}. ${r.clienteApellido}`,
      restaurante: r.restaurante,
      fechaHoraReserva: `${r.fecha} ${r.horaReserva}`,
      tipoComida: r.tipoComida.toLowerCase() as ReservaDto['tipoComida'],
      numeroPersonas: r.numeroPersonas,
      estado: r.estado,
      abonoGarantia: Math.round(consumoTotal * PORCENTAJE_ABONO[r.tipoComida]),
    };
  }

  static toDtoList(lista: ReservaApi[]): ReservaDto[] {
    return lista.map((r) => ReservaMapper.toDto(r));
  }
}