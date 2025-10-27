import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Assinatura } from './assinatura.entity';

@Entity()
export class Plano {
  @PrimaryGeneratedColumn()
  codigo: number;

  @Column()
  nome: string;

  @Column('decimal', { precision: 10, scale: 2 })
  custoMensal: number;

  @Column()
  data: Date;

  @Column()
  descricao: string;

  @OneToMany(() => Assinatura, assinatura => assinatura.plano)
  assinaturas: Assinatura[];
}