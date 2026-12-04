import { Controller, Get, Param, Query } from '@nestjs/common';
import { ReservasService } from './reservas.service';
import { ReservaMapper } from './utils/reserva.mapper';
import { ReservaDto } from './dto/reserva.dto';

@Controller('reservas')
export class ReservasController {
  constructor(private readonly reservasService: ReservasService) {}

  @Get()
  async listar(
    @Query('restaurante') restaurante?: string,
  ): Promise<ReservaDto[]> {
    const reservas = await this.reservasService.obtenerTodas(restaurante);
    return ReservaMapper.toDtoList(reservas);
  }

  @Get(':id')
  async detalle(@Param('id') id: string): Promise<ReservaDto> {
    const reserva = await this.reservasService.obtenerPorId(id);
    return ReservaMapper.toDto(reserva);
  }
}