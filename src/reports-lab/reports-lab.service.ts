import { Injectable, NotFoundException, OnModuleInit  } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrinterService } from 'src/printer/printer.service';
import { LabReportBuilder } from 'src/documents-lab/lab-report.builder';
import { LabResultResponseDto } from './dto/lab-result.dto'
import  {
    getReportGeneralExample
} from 'src/documents-lab'

@Injectable()
export class ReportsLabService extends PrismaClient implements OnModuleInit {
    async onModuleInit() {
        await this.$connect();
        // console.log('Connected to the database');
      }
    
    constructor(private readonly printerService: PrinterService) {
        super();
      }
    async reportGeneralExample (){
        const docDefinition = getReportGeneralExample({
            name: 'Jonathan Castillo',
        });
        const doc =this.printerService.createPdf(docDefinition);
        return doc;
    }

    async reportGeneral(data: LabResultResponseDto){
        const builder = new LabReportBuilder(data);
    const docDefinition: any = builder.build();

    return this.printerService.createPdf(docDefinition);
    }
}
