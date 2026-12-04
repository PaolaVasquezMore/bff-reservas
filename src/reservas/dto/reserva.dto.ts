export class ReservaDto {
  id: string;
  cliente: string;
  restaurante: string;
  fechaHoraReserva: string;
  tipoComida: 'desayuno' | 'almuerzo' | 'cena';
  numeroPersonas: number;
  estado: string;
  abonoGarantia: number;
}