import { Controller,Post, Get, Param, Res,Body  } from '@nestjs/common';
import { ReportsLabService } from './reports-lab.service';
import { Response } from 'express';
import { LabResultResponseDto } from './dto/lab-result.dto'

@Controller('reports-lab')
export class ReportsLabController {
  constructor(private readonly reportsLabService: ReportsLabService) {}


  @Get()
  async reportGeneralExample(@Res() response: Response){
    const pdfDoc = this.reportsLabService.reportGeneralExample();

    response.setHeader('Content-Type', 'application/pdf');
    (await pdfDoc).info.Title ='Result Lab';
    (await pdfDoc).pipe(response);
    (await pdfDoc).end();

  }

  @Post('reportGeneral')
  async reportGeneral(@Body() body:LabResultResponseDto,@Res() response: Response,){

    const pdfDoc = this.reportsLabService.reportGeneral(body);

    response.setHeader('Content-Type', 'application/pdf; charset=utf-8');
    (await pdfDoc).info.Title ='Result Lab';
    (await pdfDoc).pipe(response);
    (await pdfDoc).end();


    return this.reportsLabService.reportGeneral(body)
  }

}
