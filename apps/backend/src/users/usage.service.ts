import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { getPlanBySlug, isUnlimitedPlan } from '@mks/config';

@Injectable()
export class UsageService {
  constructor(private prisma: PrismaService) {}

  private getYearMonth(): string {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  async getCurrentMonthCount(userId: string): Promise<number> {
    const yearMonth = this.getYearMonth();
    const record = await this.prisma.usageCount.findUnique({
      where: { userId_yearMonth: { userId, yearMonth } },
    });
    return record?.count ?? 0;
  }

  async getLimitForPlan(planSlug: string): Promise<number | null> {
    const plan = getPlanBySlug(planSlug);
    if (!plan) return 0;
    return plan.generationsPerMonth;
  }

  async canGenerate(userId: string, planSlug: string): Promise<{ allowed: boolean; used: number; limit: number | null }> {
    if (isUnlimitedPlan(planSlug)) {
      const used = await this.getCurrentMonthCount(userId);
      return { allowed: true, used, limit: null };
    }
    const used = await this.getCurrentMonthCount(userId);
    const limit = await this.getLimitForPlan(planSlug);
    return { allowed: used < (limit ?? 0), used, limit };
  }

  async incrementUsage(userId: string): Promise<void> {
    const yearMonth = this.getYearMonth();
    await this.prisma.usageCount.upsert({
      where: { userId_yearMonth: { userId, yearMonth } },
      create: { userId, yearMonth, count: 1 },
      update: { count: { increment: 1 } },
    });
  }
}
