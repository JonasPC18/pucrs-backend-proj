import { Assinatura } from '../entities/assinatura.entity';

export enum AssinaturaStatus {
  ATIVO = 'ATIVO',
  CANCELADO = 'CANCELADO',
}

export const ASSINATURA_REPOSITORY = Symbol('ASSINATURA_REPOSITORY');

export interface IAssinaturaRepository {
  findAll(): Promise<Assinatura[]>;
  findByStatus(status: AssinaturaStatus): Promise<Assinatura[]>;
  findByCliente(clienteId: number): Promise<Assinatura[]>;
  findByPlano(planoId: number): Promise<Assinatura[]>;
  save(assinatura: Partial<Assinatura>): Promise<Assinatura>;
  update(id: number, assinatura: Partial<Assinatura>): Promise<Assinatura>;
}
