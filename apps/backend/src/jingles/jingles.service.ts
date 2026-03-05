import { Injectable, ForbiddenException, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JingleGeneratorService } from './jingle-generator.service';
import { UsageService } from '../users/usage.service';
import { CurrentUserPayload } from '../auth/decorators/current-user.decorator';
import { CreateJingleDto } from './dto/create-jingle.dto';
import { UpdateJingleDto } from './dto/update-jingle.dto';

@Injectable()
export class JinglesService {
  constructor(
    private prisma: PrismaService,
    private generator: JingleGeneratorService,
    private usage: UsageService,
  ) {}

  async create(user: CurrentUserPayload, dto: CreateJingleDto) {
    const { allowed } = await this.usage.canGenerate(user.id, user.plano);
    if (!allowed) throw new ForbiddenException('Limite de gerações do plano atingido para este mês.');

    const letraEstruturada = this.generator.generate({
      nomeEmpresa: dto.nomeEmpresa,
      segmento: dto.segmento,
      estilo: dto.estilo,
      publicoAlvo: dto.publicoAlvo,
      diferenciais: dto.diferenciais || '',
    });

    const jingle = await this.prisma.jingle.create({
      data: {
        userId: user.id,
        nomeEmpresa: dto.nomeEmpresa,
        segmento: dto.segmento,
        estilo: dto.estilo,
        publicoAlvo: dto.publicoAlvo,
        diferenciais: dto.diferenciais || '',
        letraGerada: letraEstruturada.raw,
        status: 'draft',
      },
    });

    await this.usage.incrementUsage(user.id);

    return { ...jingle, letraEstruturada };
  }

  async findAll(user: CurrentUserPayload) {
    return this.prisma.jingle.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(user: CurrentUserPayload, id: string) {
    const jingle = await this.prisma.jingle.findFirst({
      where: { id, userId: user.id },
    });
    if (!jingle) throw new NotFoundException('Projeto não encontrado.');
    return jingle;
  }

  async update(user: CurrentUserPayload, id: string, dto: UpdateJingleDto) {
    await this.findOne(user, id);
    return this.prisma.jingle.update({
      where: { id },
      data: dto,
    });
  }

  async solicitarProducao(user: CurrentUserPayload, id: string) {
    const jingle = await this.findOne(user, id);
    if (!jingle.letraGerada) throw new BadRequestException('Projeto ainda não possui letra gerada.');
    if (jingle.status !== 'draft') throw new BadRequestException('Só é possível solicitar produção para projetos em rascunho.');

    return this.prisma.jingle.update({
      where: { id },
      data: { status: 'aguardando_producao' },
    });
  }

  async getUsage(user: CurrentUserPayload) {
    return this.usage.canGenerate(user.id, user.plano);
  }

  async regenerate(user: CurrentUserPayload, id: string) {
    const jingle = await this.findOne(user, id);

    if (jingle.status !== 'draft') {
      throw new BadRequestException('Só é possível regerar letras para projetos em rascunho.');
    }

    const { allowed } = await this.usage.canGenerate(user.id, user.plano);
    if (!allowed) {
      throw new ForbiddenException('Limite de gerações do plano atingido para este mês.');
    }

    const letraEstruturada = this.generator.generate({
      nomeEmpresa: jingle.nomeEmpresa,
      segmento: jingle.segmento,
      estilo: jingle.estilo,
      publicoAlvo: jingle.publicoAlvo,
      diferenciais: jingle.diferenciais,
    });

    const updated = await this.prisma.jingle.update({
      where: { id: jingle.id },
      data: {
        letraGerada: letraEstruturada.raw,
        status: 'draft',
      },
    });

    await this.usage.incrementUsage(user.id);

    return { ...updated, letraEstruturada };
  }
}
