import { Module } from '@nestjs/common';
import { JinglesController } from './jingles.controller';
import { JinglesService } from './jingles.service';
import { JingleGeneratorService } from './jingle-generator.service';

@Module({
  controllers: [JinglesController],
  providers: [JinglesService, JingleGeneratorService],
  exports: [JinglesService, JingleGeneratorService],
})
export class JinglesModule {}
