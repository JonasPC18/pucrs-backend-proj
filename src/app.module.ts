import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cliente } from './domain/entities/cliente.entity';
import { Plano } from './domain/entities/plano.entity';
import { Assinatura } from './domain/entities/assinatura.entity';
import { ClienteRepository } from './infrastructure/repositories/cliente.repository';
import { PlanoRepository } from './infrastructure/repositories/plano.repository';
import { AssinaturaRepository } from './infrastructure/repositories/assinatura.repository';
import { GestaoService } from './application/services/gestao.service';
import { GestaoController } from './presentation/controllers/gestao.controller';
import { CLIENTE_REPOSITORY } from './domain/repositories/cliente.repository';
import { PLANO_REPOSITORY } from './domain/repositories/plano.repository';
import { ASSINATURA_REPOSITORY } from './domain/repositories/assinatura.repository';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'sql10.freesqldatabase.com',
      port: 3306,
      username: 'sql10804419',
      password: 'y3vEIftNmz',
      database: 'sql10804419',
      entities: [Cliente, Plano, Assinatura],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Cliente, Plano, Assinatura]),
  ],
  controllers: [GestaoController],
  providers: [
    GestaoService,
    {
      provide: CLIENTE_REPOSITORY,
      useClass: ClienteRepository,
    },
    {
      provide: PLANO_REPOSITORY,
      useClass: PlanoRepository,
    },
    {
      provide: ASSINATURA_REPOSITORY,
      useClass: AssinaturaRepository,
    },
  ],
})
export class AppModule {}
