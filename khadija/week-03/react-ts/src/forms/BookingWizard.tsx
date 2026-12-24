// import { useState } from 'react';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { z } from 'zod';
// import Button from '../components/Button';
// import useLocalStorage from '../hooks/useLocalStorage';

// const MAX_FILE_SIZE = 5 * 1024 * 1024;
// const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

// const isNotPastDate = (value: string): boolean => {
//   if (!value) return false;
//   const selected = new Date(`${value}T00:00:00`);
//   const today = new Date();
//   today.setHours(0, 0, 0, 0);
//   return selected >= today;
// };

// const step1Schema = z.object({
//   fullName: z
//     .string()
//     .trim()
//     .min(2, 'الاسم الكامل يجب أن يكون من حرفين على الأقل')
//     .max(80, 'الاسم الكامل يجب ألا يتجاوز 80 حرفاً'),
//   birthDate: z.string().min(1, 'تاريخ الميلاد مطلوب'),
//   phone: z
//     .string()
//     .trim()
//     .regex(/^09\d{8}$/, 'رقم الهاتف السوري يجب أن يبدأ بـ 09 ويتكون من 10 أرقام'),
// });

// const step2Schema = z.object({
//   specialty: z.string().min(1, 'يرجى اختيار التخصص من القائمة'),
//   preferredDate: z
//     .string()
//     .min(1, 'التاريخ المفضّل مطلوب')
//     .refine(isNotPastDate, 'التاريخ المفضّل لا يمكن أن يكون في الماضي'),
//   notes: z
//     .string()
//     .trim()
//     .max(300, 'الملاحظات يجب ألا تتجاوز 300 حرف')
//     .optional()
//     .or(z.literal('')),
//   attachmentName: z.string().optional(),
//   attachmentSize: z.number().optional(),
//   attachmentType: z.string().optional(),
// });

// const bookingSchema = step1Schema.merge(step2Schema);

// export type BookingInput = z.infer<typeof bookingSchema>;

// interface DraftData {
//   step: 1 | 2 | 3;
//   values: BookingInput;
// }

// const INITIAL_VALUES: BookingInput = {
//   fullName: '',
//   birthDate: '',
//   phone: '',
//   specialty: '',
//   preferredDate: '',
//   notes: '',
//   attachmentName: '',
//   attachmentSize: 0,
//   attachmentType: '',
// };

// const SPECIALTIES = ['طب عام', 'طب الأطفال', 'الجلدية', 'الأسنان', 'العيون'];

// const BookingWizard = () => {
//   const [draft, setDraft] = useLocalStorage<DraftData>('khadija-booking-wizard-draft', {
//     step: 1,
//     values: INITIAL_VALUES,
//   });

//   const [step, setStep] = useState<1 | 2 | 3>(draft.step);
//   const [fileError, setFileError] = useState<string>('');
//   const [submittedData, setSubmittedData] = useState<BookingInput | null>(null);
//   const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

//   const {
//     register,
//     handleSubmit,
//     trigger,
//     watch,
//     setValue,
//     reset,
//     formState: { errors },
//   } = useForm<BookingInput>({
//     resolver: zodResolver(bookingSchema),
//     mode: 'onTouched',
//     defaultValues: { ...INITIAL_VALUES, ...draft.values },
//   });

//   const watchedValues = watch();

//   const persistDraft = (nextStep: 1 | 2 | 3, nextValues: BookingInput) => {
//     setDraft({
//       step: nextStep,
//       values: {
//         ...nextValues,
//         attachmentName: nextValues.attachmentName ?? '',
//         attachmentSize: nextValues.attachmentSize ?? 0,
//         attachmentType: nextValues.attachmentType ?? '',
//       },
//     });
//   };

//   const handleNextFromStep1 = async () => {
//     const valid = await trigger(['fullName', 'birthDate', 'phone']);
//     if (!valid) return;
//     setStep(2);
//     persistDraft(2, watch());
//   };

//   const handleNextFromStep2 = async () => {
//     const valid = await trigger(['specialty', 'preferredDate', 'notes']);
//     if (!valid || fileError) return;
//     setStep(3);
//     persistDraft(3, watch());
//   };

//   const handleBack = () => {
//     const prevStep: 1 | 2 = step === 3 ? 2 : 1;
//     setStep(prevStep);
//     persistDraft(prevStep, watch());
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     setFileError('');

