import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import axios from 'axios';
import { ReservaApi } from './dto/reserva-api.dto';

@Injectable()
export class ReservasService {
  private readonly baseUrl = 'http://localhost:3001/api/reservas';

  async obtenerTodas(restaurante?: string): Promise<ReservaApi[]> {
    try {
      const { data } = await axios.get<ReservaApi[]>(this.baseUrl);
      if (!restaurante) return data;
      return data.filter(
        (r) => r.restaurante.toLowerCase() === restaurante.toLowerCase(),
      );
    } catch (error) {
      throw new InternalServerErrorException(
        'Error al consultar el servicio de reservas',
      );
    }
  }

  async obtenerPorId(id: string): Promise<ReservaApi> {
    try {
      const { data } = await axios.get<ReservaApi>(`${this.baseUrl}/${id}`);
      return data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new NotFoundException(`Reserva ${id} no encontrada`);
      }
      throw new InternalServerErrorException(
        'Error al consultar el servicio de reservas',
      );
    }
  }
}