import { Injectable, Inject, BadRequestException, NotFoundException } from '@nestjs/common';
import { CreateAssinaturaDto } from '../../presentation/dtos/create-assinatura.dto';
import { Assinatura } from '../../domain/entities/assinatura.entity';
import { ASSINATURA_REPOSITORY, AssinaturaStatus } from '../../domain/repositories/assinatura.repository';
import type { IAssinaturaRepository } from '../../domain/repositories/assinatura.repository';
import { CLIENTE_REPOSITORY } from '../../domain/repositories/cliente.repository';
import type { IClienteRepository } from '../../domain/repositories/cliente.repository';
import { PLANO_REPOSITORY } from '../../domain/repositories/plano.repository';
import type { IPlanoRepository } from '../../domain/repositories/plano.repository';

@Injectable()
export class GestaoService {
  constructor(
    @Inject(ASSINATURA_REPOSITORY)
    private readonly assinaturaRepository: IAssinaturaRepository,
    @Inject(CLIENTE_REPOSITORY)
    private readonly clienteRepository: IClienteRepository,
    @Inject(PLANO_REPOSITORY)
    private readonly planoRepository: IPlanoRepository,
  ) {}

  async getAllClientes() {
    return await this.clienteRepository.findAll();
  }

  async getAllPlanos() {
    return await this.planoRepository.findAll();
  }

  async createAssinatura(createAssinaturaDto: CreateAssinaturaDto) {
    const [cliente, plano] = await Promise.all([
      this.clienteRepository.findById(createAssinaturaDto.codCli),
      this.planoRepository.findById(createAssinaturaDto.codPlano),
    ]);

    if (!cliente) {
      throw new NotFoundException('Cliente not found');
    }
    if (!plano) {
      throw new NotFoundException('Plano not found');
    }

    if (createAssinaturaDto.custoFinal <= 0) {
      throw new BadRequestException('custoFinal must be greater than zero');
    }

    const inicio = new Date();
    const fim = new Date(inicio);
    fim.setDate(fim.getDate() + 365);

    const assinatura = new Assinatura();
    assinatura.codCli = cliente.codigo;
    assinatura.codPlano = plano.codigo;
    assinatura.custoFinal = createAssinaturaDto.custoFinal;
    assinatura.descricao = createAssinaturaDto.descricao;
    assinatura.inicioFidelidade = inicio;
    assinatura.fimFidelidade = fim;
    assinatura.dataUltimoPagamento = inicio;

    return await this.assinaturaRepository.save(assinatura);
  }

  async updatePlano(id: number, custoMensal: number) {
    if (Number.isNaN(id)) {
      throw new BadRequestException('Invalid plan id');
    }
    if (custoMensal <= 0) {
      throw new BadRequestException('custoMensal must be greater than zero');
    }
    try {
      return await this.planoRepository.update(id, custoMensal);
    } catch (error) {
      if (error instanceof Error && error.message === 'Plano not found') {
        throw new NotFoundException(error.message);
      }
      throw error;
    }
  }

  async getAssinaturasByTipo(tipo: string) {
    const normalized = (tipo ?? '').trim().toUpperCase();
    switch (normalized) {
      case 'TODOS':
        return await this.assinaturaRepository.findAll();
      case 'ATIVOS':
        return await this.assinaturaRepository.findByStatus(AssinaturaStatus.ATIVO);
      case 'CANCELADOS':
        return await this.assinaturaRepository.findByStatus(AssinaturaStatus.CANCELADO);
      default:
        throw new BadRequestException('Tipo inválido. Use TODOS, ATIVOS ou CANCELADOS.');
    }
  }

  async getAssinaturasByCliente(clienteId: number) {
    if (Number.isNaN(clienteId)) {
      throw new BadRequestException('Invalid client id');
    }
    return await this.assinaturaRepository.findByCliente(clienteId);
  }

  async getAssinaturasByPlano(planoId: number) {
    if (Number.isNaN(planoId)) {
      throw new BadRequestException('Invalid plan id');
    }
    return await this.assinaturaRepository.findByPlano(planoId);
  }
}