//     if (!file) {
//       setValue('attachmentName', '');
//       setValue('attachmentSize', 0);
//       setValue('attachmentType', '');
//       return;
//     }

//     const isAllowedType =
//       ALLOWED_MIME_TYPES.includes(file.type) || file.name.toLowerCase().endsWith('.pdf');

//     if (!isAllowedType) {
//       setFileError('يُسمح برفع ملف PDF أو صورة (JPG, PNG, WEBP) فقط');
//       e.target.value = '';
//       return;
//     }

//     if (file.size > MAX_FILE_SIZE) {
//       setFileError('حجم الملف يجب ألا يتجاوز 5 ميغابايت');
//       e.target.value = '';
//       return;
//     }

//     setValue('attachmentName', file.name);
//     setValue('attachmentSize', file.size);
//     setValue('attachmentType', file.type || 'application/pdf');
//     persistDraft(step, watch());
//   };

//   const onSubmit = async (data: BookingInput) => {
//     if (fileError) return;
//     setIsSubmitting(true);
//     await new Promise<void>((resolve) => {
//       setTimeout(resolve, 1000);
//     });
//     setSubmittedData(data);
//     setIsSubmitting(false);
//     setDraft({ step: 1, values: INITIAL_VALUES });
//     reset(INITIAL_VALUES);
//     setStep(1);
//   };

//   const progressPercent = step === 1 ? 33 : step === 2 ? 66 : 100;

//   return (
//     <div className="space-y-5">
//       <div className="space-y-2">
//         <div className="flex items-center justify-between text-sm text-slate-300">
//           <span>
//             {step === 1 && 'الخطوة 1 من 3: البيانات الشخصية'}
//             {step === 2 && 'الخطوة 2 من 3: تفاصيل الموعد'}
//             {step === 3 && 'الخطوة 3 من 3: الملخص والتأكيد'}
//           </span>
//           <span>{progressPercent}%</span>
//         </div>
//         <div className="h-2 w-full overflow-hidden rounded bg-slate-700">
//           <div
//             className="h-full bg-blue-500 transition-all duration-300"
//             style={{ width: `${progressPercent}%` }}
//           />
//         </div>
//       </div>

//       {submittedData && (
//         <div
//           role="status"
//           className="rounded border border-emerald-500/40 bg-emerald-950/50 p-3 text-sm text-emerald-300"
//         >
//           تم تأكيد حجز الموعد بنجاح باسم {submittedData.fullName} ({submittedData.specialty} —{' '}
//           {submittedData.preferredDate}).
//         </div>
//       )}

//       <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
//         {step === 1 && (
//           <div className="space-y-4">
//             <div>
//               <label htmlFor="booking-fullname" className="mb-1 block text-sm font-medium">
//                 الاسم الكامل
//               </label>
//               <input
//                 id="booking-fullname"
//                 type="text"
//                 aria-invalid={Boolean(errors.fullName)}
//                 aria-describedby={errors.fullName ? 'booking-fullname-error' : undefined}
//                 className="w-full rounded border px-3 py-2"
//                 {...register('fullName', {
//                   onChange: () => persistDraft(1, watch()),
//                 })}
//               />
//               {errors.fullName && (
//                 <p id="booking-fullname-error" role="alert" className="mt-1 text-sm text-red-400">
//                   {errors.fullName.message}
//                 </p>
//               )}
//             </div>

//             <div>
//               <label htmlFor="booking-birthdate" className="mb-1 block text-sm font-medium">
//                 تاريخ الميلاد
//               </label>
//               <input
//                 id="booking-birthdate"
//                 type="date"
//                 aria-invalid={Boolean(errors.birthDate)}
//                 aria-describedby={errors.birthDate ? 'booking-birthdate-error' : undefined}
//                 className="w-full rounded border px-3 py-2"
//                 {...register('birthDate', {
//                   onChange: () => persistDraft(1, watch()),
//                 })}
//               />
//               {errors.birthDate && (
//                 <p id="booking-birthdate-error" role="alert" className="mt-1 text-sm text-red-400">
//                   {errors.birthDate.message}
//                 </p>
//               )}
//             </div>

