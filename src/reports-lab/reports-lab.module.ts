import { Module } from '@nestjs/common';
import { ReportsLabService } from './reports-lab.service';
import { ReportsLabController } from './reports-lab.controller';
import { PrinterModule } from 'src/printer/printer.module';

@Module({
  controllers: [ReportsLabController],
  providers: [ReportsLabService],
  imports: [PrinterModule],
})
export class ReportsLabModule {}
