import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Plano } from '../../domain/entities/plano.entity';
import { IPlanoRepository } from '../../domain/repositories/plano.repository';

@Injectable()
export class PlanoRepository implements IPlanoRepository {
  constructor(
    @InjectRepository(Plano)
    private readonly repository: Repository<Plano>,
  ) {}

  async findAll(): Promise<Plano[]> {
    return await this.repository.find();
  }

  async findById(id: number): Promise<Plano | null> {
    return await this.repository.findOne({ where: { codigo: id } });
  }

  async save(plano: Plano): Promise<Plano> {
    return await this.repository.save(plano);
  }

  async update(id: number, custoMensal: number): Promise<Plano> {
    await this.repository.update(id, { custoMensal });
    const updated = await this.findById(id);
    if (!updated) {
      throw new Error('Plano not found');
    }
    return updated;
  }
}