import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JingleStatus } from '@prisma/client';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async listJingles(status?: JingleStatus, search?: string) {
    return this.prisma.jingle.findMany({
      where: {
        ...(status ? { status } : {}),
        ...(search
          ? {
              OR: [
                { nomeEmpresa: { contains: search, mode: 'insensitive' } },
                { segmento: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      include: {
        user: {
          select: {
            id: true,
            nome: true,
            email: true,
            plano: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateJingleStatus(id: string, status: JingleStatus) {
    const jingle = await this.prisma.jingle.findUnique({ where: { id } });
    if (!jingle) throw new NotFoundException('Projeto não encontrado.');
    return this.prisma.jingle.update({
      where: { id },
      data: { status },
    });
  }
}
