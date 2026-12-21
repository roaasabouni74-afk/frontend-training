export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'auditor';
  bio?: string;
}

// 1. Partial و Omit: لتحديث بيانات المستخدم بدون السماح بتغيير المعرف id
export type UpdateUserInput = Partial<Omit<User, 'id'>>;

export function updateUser(user: User, updates: UpdateUserInput): User {
  return { ...user, ...updates };
}

// 2. Required: للتأكد من تعبئة جميع الحقول حتى الاختيارية مثل bio
export type CompleteUserProfile = Required<User>;

export function publishProfile(profile: CompleteUserProfile): string {
  return `${profile.name} - ${profile.bio}`;
}

// 3. Pick: لاختيار حقول محددة فقط لعرض بطاقة مختصرة
export type UserPreview = Pick<User, 'id' | 'name'>;

export function createUserPreview(user: User): UserPreview {
  return { id: user.id, name: user.name };
}

// 4. Record: لربط كل دور بنص وصفي باللغة العربية
export type RoleLabels = Record<User['role'], string>;

export const roleLabels: RoleLabels = {
  admin: 'مدير النظام',
  user: 'مستخدم',
  auditor: 'مدقق',
};

// 5. ReturnType: لاستخراج نوع القيمة الراجعة من دالة دون إعادة كتابته
export function createSession(user: User) {
  return {
    userId: user.id,
    displayName: user.name,
    active: true,
  };
}

export type SessionInfo = ReturnType<typeof createSession>;

export function formatSessionStatus(session: SessionInfo): string {
  return session.active ? `جلسة نشطة للمستخدم ${session.displayName}` : 'جلسة غير نشطة';
}