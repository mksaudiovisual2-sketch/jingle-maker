import { Injectable } from '@nestjs/common';
import { PLANS, type PlanConfig } from '@mks/config';

@Injectable()
export class PlansService {
  list(): PlanConfig[] {
    return Object.values(PLANS);
  }
}
