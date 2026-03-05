import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator';

const VALID_PLANS = ['start', 'pro', 'premium'] as const;

export class RegisterDto {
  @IsString()
  @MinLength(2, { message: 'Nome deve ter pelo menos 2 caracteres' })
  nome: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6, { message: 'Senha deve ter pelo menos 6 caracteres' })
  senha: string;

  @IsString()
  @IsEnum(VALID_PLANS, { message: 'Plano deve ser start, pro ou premium' })
  plano: (typeof VALID_PLANS)[number];
}
