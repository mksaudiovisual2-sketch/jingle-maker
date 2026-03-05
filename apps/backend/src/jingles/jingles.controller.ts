import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JinglesService } from './jingles.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser, CurrentUserPayload } from '../auth/decorators/current-user.decorator';
import { CreateJingleDto } from './dto/create-jingle.dto';
import { UpdateJingleDto } from './dto/update-jingle.dto';

@Controller('jingles')
@UseGuards(JwtAuthGuard)
export class JinglesController {
  constructor(private jingles: JinglesService) {}

  @Post()
  create(@CurrentUser() user: CurrentUserPayload, @Body() dto: CreateJingleDto) {
    return this.jingles.create(user, dto);
  }

  @Get()
  findAll(@CurrentUser() user: CurrentUserPayload) {
    return this.jingles.findAll(user);
  }

  @Get('usage')
  getUsage(@CurrentUser() user: CurrentUserPayload) {
    return this.jingles.getUsage(user);
  }

  @Get(':id')
  findOne(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string) {
    return this.jingles.findOne(user, id);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: CurrentUserPayload,
    @Param('id') id: string,
    @Body() dto: UpdateJingleDto,
  ) {
    return this.jingles.update(user, id, dto);
  }

  @Post(':id/solicitar-producao')
  solicitarProducao(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string) {
    return this.jingles.solicitarProducao(user, id);
  }

  @Post(':id/regenerar')
  regenerar(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string) {
    return this.jingles.regenerate(user, id);
  }
}
