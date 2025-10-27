import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { GestaoService } from '../../application/services/gestao.service';
import { CreateAssinaturaDto } from '../dtos/create-assinatura.dto';
import { UpdatePlanoDto } from '../dtos/update-plano.dto';
import { AssinaturaResponseDto } from '../dtos/assinatura-response.dto';

@Controller('gestao')
export class GestaoController {
  constructor(private readonly gestaoService: GestaoService) {}

  @Get('clientes')
  async getClientes() {
    return await this.gestaoService.getAllClientes();
  }

  @Get('planos')
  async getPlanos() {
    return await this.gestaoService.getAllPlanos();
  }

  @Post('assinaturas')
  async createAssinatura(@Body() createAssinaturaDto: CreateAssinaturaDto) {
    const assinatura = await this.gestaoService.createAssinatura(createAssinaturaDto);
    return AssinaturaResponseDto.fromEntity(assinatura);
  }

  @Patch('planos/:idPlano')
  async updatePlano(
    @Param('idPlano', ParseIntPipe) idPlano: number,
    @Body() updatePlanoDto: UpdatePlanoDto,
  ) {
    return await this.gestaoService.updatePlano(idPlano, updatePlanoDto.custoMensal);
  }

  @Get('assinaturas/:tipo')
  async getAssinaturas(@Param('tipo') tipo: string) {
    const assinaturas = await this.gestaoService.getAssinaturasByTipo(tipo);
    return assinaturas.map(assinatura => AssinaturaResponseDto.fromEntity(assinatura));
  }

  @Get('assinaturascliente/:codcli')
  async getAssinaturasByCliente(@Param('codcli', ParseIntPipe) clienteId: number) {
    const assinaturas = await this.gestaoService.getAssinaturasByCliente(clienteId);
    return assinaturas.map(assinatura => AssinaturaResponseDto.fromEntity(assinatura));
  }

  @Get('assinaturasplano/:codplano')
  async getAssinaturasByPlano(@Param('codplano', ParseIntPipe) planoId: number) {
    const assinaturas = await this.gestaoService.getAssinaturasByPlano(planoId);
    return assinaturas.map(assinatura => AssinaturaResponseDto.fromEntity(assinatura));
  }
}
