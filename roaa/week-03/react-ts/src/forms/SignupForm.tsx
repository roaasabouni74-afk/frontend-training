import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const signupSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'الاسم يجب أن يكون بين 2 و 50 حرفاً')
      .max(50, 'الاسم يجب أن يكون بين 2 و 50 حرفاً'),
    email: z.string().trim().email('بريد إلكتروني غير صالح'),
    phone: z
      .string()
      .trim()
      .regex(/^09\d{8}$/, 'رقم الهاتف يجب أن يبدأ بـ 09 ويكون 10 أرقام'),
    password: z
      .string()
      .min(8, '8 أحرف على الأقل')
      .regex(/[A-Z]/, 'يجب أن يحتوي على حرف كبير')
      .regex(/\d/, 'يجب أن يحتوي على رقم'),
    confirmPassword: z.string().min(1, 'تأكيد كلمة المرور مطلوب'),
    acceptTerms: z
      .boolean()
      .refine((v) => v === true, { message: 'يجب الموافقة على الشروط' }),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'كلمة المرور غير متطابقة',
    path: ['confirmPassword'],
  });

export type SignupInput = z.infer<typeof signupSchema>;

export function SignupForm() {
  const [done, setDone] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const onSubmit = async (data: SignupInput) => {
    setDone('');
    await new Promise((r) => setTimeout(r, 1000));
    setDone(`تم إنشاء الحساب: ${data.fullName}`);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label htmlFor="fullName">الاسم</label>
      <input
        id="fullName"
        aria-invalid={!!errors.fullName}
        aria-describedby={errors.fullName ? 'err-name' : undefined}
        {...register('fullName')}
      />
      {errors.fullName && (
        <p id="err-name" role="alert">
          {errors.fullName.message}
        </p>
      )}

      <label htmlFor="email">البريد</label>
      <input
        id="email"
        type="email"
        aria-invalid={!!errors.email}
        aria-describedby={errors.email ? 'err-email' : undefined}
        {...register('email')}
      />
      {errors.email && (
        <p id="err-email" role="alert">
          {errors.email.message}
        </p>
      )}

      <label htmlFor="phone">الهاتف</label>
      <input
        id="phone"
        aria-invalid={!!errors.phone}
        aria-describedby={errors.phone ? 'err-phone' : undefined}
        {...register('phone')}
      />
      {errors.phone && (
        <p id="err-phone" role="alert">
          {errors.phone.message}
        </p>
      )}

      <label htmlFor="password">كلمة المرور</label>
      <input
        id="password"
        type="password"
        aria-invalid={!!errors.password}
        aria-describedby={errors.password ? 'err-pass' : undefined}
        {...register('password')}
      />
      {errors.password && (
        <p id="err-pass" role="alert">
          {errors.password.message}
        </p>
      )}

      <label htmlFor="confirmPassword">تأكيد كلمة المرور</label>
      <input
        id="confirmPassword"
        type="password"
        aria-invalid={!!errors.confirmPassword}
        aria-describedby={errors.confirmPassword ? 'err-conf' : undefined}
        {...register('confirmPassword')}
      />
      {errors.confirmPassword && (
        <p id="err-conf" role="alert">
          {errors.confirmPassword.message}
        </p>
      )}

      <label htmlFor="acceptTerms">
        <input
          id="acceptTerms"
          type="checkbox"
          aria-invalid={!!errors.acceptTerms}
          aria-describedby={errors.acceptTerms ? 'err-terms' : undefined}
          {...register('acceptTerms')}
        />
        الموافقة على الشروط
      </label>
      {errors.acceptTerms && (
        <p id="err-terms" role="alert">
          {errors.acceptTerms.message}
        </p>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'جاري الإرسال...' : 'إنشاء حساب'}
      </button>
      {done && <p role="status">{done}</p>}
    </form>
  );
}