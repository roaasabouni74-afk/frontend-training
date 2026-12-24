import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '../components/Button';

const DRAFT_KEY = 'booking-wizard-draft';

const SPECIALTIES = [
  'طب عام',
  'قلبية',
  'أسنان',
  'عيون',
  'جلدية',
] as const;

const step1Schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'الاسم يجب أن يكون حرفين على الأقل')
    .max(50, 'الاسم يجب ألا يتجاوز 50 حرفاً'),
  birthDate: z.string().min(1, 'تاريخ الميلاد مطلوب'),
  phone: z
    .string()
    .trim()
    .regex(/^09\d{8}$/, 'رقم الهاتف يجب أن يبدأ بـ 09 ويكون 10 أرقام'),
});

const step2Schema = z.object({
  specialty: z.string().min(1, 'يرجى اختيار التخصص'),
  preferredDate: z
    .string()
    .min(1, 'التاريخ المفضل مطلوب')
    .refine((dateStr) => {
      const selected = new Date(dateStr);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selected >= today;
    }, 'التاريخ المفضل لا يمكن أن يكون في الماضي'),
  notes: z
    .string()
    .max(300, 'الملاحظات يجب ألا تتجاوز 300 حرف')
    .optional(),
});

const fullSchema = step1Schema.merge(step2Schema);

export type BookingInput = z.infer<typeof fullSchema>;

type Step = 1 | 2 | 3;

const defaultDraft: BookingInput = {
  fullName: '',
  birthDate: '',
  phone: '',
  specialty: '',
  preferredDate: '',
  notes: '',
};

function readDraft(): BookingInput {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return defaultDraft;
    return { ...defaultDraft, ...JSON.parse(raw) };
  } catch {
    return defaultDraft;
  }
}

