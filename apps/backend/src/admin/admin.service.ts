import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JingleStatus } from '@prisma/client';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async updateJingleStatus(id: string, status: JingleStatus) {
    const jingle = await this.prisma.jingle.findUnique({ where: { id } });
    if (!jingle) throw new NotFoundException('Projeto não encontrado.');
    return this.prisma.jingle.update({
      where: { id },
      data: { status },
    });
  }
}
