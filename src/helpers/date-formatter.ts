export class DateFormatter {
  static formatter = new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
  });

  static getDDMMMMYYYY(date: Date): string {
    return this.formatter.format(date);   
  }


  static safeDate(dateValue?: string): string {
    if (!dateValue) return '';
  
    const date = new Date(dateValue);
  
    if (isNaN(date.getTime())) return '';
  
    return DateFormatter.getDDMMMMYYYY(date);
  }
}
