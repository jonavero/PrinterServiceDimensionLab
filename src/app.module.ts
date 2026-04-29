import { Module } from '@nestjs/common';
import { BasicReportsModule } from './basic-reports/basic-reports.module';
import { PrinterModule } from './printer/printer.module';
import { ReportsLabModule } from './reports-lab/reports-lab.module';

@Module({
  imports: [BasicReportsModule, PrinterModule, ReportsLabModule],
})
export class AppModule {}
