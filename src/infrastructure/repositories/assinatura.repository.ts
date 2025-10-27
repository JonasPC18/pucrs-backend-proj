import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan, LessThanOrEqual } from 'typeorm';
import { Assinatura } from '../../domain/entities/assinatura.entity';
import { IAssinaturaRepository, AssinaturaStatus } from '../../domain/repositories/assinatura.repository';

@Injectable()
export class AssinaturaRepository implements IAssinaturaRepository {
  constructor(
    @InjectRepository(Assinatura)
    private readonly repository: Repository<Assinatura>,
  ) {}

  async findAll(): Promise<Assinatura[]> {
    return await this.repository.find({
      relations: ['cliente', 'plano'],
    });
  }

  async findByStatus(status: AssinaturaStatus): Promise<Assinatura[]> {
    const currentDate = new Date();
    if (status === AssinaturaStatus.ATIVO) {
      return await this.repository.find({
        where: { fimFidelidade: MoreThan(currentDate) },
        relations: ['cliente', 'plano'],
      });
    } else {
      return await this.repository.find({
        where: { fimFidelidade: LessThanOrEqual(currentDate) },
        relations: ['cliente', 'plano'],
      });
    }
  }

  async findByCliente(clienteId: number): Promise<Assinatura[]> {
    return await this.repository.find({
      where: { codCli: clienteId },
      relations: ['cliente', 'plano'],
    });
  }

  async findByPlano(planoId: number): Promise<Assinatura[]> {
    return await this.repository.find({
      where: { codPlano: planoId },
      relations: ['cliente', 'plano'],
    });
  }

  async save(assinatura: Partial<Assinatura>): Promise<Assinatura> {
    return await this.repository.save(assinatura);
  }

  async update(id: number, assinatura: Partial<Assinatura>): Promise<Assinatura> {
    await this.repository.update(id, assinatura);
    const updated = await this.repository.findOne({ 
      where: { codigo: id }, 
      relations: ['cliente', 'plano'] 
    });
    if (!updated) {
      throw new Error('Assinatura not found');
    }
    return updated;
  }
}