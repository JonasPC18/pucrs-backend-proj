import { createConnection } from 'typeorm';
import { Cliente } from '../../../domain/entities/cliente.entity';
import { Plano } from '../../../domain/entities/plano.entity';
import { Assinatura } from '../../../domain/entities/assinatura.entity';

async function seed() {
  const connection = await createConnection({
    type: 'mysql',
    host: 'sql10.freesqldatabase.com',
    port: 3306,
    username: 'sql10804419',
    password: 'y3vEIftNmz',
    database: 'sql10804419',
    entities: [Cliente, Plano, Assinatura],
    synchronize: true,
  });

  // Create 10 clients
  const clientes: Cliente[] = [];
  for (let i = 1; i <= 10; i++) {
    const cliente = new Cliente();
    cliente.nome = `Cliente ${i}`;
    cliente.email = `cliente${i}@example.com`;
    clientes.push(await connection.manager.save(cliente));
  }

  // Create 5 plans
  const planos: Plano[] = [];
  const planoTypes = [
    { nome: 'Basico', custoMensal: 49.99, descricao: 'Internet 50MB + TV Basica' },
    { nome: 'Premium', custoMensal: 99.99, descricao: 'Internet 200MB + TV Premium' },
    { nome: 'Ultra', custoMensal: 149.99, descricao: 'Internet 500MB + TV Premium + Telefone' },
    { nome: 'Fibra', custoMensal: 199.99, descricao: 'Internet Fibra 1GB + TV Premium + Telefone' },
    { nome: 'Empresarial', custoMensal: 299.99, descricao: 'Internet Fibra 2GB Dedicada + Telefone' },
  ];

  for (const planoType of planoTypes) {
    const plano = new Plano();
    plano.nome = planoType.nome;
    plano.custoMensal = planoType.custoMensal;
    plano.descricao = planoType.descricao;
    plano.data = new Date();
    planos.push(await connection.manager.save(plano));
  }

  // Create 5 subscriptions
  for (let i = 0; i < 5; i++) {
    const assinatura = new Assinatura();
    assinatura.codCli = clientes[i].codigo;
    assinatura.codPlano = planos[i].codigo;
    assinatura.custoFinal = planos[i].custoMensal * 0.8; // 20% discount
    assinatura.descricao = 'Assinatura inicial com desconto de fidelidade';
    assinatura.inicioFidelidade = new Date();
    assinatura.fimFidelidade = new Date(new Date().setFullYear(new Date().getFullYear() + 1));
    assinatura.dataUltimoPagamento = new Date();
    await connection.manager.save(assinatura);
  }

  await connection.close();
  console.log('Database seeded successfully!');
}

seed().catch(error => {
  console.error('Error seeding database:', error);
  process.exit(1);
});
