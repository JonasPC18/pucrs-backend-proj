import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from '../../domain/entities/cliente.entity';
import { IClienteRepository } from '../../domain/repositories/cliente.repository';

@Injectable()
export class ClienteRepository implements IClienteRepository {
  constructor(
    @InjectRepository(Cliente)
    private readonly repository: Repository<Cliente>,
  ) {}

  async findAll(): Promise<Cliente[]> {
    return await this.repository.find();
  }

  async findById(id: number): Promise<Cliente | null> {
    return await this.repository.findOne({ where: { codigo: id } });
  }

  async save(cliente: Cliente): Promise<Cliente> {
    return await this.repository.save(cliente);
  }
}