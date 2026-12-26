export interface Clinic {
  id: string;
  name: string;
  specialty: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  description: string;
}

export const CLINICS: Clinic[] = [
  {
    id: 'clinic-1',
    name: 'عيادة الشفاء العامة',
    specialty: 'طب عام',
    city: 'دمشق',
    address: 'المزة - شارع الجلاء',
    phone: '011-6110001',
    hours: 'السبت - الخميس: 9:00 ص - 6:00 م',
    description: 'رعاية صحية أولية وفحوصات دورية للأسرة.',
  },
  {
    id: 'clinic-2',
    name: 'مركز القلب التخصصي',
    specialty: 'قلبية',
    city: 'حلب',
    address: 'الجميلية - ساحة سعد الله الجابري',
    phone: '021-2220002',
    hours: 'الأحد - الخميس: 10:00 ص - 7:00 م',
    description: 'تخطيط قلب وإيكو ومتابعة أمراض الشرايين.',
  },
  {
    id: 'clinic-3',
    name: 'عيادة الابتسامة للأسنان',
    specialty: 'أسنان',
    city: 'حمص',
    address: 'الوعر - الشارع الرئيسي',
    phone: '031-2440003',
    hours: 'السبت - الخميس: 9:30 ص - 5:30 م',
    description: 'علاج تحفظي، تبييض، وزراعة أسنان.',
  },
  {
    id: 'clinic-4',
    name: 'مركز النور للعيون',
    specialty: 'عيون',
    city: 'اللاذقية',
    address: 'الأميركان - قرب الدوار',
    phone: '041-2230004',
    hours: 'الاثنين - السبت: 9:00 ص - 4:00 م',
    description: 'فحص النظر، الشبكية، والعدسات الطبية.',
  },
  {
    id: 'clinic-5',
    name: 'عيادة الصفاء الجلدية',
    specialty: 'جلدية',
    city: 'طرطوس',
    address: 'الكورنيش - بناء رقم 14',
    phone: '043-2310005',
    hours: 'السبت - الأربعاء: 11:00 ص - 6:00 م',
    description: 'علاج الأمراض الجلدية والعناية بالبشرة.',
  },
  {
    id: 'clinic-6',
    name: 'عيادة الأمل للأطفال',
    specialty: 'أطفال',
    city: 'دمشق',
    address: 'أبو رمانة - ساحة المدفع',
    phone: '011-3330006',
    hours: 'يومياً: 10:00 ص - 8:00 م',
    description: 'متابعة نمو الرضع واللقاحات والاستشارات.',
  },
  {
    id: 'clinic-7',
    name: 'مركز العظام والمفاصل',
    specialty: 'عظام',
    city: 'حماة',
    address: 'الحاضر - شارع العاصي',
    phone: '033-2510007',
    hours: 'الأحد - الخميس: 9:00 ص - 4:00 م',
    description: 'إصابات الملاعب، العلاج الفيزيائي، والمفاصل.',
  },
  {
    id: 'clinic-8',
    name: 'عيادة الحياة النسائية',
    specialty: 'نسائية',
    city: 'دمشق',
    address: 'الشعلان - مقابل الحديقة',
    phone: '011-4450008',
    hours: 'السبت - الخميس: 10:00 ص - 5:00 م',
    description: 'متابعة الحمل والاستشارات الوقائية.',
  },
];

export function getClinicById(id: string): Clinic | undefined {
  return CLINICS.find((clinic) => clinic.id === id);
}
export async function fetchClinicDetails(id: string): Promise<Clinic | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  if (id === 'error') {
    throw new Error('خطأ مقصود أثناء جلب تفاصيل العيادة (id=error).');
  }
  return getClinicById(id);
}
