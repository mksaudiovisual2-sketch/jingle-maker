import { IsEnum, IsString, MinLength } from 'class-validator';
import { JingleEstilo } from '@prisma/client';

export class CreateJingleDto {
  @IsString()
  @MinLength(2, { message: 'Nome da empresa é obrigatório' })
  nomeEmpresa: string;

  @IsString()
  @MinLength(2, { message: 'Segmento é obrigatório' })
  segmento: string;

  @IsEnum(['animado', 'emocional', 'moderno'], { message: 'Estilo deve ser animado, emocional ou moderno' })
  estilo: JingleEstilo;

  @IsString()
  @MinLength(2, { message: 'Público-alvo é obrigatório' })
  publicoAlvo: string;

  @IsString()
  diferenciais: string; // pode ser vazio
}
