import { PartialType } from '@nestjs/mapped-types';
import { CreateJingleDto } from './create-jingle.dto';

export class UpdateJingleDto extends PartialType(CreateJingleDto) {}