//             <div>
//               <label htmlFor="booking-phone" className="mb-1 block text-sm font-medium">
//                 رقم الهاتف
//               </label>
//               <input
//                 id="booking-phone"
//                 type="tel"
//                 placeholder="09XXXXXXXX"
//                 aria-invalid={Boolean(errors.phone)}
//                 aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
//                 className="w-full rounded border px-3 py-2"
//                 {...register('phone', {
//                   onChange: () => persistDraft(1, watch()),
//                 })}
//               />
//               {errors.phone && (
//                 <p id="booking-phone-error" role="alert" className="mt-1 text-sm text-red-400">
//                   {errors.phone.message}
//                 </p>
//               )}
//             </div>

//             <div className="flex justify-end">
//               <Button type="button" variant="primary" onClick={handleNextFromStep1}>
//                 التالي
//               </Button>
//             </div>
//           </div>
//         )}

//         {step === 2 && (
//           <div className="space-y-4">
//             <div>
//               <label htmlFor="booking-specialty" className="mb-1 block text-sm font-medium">
//                 التخصص
//               </label>
//               <select
//                 id="booking-specialty"
//                 aria-invalid={Boolean(errors.specialty)}
//                 aria-describedby={errors.specialty ? 'booking-specialty-error' : undefined}
//                 className="w-full rounded border bg-slate-900 px-3 py-2 text-white"
//                 {...register('specialty', {
//                   onChange: () => persistDraft(2, watch()),
//                 })}
//               >
//                 <option value="">اختر التخصص</option>
//                 {SPECIALTIES.map((item) => (
//                   <option key={item} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//               {errors.specialty && (
//                 <p id="booking-specialty-error" role="alert" className="mt-1 text-sm text-red-400">
//                   {errors.specialty.message}
//                 </p>
//               )}
//             </div>

//             <div>
//               <label htmlFor="booking-date" className="mb-1 block text-sm font-medium">
//                 التاريخ المفضّل للموعد
//               </label>
//               <input
//                 id="booking-date"
//                 type="date"
//                 aria-invalid={Boolean(errors.preferredDate)}
//                 aria-describedby={errors.preferredDate ? 'booking-date-error' : undefined}
//                 className="w-full rounded border px-3 py-2"
//                 {...register('preferredDate', {
//                   onChange: () => persistDraft(2, watch()),
//                 })}
//               />
//               {errors.preferredDate && (
//                 <p id="booking-date-error" role="alert" className="mt-1 text-sm text-red-400">
//                   {errors.preferredDate.message}
//                 </p>
//               )}
//             </div>

//             <div>
//               <label htmlFor="booking-notes" className="mb-1 block text-sm font-medium">
//                 ملاحظات (حتى 300 حرف)
//               </label>
//               <textarea
//                 id="booking-notes"
//                 rows={3}
//                 aria-invalid={Boolean(errors.notes)}
//                 aria-describedby={errors.notes ? 'booking-notes-error' : undefined}
//                 className="w-full rounded border px-3 py-2"
//                 {...register('notes', {
//                   onChange: () => persistDraft(2, watch()),
//                 })}
//               />
//               {errors.notes && (
//                 <p id="booking-notes-error" role="alert" className="mt-1 text-sm text-red-400">
//                   {errors.notes.message}
//                 </p>
//               )}
//             </div>

//             <div>
//               <label htmlFor="booking-file" className="mb-1 block text-sm font-medium">
//                 رفع ملف (PDF أو صورة حتى 5 MB)
//               </label>
//               <input
//                 id="booking-file"
//                 type="file"
//                 accept=".pdf,image/*"
//                 aria-invalid={Boolean(fileError)}
//                 aria-describedby={fileError ? 'booking-file-error' : undefined}
//                 onChange={handleFileChange}
//                 className="w-full rounded border px-3 py-2 text-sm"
//               />
//               {watchedValues.attachmentName && !fileError && (
//                 <p className="mt-1 text-xs text-slate-300">
//                   الملف المحدد: {watchedValues.attachmentName} (
//                   {((watchedValues.attachmentSize ?? 0) / (1024 * 1024)).toFixed(2)} MB)
//                 </p>
//               )}
//               {fileError && (
//                 <p id="booking-file-error" role="alert" className="mt-1 text-sm text-red-400">
//                   {fileError}
//                 </p>
//               )}
//             </div>

//             <div className="flex justify-between">
//               <Button type="button" variant="secondary" onClick={handleBack}>
//                 السابق
//               </Button>
//               <Button type="button" variant="primary" onClick={handleNextFromStep2}>
//                 التالي
//               </Button>
//             </div>
//           </div>
//         )}

