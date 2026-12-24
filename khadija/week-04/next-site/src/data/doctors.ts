export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  city: string;
  experienceYears: number;
  bio: string;
}

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'د. سارة الحسن',
    specialty: 'طب عام',
    city: 'دمشق',
    experienceYears: 9,
    bio: 'متابعة الحالات العامة والفحوصات الدورية.',
  },
  {
    id: '2',
    name: 'د. مازن قدور',
    specialty: 'طب الأطفال',
    city: 'حلب',
    experienceYears: 12,
    bio: 'رعاية الرضع والأطفال ومتابعة النمو.',
  },
  {
    id: '3',
    name: 'د. ريم الخطيب',
    specialty: 'الجلدية',
    city: 'حمص',
    experienceYears: 7,
    bio: 'تشخيص وعلاج الأمراض الجلدية.',
  },
  {
    id: '4',
    name: 'د. طارق المصري',
    specialty: 'الأسنان',
    city: 'اللاذقية',
    experienceYears: 10,
    bio: 'علاج الأسنان والتركيبات التجميلية.',
  },
  {
    id: '5',
    name: 'د. نور العلي',
    specialty: 'العيون',
    city: 'دمشق',
    experienceYears: 8,
    bio: 'فحوصات النظر ومتابعة الشبكية.',
  },
  {
    id: '6',
    name: 'د. سامر دياب',
    specialty: 'القلبية',
    city: 'حلب',
    experienceYears: 15,
    bio: 'تقييم ضغط الدم وتخطيط القلب.',
  },
  {
    id: '7',
    name: 'د. ليلى منصور',
    specialty: 'النسائية',
    city: 'طرطوس',
    experienceYears: 11,
    bio: 'متابعة الحمل والاستشارات النسائية.',
  },
  {
    id: '8',
    name: 'د. هاني جبر',
    specialty: 'العظمية',
    city: 'حماة',
    experienceYears: 13,
    bio: 'علاج إصابات المفاصل والتأهيل الحركي.',
  },
];
