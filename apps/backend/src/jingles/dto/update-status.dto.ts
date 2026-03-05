import { IsEnum } from 'class-validator';
import { JingleStatus } from '@prisma/client';

const VALID_STATUSES: JingleStatus[] = ['draft', 'aguardando_producao', 'em_producao', 'finalizado'];

export class UpdateStatusDto {
  @IsEnum(VALID_STATUSES, { message: 'Status deve ser draft, aguardando_producao, em_producao ou finalizado' })
  status: JingleStatus;
}