//         {step === 3 && (
//           <div className="space-y-4">
//             <div className="space-y-2 rounded border border-slate-700 p-4 text-sm">
//               <h3 className="font-semibold">ملخص طلب الموعد</h3>
//               <p>الاسم الكامل: {watchedValues.fullName}</p>
//               <p>تاريخ الميلاد: {watchedValues.birthDate}</p>
//               <p>رقم الهاتف: {watchedValues.phone}</p>
//               <p>التخصص: {watchedValues.specialty}</p>
//               <p>التاريخ المفضّل: {watchedValues.preferredDate}</p>
//               <p>الملاحظات: {watchedValues.notes || 'لا توجد ملاحظات'}</p>
//               <p>
//                 الملف المرفق:{' '}
//                 {watchedValues.attachmentName
//                   ? `${watchedValues.attachmentName} (${((watchedValues.attachmentSize ?? 0) / (1024 * 1024)).toFixed(2)} MB)`
//                   : 'لا يوجد ملف'}
//               </p>
//             </div>

//             <div className="flex justify-between">
//               <Button type="button" variant="secondary" onClick={handleBack}>
//                 السابق
//               </Button>
//               <Button type="submit" variant="primary" disabled={isSubmitting}>
//                 {isSubmitting ? 'جاري التأكيد...' : 'تأكيد وإرسال الموعد'}
//               </Button>
//             </div>
//           </div>
//         )}
//       </form>
//     </div>
//   );
// };

// export default BookingWizard;

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '../components/Button';
import useLocalStorage from '../hooks/useLocalStorage';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