export function BookingWizard() {
  const [step, setStep] = useState<Step>(1);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({
    resolver: zodResolver(fullSchema),
    defaultValues: readDraft(),
    mode: 'onTouched',
  });

  // حفظ المسودة تلقائياً في localStorage عند أي تعديل
  const watchedValues = watch();
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(watchedValues));
    } catch {
      // تجاهل أخطاء التخزين
    }
  }, [watchedValues]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setSelectedFile(null);
      return;
    }

    const allowedTypes = [
      'application/pdf',
      'image/png',
      'image/jpeg',
      'image/webp',
    ];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
      setFileError('الملف يجب أن يكون PDF أو صورة (PNG/JPG/WEBP)');
      setSelectedFile(null);
      e.target.value = '';
      return;
    }

    if (file.size > maxSize) {
      setFileError('حجم الملف يجب ألا يتجاوز 5 ميغابايت');
      setSelectedFile(null);
      e.target.value = '';
      return;
    }

    setSelectedFile(file);
  };

  const handleNext = async () => {
    if (step === 1) {
      const valid = await trigger(['fullName', 'birthDate', 'phone']);
      if (valid) setStep(2);
    } else if (step === 2) {
      const valid = await trigger(['specialty', 'preferredDate', 'notes']);
      if (valid && !fileError) setStep(3);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as Step);
    }
  };

  const onSubmit = async (data: BookingInput) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('تم إرسال طلب الموعد:', { ...data, file: selectedFile?.name });
    localStorage.removeItem(DRAFT_KEY);
    setSubmitted(true);
  };

  const handleReset = () => {
    reset(defaultDraft);
    setSelectedFile(null);
    setFileError('');
    setSubmitted(false);
    setStep(1);
    localStorage.removeItem(DRAFT_KEY);
  };

  const values = getValues();
  const progressPercent = step === 1 ? 33 : step === 2 ? 66 : 100;

  if (submitted) {
    return (
      <div style={{ textAlign: 'right' }}>
        <p style={{ color: '#16a34a', fontWeight: 'bold' }}>
          تم إرسال طلب الموعد بنجاح!
        </p>
        <Button type="button" variant="primary" onClick={handleReset}>
          حجز موعد جديد
        </Button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: 'right', direction: 'rtl' }}>
      {/* شريط التقدم */}
      <div style={{ marginBottom: '16px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '13px',
            marginBottom: '6px',
            color: '#94a3b8',
          }}
        >
          <span style={{ color: step >= 1 ? '#3b82f6' : undefined }}>
            1. البيانات الشخصية
          </span>
          <span style={{ color: step >= 2 ? '#3b82f6' : undefined }}>
            2. تفاصيل الموعد
          </span>
          <span style={{ color: step === 3 ? '#3b82f6' : undefined }}>
            3. الملخص والإرسال
          </span>
        </div>
        <div
          style={{
            height: '8px',
            backgroundColor: '#334155',
            borderRadius: '999px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressPercent}%`,
              height: '100%',
              backgroundColor: '#2563eb',
              transition: 'width 0.25s ease',
            }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* الخطوة 1 */}
        {step === 1 && (
          <div style={{ display: 'grid', gap: '12px' }}>
            <div>
              <label htmlFor="bw-fullName">الاسم الكامل</label>
              <br />
              <input
                id="bw-fullName"
                type="text"
                {...register('fullName')}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? 'bw-fullName-error' : undefined
                }
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              />
              {errors.fullName && (
                <p id="bw-fullName-error" style={{ color: '#ef4444', margin: '4px 0 0' }}>
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="bw-birthDate">تاريخ الميلاد</label>
              <br />
              <input
                id="bw-birthDate"
                type="date"
                {...register('birthDate')}
                aria-invalid={Boolean(errors.birthDate)}
                aria-describedby={
                  errors.birthDate ? 'bw-birthDate-error' : undefined
                }
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              />
              {errors.birthDate && (
                <p id="bw-birthDate-error" style={{ color: '#ef4444', margin: '4px 0 0' }}>
                  {errors.birthDate.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="bw-phone">رقم الهاتف</label>
              <br />
              <input
                id="bw-phone"
                type="tel"
                placeholder="09xxxxxxxx"
                {...register('phone')}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'bw-phone-error' : undefined}
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              />
              {errors.phone && (
                <p id="bw-phone-error" style={{ color: '#ef4444', margin: '4px 0 0' }}>
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>
        )}

        {/* الخطوة 2 */}
        {step === 2 && (
          <div style={{ display: 'grid', gap: '12px' }}>
            <div>
              <label htmlFor="bw-specialty">التخصص</label>
              <br />
              <select
                id="bw-specialty"
                {...register('specialty')}
                aria-invalid={Boolean(errors.specialty)}
                aria-describedby={
                  errors.specialty ? 'bw-specialty-error' : undefined
                }
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              >
                <option value="">-- اختر التخصص --</option>
                {SPECIALTIES.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
              {errors.specialty && (
                <p id="bw-specialty-error" style={{ color: '#ef4444', margin: '4px 0 0' }}>
                  {errors.specialty.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="bw-preferredDate">التاريخ المفضل</label>
              <br />
              <input
                id="bw-preferredDate"
                type="date"
                {...register('preferredDate')}
                aria-invalid={Boolean(errors.preferredDate)}
                aria-describedby={
                  errors.preferredDate ? 'bw-preferredDate-error' : undefined
                }
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              />
              {errors.preferredDate && (
                <p
                  id="bw-preferredDate-error"
                  style={{ color: '#ef4444', margin: '4px 0 0' }}
                >
                  {errors.preferredDate.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="bw-notes">ملاحظات (حتى 300 حرف)</label>
              <br />
              <textarea
                id="bw-notes"
                rows={3}
                {...register('notes')}
                aria-invalid={Boolean(errors.notes)}
                aria-describedby={errors.notes ? 'bw-notes-error' : undefined}
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              />
              {errors.notes && (
                <p id="bw-notes-error" style={{ color: '#ef4444', margin: '4px 0 0' }}>
                  {errors.notes.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="bw-file">رفع ملف (PDF أو صورة حتى 5 ميغابايت)</label>
              <br />
              <input
                id="bw-file"
                type="file"
                accept=".pdf,image/*"
                onChange={handleFileChange}
                style={{ marginTop: '4px' }}
              />
              {selectedFile && (
                <p style={{ color: '#22c55e', fontSize: '13px', margin: '4px 0 0' }}>
                  تم اختيار الملف: {selectedFile.name}
                </p>
              )}
              {fileError && (
                <p style={{ color: '#ef4444', margin: '4px 0 0' }}>{fileError}</p>
              )}
            </div>
          </div>
        )}

        {/* الخطوة 3: الملخص قبل الإرسال النهائي */}
        {step === 3 && (
          <div
            style={{
              backgroundColor: '#1e293b',
              padding: '12px',
              borderRadius: '8px',
              display: 'grid',
              gap: '6px',
            }}
          >
            <h3 style={{ margin: '0 0 8px 0' }}>ملخص طلب الموعد</h3>
            <p style={{ margin: 0 }}>
              <strong>الاسم:</strong> {values.fullName}
            </p>
            <p style={{ margin: 0 }}>
              <strong>تاريخ الميلاد:</strong> {values.birthDate}
            </p>
            <p style={{ margin: 0 }}>
              <strong>الهاتف:</strong> {values.phone}
            </p>
            <p style={{ margin: 0 }}>
              <strong>التخصص:</strong> {values.specialty}
            </p>
            <p style={{ margin: 0 }}>
              <strong>التاريخ المفضل:</strong> {values.preferredDate}
            </p>
            <p style={{ margin: 0 }}>
              <strong>ملاحظات:</strong> {values.notes?.trim() || 'لا توجد'}
            </p>
            <p style={{ margin: 0 }}>
              <strong>الملف المرفق:</strong> {selectedFile?.name || 'لا يوجد'}
            </p>
          </div>
        )}

        {/* أزرار التنقل */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '16px',
          }}
        >
          {step > 1 ? (
            <Button type="button" variant="secondary" onClick={handlePrev}>
              السابق
            </Button>
          ) : (
            <span />
          )}

          {step < 3 ? (
            <Button type="button" variant="primary" onClick={handleNext}>
              التالي
            </Button>
          ) : (
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? 'جاري الإرسال...' : 'تأكيد وإرسال الطلب'}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}