import type { User } from './objects.js';

export interface Article {
  id: number;
  title: string;
  body: string;
  published: boolean;
}

// Partial + Omit: تحديث بيانات مستخدم بدون السماح بتعديل id
export type UpdateUserInput = Partial<Omit<User, 'id'>>;

// Required: إلزام كل حقول المقال عند النشر
export type PublishedArticle = Required<Article>;

// Pick: عرض مختصر للمقال
export type ArticleCard = Pick<Article, 'id' | 'title'>;

// Omit: نموذج إنشاء مقال جديد بدون id
export type CreateArticleInput = Omit<Article, 'id'>;

// Record: خريطة حالات حسب مفتاح نصي
export type TaskStatusById = Record<string, 'todo' | 'doing' | 'done'>;

// ReturnType: استنتاج نوع ناتج دالة
export const makeArticleSummary = (article: Article) => ({
  id: article.id,
  preview: article.title.slice(0, 30),
});
export type ArticleSummary = ReturnType<typeof makeArticleSummary>;

// أمثلة استخدام عملية
export const updateUserSample: UpdateUserInput = {};
export const publishedSample: PublishedArticle = {
  id: 1,
  title: 'TypeScript',
  body: 'Generics & Utility Types',
  published: true,
};
export const cardSample: ArticleCard = { id: 1, title: 'TypeScript' };
export const createSample: CreateArticleInput = {
  title: 'مقال جديد',
  body: 'المحتوى',
  published: false,
};
export const statusesSample: TaskStatusById = { 'task-8': 'doing' };
export const summarySample: ArticleSummary = makeArticleSummary(publishedSample);

/*
 * متى أستخدم Generics بدل union؟
 * - نستخدم union عندما تكون الحالات أو القيم محدودة ومعلومة مسبقاً (مثل: "loading" | "error" أو string | number).
 * - نستخدم Generics عندما نريد حفظ العلاقة بين المدخلات والمخرجات لأي نوع يمرره المستدعي (مثل ApiResponse<T> أو first<T> أو getProp<T, K>).
 */
