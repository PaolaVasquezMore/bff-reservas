export class ReservaApi {
  id: string;
  clienteRut: string;
  clienteTelefono: string;
  clienteNombre: string;
  clienteApellido: string;
  restaurante: string;
  fecha: string;
  horaReserva: string;
  tipoComida: 'DESAYUNO' | 'ALMUERZO' | 'CENA';
  numeroPersonas: number;
  consumoBasePersona: number;
  estado: string;
  numeroMesaInterna: string;
  garzonAsignado: string;
  notasCocinaInternas: string;
  codigoSucursal: string;
}