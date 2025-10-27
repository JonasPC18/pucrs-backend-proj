import { Plano } from '../entities/plano.entity';

export const PLANO_REPOSITORY = Symbol('PLANO_REPOSITORY');

export interface IPlanoRepository {
  findAll(): Promise<Plano[]>;
  findById(id: number): Promise<Plano | null>;
  save(plano: Plano): Promise<Plano>;
  update(id: number, custoMensal: number): Promise<Plano>;
}
