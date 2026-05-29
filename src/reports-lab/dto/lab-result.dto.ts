export class LabResultResponseDto{
  status: string;
  description: string;
  data: LabResultDto;
}
export class LabResultDto {
    petitionId: number;
    petitionDate: string;
  
    patientFullName: string;
    descriptionGender: string;
    patientDateBirth: string;
    petitionPatientAge: string;
    documentNumber: string;
    patientPhoneNumber: string;
    address: string;
  
    collectionDate: string;
    receptionDate: string;
    reportDate: string;
  
    doctorDescription: string;
    doctorPhoneNumber: string;
  
    deparments: DepartmentDto[];
  }
  
  export class DepartmentDto {
    descriptionDepto: string;
    petitionTestInfo: TestDto[];
  }
  
  export class TestDto {
    testOrder: number;
    testId: number;
    description: string;
    acronym: string;
    type: string;
  
    // Algunos tests pueden no traer resultados
    petitionTestResultInfo?: ComponentDto[];
  }
  
  export class ComponentDto {
    orderNumber: number;
    componentId: number;
    descriptionComponent: string;
    resultsValue: string;
    normalReferenceValue: string;
    alarmId: number;
    unit: string;
  }
  