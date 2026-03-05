import { Controller, Get, UseGuards } from '@nestjs/common';
import { PlansService } from './plans.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';

@Controller('plans')
export class PlansController {
  constructor(private plans: PlansService) {}

  @Public()
  @Get()
  list() {
    return this.plans.list();
  }
}
