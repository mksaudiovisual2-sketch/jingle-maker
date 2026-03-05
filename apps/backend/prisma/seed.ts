import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminSenha = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@mks.app' },
    update: {},
    create: {
      nome: 'Admin MKS',
      email: 'admin@mks.app',
      senha: adminSenha,
      plano: 'premium',
      role: 'admin',
    },
  });
  console.log('Seed: admin@mks.app criado (senha: admin123)');
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