const isNotPastDate = (value: string): boolean => {
  if (!value) return false;
  const selected = new Date(`${value}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selected >= today;
};

const step1Schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'الاسم الكامل يجب أن يكون من حرفين على الأقل')
    .max(80, 'الاسم الكامل يجب ألا يتجاوز 80 حرفاً'),
  birthDate: z.string().min(1, 'تاريخ الميلاد مطلوب'),
  phone: z
    .string()
    .trim()
    .regex(/^09\d{8}$/, 'رقم الهاتف السوري يجب أن يبدأ بـ 09 ويتكون من 10 أرقام'),
});

const step2Schema = z.object({
  specialty: z.string().min(1, 'يرجى اختيار التخصص من القائمة'),
  preferredDate: z
    .string()
    .min(1, 'التاريخ المفضّل مطلوب')
    .refine(isNotPastDate, 'التاريخ المفضّل لا يمكن أن يكون في الماضي'),
  notes: z
    .string()
    .trim()
    .max(300, 'الملاحظات يجب ألا تتجاوز 300 حرف')
    .optional()
    .or(z.literal('')),
  attachmentName: z.string().optional(),
  attachmentSize: z.number().optional(),
  attachmentType: z.string().optional(),
});

const bookingSchema = step1Schema.merge(step2Schema);

export type BookingInput = z.infer<typeof bookingSchema>;

interface DraftData {
  step: 1 | 2 | 3;
  values: BookingInput;
}

const INITIAL_VALUES: BookingInput = {
  fullName: '',
  birthDate: '',
  phone: '',
  specialty: '',
  preferredDate: '',
  notes: '',
  attachmentName: '',
  attachmentSize: 0,
  attachmentType: '',
};

const SPECIALTIES = ['طب عام', 'طب الأطفال', 'الجلدية', 'الأسنان', 'العيون'];

const inputClasses =
  'w-full rounded-lg border border-slate-600 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 aria-[invalid=true]:border-rose-500 aria-[invalid=true]:focus:ring-rose-500/30';

const labelClasses = 'mb-1.5 block text-sm font-medium text-slate-200';
const errorClasses = 'mt-1.5 text-xs font-medium text-rose-400';

const BookingWizard = () => {
  const [draft, setDraft] = useLocalStorage<DraftData>('khadija-booking-wizard-draft', {
    step: 1,
    values: INITIAL_VALUES,
  });

  const [step, setStep] = useState<1 | 2 | 3>(draft.step);
  const [fileError, setFileError] = useState<string>('');
  const [submittedData, setSubmittedData] = useState<BookingInput | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    mode: 'onTouched',
    defaultValues: { ...INITIAL_VALUES, ...draft.values },
  });

  const watchedValues = watch();

  const persistDraft = (nextStep: 1 | 2 | 3, nextValues: BookingInput) => {
    setDraft({
      step: nextStep,
      values: {
        ...nextValues,
        attachmentName: nextValues.attachmentName ?? '',
        attachmentSize: nextValues.attachmentSize ?? 0,
        attachmentType: nextValues.attachmentType ?? '',
      },
    });
  };

  const handleNextFromStep1 = async () => {
    const valid = await trigger(['fullName', 'birthDate', 'phone']);
    if (!valid) return;
    setStep(2);
    persistDraft(2, watch());
  };

  const handleNextFromStep2 = async () => {
    const valid = await trigger(['specialty', 'preferredDate', 'notes']);
    if (!valid || fileError) return;
    setStep(3);
    persistDraft(3, watch());
  };

  const handleBack = () => {
    const prevStep: 1 | 2 = step === 3 ? 2 : 1;
    setStep(prevStep);
    persistDraft(prevStep, watch());
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError('');

    if (!file) {
      setValue('attachmentName', '');
      setValue('attachmentSize', 0);
      setValue('attachmentType', '');
      return;
    }

    const isAllowedType =
      ALLOWED_MIME_TYPES.includes(file.type) || file.name.toLowerCase().endsWith('.pdf');

    if (!isAllowedType) {
      setFileError('يُسمح برفع ملف PDF أو صورة (JPG, PNG, WEBP) فقط');
      e.target.value = '';
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setFileError('حجم الملف يجب ألا يتجاوز 5 ميغابايت');
      e.target.value = '';
      return;
    }

    setValue('attachmentName', file.name);
    setValue('attachmentSize', file.size);
    setValue('attachmentType', file.type || 'application/pdf');
    persistDraft(step, watch());
  };

  const onSubmit = async (data: BookingInput) => {
    if (fileError) return;
    setIsSubmitting(true);
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 1000);
    });
    setSubmittedData(data);
    setIsSubmitting(false);
    setDraft({ step: 1, values: INITIAL_VALUES });
    reset(INITIAL_VALUES);
    setStep(1);
  };

  const progressPercent = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <div
      dir="rtl"
      className="space-y-6 rounded-xl border border-slate-700/80 bg-slate-950/60 p-5 text-right"
    >
      <div className="space-y-2.5 rounded-lg border border-slate-800 bg-slate-900/70 p-3.5">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="font-medium text-slate-200">
            {step === 1 && 'الخطوة 1 من 3: البيانات الشخصية'}
            {step === 2 && 'الخطوة 2 من 3: تفاصيل الموعد'}
            {step === 3 && 'الخطوة 3 من 3: الملخص والتأكيد'}
          </span>
          <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-300">
            {progressPercent}%
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-l from-sky-400 to-blue-600 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {submittedData && (
        <div
          role="status"
          className="rounded-lg border border-emerald-500/40 bg-emerald-950/50 px-4 py-3 text-sm text-emerald-200"
        >
          تم تأكيد حجز الموعد بنجاح باسم{' '}
          <span className="font-semibold text-emerald-100">{submittedData.fullName}</span> (
          {submittedData.specialty} — {submittedData.preferredDate}).
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label htmlFor="booking-fullname" className={labelClasses}>
                الاسم الكامل
              </label>
              <input
                id="booking-fullname"
                type="text"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'booking-fullname-error' : undefined}
                className={inputClasses}
                {...register('fullName', {
                  onChange: () => persistDraft(1, watch()),
                })}
              />
              {errors.fullName && (
                <p id="booking-fullname-error" role="alert" className={errorClasses}>
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="booking-birthdate" className={labelClasses}>
                تاريخ الميلاد
              </label>
              <input
                id="booking-birthdate"
                type="date"
                aria-invalid={Boolean(errors.birthDate)}
                aria-describedby={errors.birthDate ? 'booking-birthdate-error' : undefined}
                className={inputClasses}
                {...register('birthDate', {
                  onChange: () => persistDraft(1, watch()),
                })}
              />
              {errors.birthDate && (
                <p id="booking-birthdate-error" role="alert" className={errorClasses}>
                  {errors.birthDate.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="booking-phone" className={labelClasses}>
                رقم الهاتف
              </label>
              <input
                id="booking-phone"
                type="tel"
                placeholder="09XXXXXXXX"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                className={inputClasses}
                {...register('phone', {
                  onChange: () => persistDraft(1, watch()),
                })}
              />
              {errors.phone && (
                <p id="booking-phone-error" role="alert" className={errorClasses}>
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <Button type="button" variant="primary" onClick={handleNextFromStep1}>
                التالي
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label htmlFor="booking-specialty" className={labelClasses}>
                التخصص
              </label>
              <select
                id="booking-specialty"
                aria-invalid={Boolean(errors.specialty)}
                aria-describedby={errors.specialty ? 'booking-specialty-error' : undefined}
                className={inputClasses}
                {...register('specialty', {
                  onChange: () => persistDraft(2, watch()),
                })}
              >
                <option value="">اختر التخصص</option>
                {SPECIALTIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.specialty && (
                <p id="booking-specialty-error" role="alert" className={errorClasses}>
                  {errors.specialty.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="booking-date" className={labelClasses}>
                التاريخ المفضّل للموعد
              </label>
              <input
                id="booking-date"
                type="date"
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={errors.preferredDate ? 'booking-date-error' : undefined}
                className={inputClasses}
                {...register('preferredDate', {
                  onChange: () => persistDraft(2, watch()),
                })}
              />
              {errors.preferredDate && (
                <p id="booking-date-error" role="alert" className={errorClasses}>
                  {errors.preferredDate.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="booking-notes" className={labelClasses}>
                ملاحظات (حتى 300 حرف)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                aria-invalid={Boolean(errors.notes)}
                aria-describedby={errors.notes ? 'booking-notes-error' : undefined}
                className={`${inputClasses} resize-y`}
                {...register('notes', {
                  onChange: () => persistDraft(2, watch()),
                })}
              />
              {errors.notes && (
                <p id="booking-notes-error" role="alert" className={errorClasses}>
                  {errors.notes.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="booking-file" className={labelClasses}>
                رفع ملف (PDF أو صورة حتى 5 MB)
              </label>
              <input
                id="booking-file"
                type="file"
                accept=".pdf,image/*"
                aria-invalid={Boolean(fileError)}
                aria-describedby={fileError ? 'booking-file-error' : undefined}
                onChange={handleFileChange}
                className={`${inputClasses} file:ml-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-slate-700 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-slate-100 hover:file:bg-slate-600`}
              />
              {watchedValues.attachmentName && !fileError && (
                <p className="mt-1.5 text-xs text-slate-300">
                  الملف المحدد: {watchedValues.attachmentName} (
                  {((watchedValues.attachmentSize ?? 0) / (1024 * 1024)).toFixed(2)} MB)
                </p>
              )}
              {fileError && (
                <p id="booking-file-error" role="alert" className={errorClasses}>
                  {fileError}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <Button type="button" variant="secondary" onClick={handleBack}>
                السابق
              </Button>
              <Button type="button" variant="primary" onClick={handleNextFromStep2}>
                التالي
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="space-y-2.5 rounded-xl border border-slate-700/80 bg-slate-900/80 p-4 text-sm text-slate-200">
              <h3 className="border-b border-slate-800 pb-2 text-base font-semibold text-white">
                ملخص طلب الموعد
              </h3>
              <p>
                <span className="text-slate-400">الاسم الكامل:</span> {watchedValues.fullName}
              </p>
              <p>
                <span className="text-slate-400">تاريخ الميلاد:</span> {watchedValues.birthDate}
              </p>
              <p>
                <span className="text-slate-400">رقم الهاتف:</span> {watchedValues.phone}
              </p>
              <p>
                <span className="text-slate-400">التخصص:</span> {watchedValues.specialty}
              </p>
              <p>
                <span className="text-slate-400">التاريخ المفضّل:</span>{' '}
                {watchedValues.preferredDate}
              </p>
              <p>
                <span className="text-slate-400">الملاحظات:</span>{' '}
                {watchedValues.notes || 'لا توجد ملاحظات'}
              </p>
              <p>
                <span className="text-slate-400">الملف المرفق:</span>{' '}
                {watchedValues.attachmentName
                  ? `${watchedValues.attachmentName} (${((watchedValues.attachmentSize ?? 0) / (1024 * 1024)).toFixed(2)} MB)`
                  : 'لا يوجد ملف'}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <Button type="button" variant="secondary" onClick={handleBack}>
                السابق
              </Button>
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? 'جاري التأكيد...' : 'تأكيد وإرسال الموعد'}
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default BookingWizard;
