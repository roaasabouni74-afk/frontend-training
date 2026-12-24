import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '../components/Button';

const signupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'الاسم يجب أن يكون من حرفين على الأقل')
      .max(50, 'الاسم يجب ألا يتجاوز 50 حرفاً'),
    email: z.string().trim().min(1, 'البريد الإلكتروني مطلوب').email('أدخلي بريداً إلكترونياً صحيحاً'),
    phone: z
      .string()
      .trim()
      .regex(/^09\d{8}$/, 'رقم الهاتف السوري يجب أن يبدأ بـ 09 ويتكون من 10 أرقام'),
    password: z
      .string()
      .min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل')
      .regex(/[A-Z]/, 'كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل')
      .regex(/\d/, 'كلمة المرور يجب أن تحتوي على رقم واحد على الأقل'),
    confirmPassword: z.string().min(1, 'تأكيد كلمة المرور مطلوب'),
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: 'يجب الموافقة على الشروط والأحكام',
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'تأكيد كلمة المرور غير مطابق لكلمة المرور',
    path: ['confirmPassword'],
  });

export type SignupInput = z.infer<typeof signupSchema>;

const SignupForm = () => {
  const [successMessage, setSuccessMessage] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const onSubmit = async () => {
    setSuccessMessage('');
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 2000);
    });
    setSuccessMessage('تم إنشاء الحساب بنجاح!');
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div>
        <label htmlFor="signup-name" className="mb-1 block text-sm font-medium">
          الاسم
        </label>
        <input
          id="signup-name"
          type="text"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'signup-name-error' : undefined}
          className="w-full rounded border px-3 py-2"
          {...register('name')}
        />
        {errors.name && (
          <p id="signup-name-error" role="alert" className="mt-1 text-sm text-red-400">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="signup-email" className="mb-1 block text-sm font-medium">
          البريد الإلكتروني
        </label>
        <input
          id="signup-email"
          type="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'signup-email-error' : undefined}
          className="w-full rounded border px-3 py-2"
          {...register('email')}
        />
        {errors.email && (
          <p id="signup-email-error" role="alert" className="mt-1 text-sm text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="signup-phone" className="mb-1 block text-sm font-medium">
          رقم الهاتف السوري
        </label>
        <input
          id="signup-phone"
          type="tel"
          placeholder="09XXXXXXXX"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? 'signup-phone-error' : undefined}
          className="w-full rounded border px-3 py-2"
          {...register('phone')}
        />
        {errors.phone && (
          <p id="signup-phone-error" role="alert" className="mt-1 text-sm text-red-400">
            {errors.phone.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="signup-password" className="mb-1 block text-sm font-medium">
          كلمة المرور
        </label>
        <input
          id="signup-password"
          type="password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'signup-password-error' : undefined}
          className="w-full rounded border px-3 py-2"
          {...register('password')}
        />
        {errors.password && (
          <p id="signup-password-error" role="alert" className="mt-1 text-sm text-red-400">
            {errors.password.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="signup-confirm-password" className="mb-1 block text-sm font-medium">
          تأكيد كلمة المرور
        </label>
        <input
          id="signup-confirm-password"
          type="password"
          aria-invalid={Boolean(errors.confirmPassword)}
          aria-describedby={errors.confirmPassword ? 'signup-confirm-password-error' : undefined}
          className="w-full rounded border px-3 py-2"
          {...register('confirmPassword')}
        />
        {errors.confirmPassword && (
          <p id="signup-confirm-password-error" role="alert" className="mt-1 text-sm text-red-400">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            aria-invalid={Boolean(errors.acceptTerms)}
            aria-describedby={errors.acceptTerms ? 'signup-terms-error' : undefined}
            {...register('acceptTerms')}
          />
          <span>أوافق على الشروط والأحكام</span>
        </label>
        {errors.acceptTerms && (
          <p id="signup-terms-error" role="alert" className="mt-1 text-sm text-red-400">
            {errors.acceptTerms.message}
          </p>
        )}
      </div>

      <Button type="submit" variant="primary" disabled={isSubmitting}>
        {isSubmitting ? 'جاري الإرسال...' : 'إنشاء حساب'}
      </Button>

      {successMessage && (
        <p
          role="status"
          className="rounded border border-emerald-500/40 bg-emerald-950/50 p-3 text-sm text-emerald-300"
        >
          {successMessage}
        </p>
      )}
    </form>
  );
};

export default SignupForm;
