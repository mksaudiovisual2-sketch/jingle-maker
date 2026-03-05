import { Body, Controller, Get, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UpdateStatusDto } from '../jingles/dto/update-status.dto';
import { JingleStatus } from '@prisma/client';

@Controller('admin/jingles')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminController {
  constructor(private admin: AdminService) {}

  @Get()
  list(
    @Query('status') status?: JingleStatus,
    @Query('q') q?: string,
  ) {
    return this.admin.listJingles(status, q);
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateStatusDto) {
    return this.admin.updateJingleStatus(id, dto.status);
  }
}
