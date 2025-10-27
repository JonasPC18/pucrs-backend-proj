import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Assinatura } from './assinatura.entity';

@Entity()
export class Cliente {
  @PrimaryGeneratedColumn()
  codigo: number;

  @Column()
  nome: string;

  @Column()
  email: string;

  @OneToMany(() => Assinatura, assinatura => assinatura.cliente)
  assinaturas: Assinatura[];
}