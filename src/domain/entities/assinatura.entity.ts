import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Cliente } from './cliente.entity';
import { Plano } from './plano.entity';

@Entity()
export class Assinatura {
  @PrimaryGeneratedColumn()
  codigo: number;

  @Column()
  codPlano: number;

  @Column()
  codCli: number;

  @Column()
  inicioFidelidade: Date;

  @Column()
  fimFidelidade: Date;

  @Column()
  dataUltimoPagamento: Date;

  @Column('decimal', { precision: 10, scale: 2 })
  custoFinal: number;

  @Column()
  descricao: string;

  @ManyToOne(() => Cliente, cliente => cliente.assinaturas)
  cliente: Cliente;

  @ManyToOne(() => Plano, plano => plano.assinaturas)
  plano: Plano;
}