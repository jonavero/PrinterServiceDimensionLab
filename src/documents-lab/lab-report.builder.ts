import { StyleDictionary } from "pdfmake/interfaces";
import { LabResultResponseDto } from 'src/reports-lab/dto/lab-result.dto';
import { DateFormatter } from 'src/helpers';
import { headerResulSection } from "src/documents-lab/sections/header-lab.section"  ;
import { footerResulSection } from "src/documents-lab/sections/footer-lab.section"  ;


const styles: StyleDictionary = {
    orderBar: {
      fillColor: '#dfeee7',
      fontSize: 12,
      margin: [10, 5, 10, 5],
      bold: true,
      font: 'CarotSans',
    
    },
    sectionTitle: {
      color: 'white',
      bold: true,
      fontSize: 11,
      alignment: 'center',
      font: 'CarotSans',
    },
    testTitle: {
      bold: true,
      fontSize: 10,
      margin: [0, 5, 0, 2],
      font: 'CarotSans',
    },
    tableHeader: {
      bold: true,
      fillColor: '#e7f4ec',
      fontSize: 9,
      font: 'CarotSans',
    },
    normalText: {
      fontSize: 9,
      font: 'CarotSans',
    }
  
}

export class LabReportBuilder {
  constructor(private readonly data: LabResultResponseDto) {}

  build() {
    return {
      pageMargins: [40, 100, 40, 40],

      header: headerResulSection(),
      footer:  footerResulSection,

      content: [
            this.buildHeader(),
        ...this.buildDepartments()
      ],
      styles:styles,

    };
  }

  // ================= HEADER =================

  private buildHeader() {
    return {
      margin: [0, 20, 0, 0],
      
      stack: [

        // ORDEN BAR
        {
          table: {
            widths: ['*', 'auto'],
           
            body: [[
              {
                text: `N° Orden: ${this.data.data.petitionId}`,
                style: 'orderBar'
              },
              {
                text: `Fecha Facturacion:  ${ DateFormatter.safeDate(this.data.data.reportDate )}`,
                style: 'orderBar',
                alignment: 'right'
              }
            ]]
          },
          layout: 'noBorders'
        },

        // DATOS PACIENTE
        {
          table: {
            widths: ['35%', '35%','30%'],
            body: [[
              {
                stack: [
                    { text: 'Paciente', bold: true },
                    { text: String(this.data.data.patientFullName || '') },
                    {
                    text: [
                        { text: 'Edad:   ', bold: true },
                        { text: `${String(this.data.data.petitionPatientAge || '')}`},
                    ]
                    },

                    {
                        text: [
                            { text: 'Género:   ', bold: true },
                            { text: `${String(this.data.data.descriptionGender || '')}`},
                        ]
                    },

                    {
                        text: [
                            { text: 'Direccion:   ', bold: true },
                            { text: `${String(this.data.data.address || '')}`},
                        ]
                    },
                    
                  ],
                fillColor: '#e7f4ec',
                margin: [10,5,10,5]
              },
              {
                stack: [

                    {
                        text: [
                            { text: 'Documento:   ', bold: true },
                            { text: `${String(this.data.data.documentNumber || '')}`},
                        ]
                    },
                  { text: 'Doctor', bold: true },
                  { text: this.data.data.doctorDescription },
                  { text: 'Contacto del Doctor', bold: true },
                  { text: `Tel: ${this.data.data.doctorPhoneNumber}` },
                ],
                fillColor: '#e7f4ec', margin: [5,5,5,5]
               
              },
              {
                stack: [
                  { text: 'Toma de Muestra', bold: true },
                  { text: DateFormatter.safeDate( this.data.data.collectionDate) },
                  { text: 'Recepcion de muestra', bold: true },
                  { text: DateFormatter.safeDate(this.data.data.receptionDate) },
                  { text: 'Reporte', bold: true },
                  { text: DateFormatter.safeDate(this.data.data.reportDate) },
                ],
                fillColor: '#e7f4ec', margin: [5,5,5,5]
               
              }
              
            ]]
          },
          layout: 'noBorders',
          margin: [0, 5, 0, 10]
        }
      ]
    };
  }

  // ================= DEPARTAMENTOS =================

  private buildDepartments() {
    const sections: any[] = [];
    const departments =  this.data.data.deparments ?? [];

    for (const dept of departments) {

      // BARRA VERDE FUERTE
      sections.push({
        table: {
          widths: ['*'],
          body: [[
            {
              text: dept.descriptionDepto.toUpperCase(),
              style: 'sectionTitle',
              fillColor: '#0f9d58',
              margin: [0, 4, 0, 4]
            },
         
          ]]
        },
        
        layout: 'noBorders',
        margin: [0, 10, 0, 5]
      });

      sections.push({
        table: {
          headerRows: 1,
            widths: ['*', 'auto', 'auto', 'auto'],
            body: [
                [
                    { text: 'EXAMEN', style: 'tableHeader' },
                    { text: 'RESULTADO', style: 'tableHeader' },
                    { text: 'UNIDAD', style: 'tableHeader' },
                    { text: 'RANGO DE REFERENCIA', style: 'tableHeader' }
                ]
            ]
            
        },
        layout: 'noBorders',
        margin: [0, 10, 0, 5]
    });

      for (const test of dept.petitionTestInfo) {
        if (test.type =='C'){
        sections.push({
          text: test.description,
          style: 'testTitle'
        });
      }

        if (test.petitionTestResultInfo?.length) {
          sections.push(this.buildTable(test.petitionTestResultInfo));
        }
      }
    }

    return sections;
  }

  // ================= TABLA =================

  private buildTable(results: any[]) {

    return {
      table: {
    
        widths: [320, 45, 55, 55],
        body: [
      

          ...results.map(r => ([
            { text: r.descriptionComponent, fontSize: 9,margin: [5, 0, 0, 0] },

            {
              text: r.alarmId === 2 ?  r.resultsValue + ' ↓' : r.resultsValue && r.alarmId === 4 ?  r.resultsValue + ' ↑' : r.resultsValue  ,
              fontSize: 9,
              bold: r.alarmId === 2 || r.alarmId === 4,
              color: r.alarmId === 2 || r.alarmId === 4 ? 'red' : 'black',
              
              
            },

            { text: r.unit, fontSize: 9 },
            { text: r.normalReferenceValue, fontSize: 9 }
          ]))
        ]
      },

      layout: {
        hLineWidth: (i: number) => 0.5,
        vLineWidth: () => 0,
        hLineColor: () => '#cccccc'
      },

      margin: [0, 5, 0, 10]
    };
  }
}
