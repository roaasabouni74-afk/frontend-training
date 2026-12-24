import React, { useReducer, useState } from 'react';
import Button from './components/Button';
import Card from './components/Card';
import List from './components/List';
import SignupForm from './forms/SignupForm';
import BookingWizard from './forms/BookingWizard';
import useFetch from './hooks/useFetch';
import useLocalStorage from './hooks/useLocalStorage';
import type { CartAction, CartItem, User } from './types';

interface Product {
  id: number;
  name: string;
  price: number;
}

interface DummyProduct {
  id: number;
  title: string;
  price: number;
}

interface ProductsResponse {
  products: DummyProduct[];
}

type ViewMode = 'grid' | 'list';

const PRODUCTS: Product[] = [
  { id: 1, name: 'دفتر ملاحظات', price: 12 },
  { id: 2, name: 'قلم حبر', price: 5 },
];

const cartReducer = (state: CartItem[], action: CartAction): CartItem[] => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }
    case 'REMOVE_ITEM':
      return state.filter((item) => item.id !== action.payload.id);
    case 'UPDATE_QTY':
      if (action.payload.quantity <= 0) {
        return state.filter((item) => item.id !== action.payload.id);
      }
      return state.map((item) =>
        item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item,
      );
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
};

const App = () => {
  const [user, setUser] = useState<User | null>(null);
  const [nameInput, setNameInput] = useState<string>('');
  const [emailInput, setEmailInput] = useState<string>('');
  const [cart, dispatch] = useReducer(cartReducer, []);

  const [viewMode, setViewMode] = useLocalStorage<ViewMode>('khadija-products-view-mode', 'grid');
  const {
    data: catalogData,
    loading: catalogLoading,
    error: catalogError,
    refetch: refetchCatalog,
  } = useFetch<ProductsResponse>('https://dummyjson.com/products');

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNameInput(e.target.value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmailInput(e.target.value);
  };

  const handleUserSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!nameInput.trim() || !emailInput.trim()) return;
    setUser({
      id: Date.now(),
      name: nameInput.trim(),
      email: emailInput.trim(),
    });
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <Card title="نموذج المستخدم" subtitle="اختبار useState والأحداث">
        <form onSubmit={handleUserSubmit} className="space-y-3">
          <input
            type="text"
            value={nameInput}
            onChange={handleNameChange}
            placeholder="الاسم"
            className="w-full rounded border px-3 py-2"
          />
          <input
            type="email"
            value={emailInput}
            onChange={handleEmailChange}
            placeholder="البريد الإلكتروني"
            className="w-full rounded border px-3 py-2"
          />
          <Button type="submit" variant="primary">
            حفظ المستخدم
          </Button>
        </form>
        {user && (
          <p className="mt-3 text-sm text-slate-700">
            المستخدم الحالي: {user.name} ({user.email})
          </p>
        )}
      </Card>

      <Card title="إنشاء حساب" subtitle="React Hook Form + Zod">
        <SignupForm />
      </Card>

      <Card title="طلب موعد" subtitle="نموذج متعدد الخطوات (RHF + Zod)">
        <BookingWizard />
      </Card>

      <Card title="المنتجات" subtitle="قائمة عامة List<Product>">
        <List<Product>
          items={PRODUCTS}
          getKey={(product) => product.id}
          renderItem={(product) => (
            <div className="flex items-center justify-between rounded border p-2">
              <span>
                {product.name} — ${product.price}
              </span>
              <Button
                variant="secondary"
                onClick={() =>
                  dispatch({
                    type: 'ADD_ITEM',
                    payload: {
                      id: product.id,
                      name: product.name,
                      price: product.price,
                    },
                  })
                }
              >
                إضافة
              </Button>
            </div>
          )}
        />
      </Card>

      <Card title="سلة المشتريات" subtitle={`المجموع: $${totalPrice}`}>
        <List<CartItem>
          items={cart}
          getKey={(item) => item.id}
          renderItem={(item) => (
            <div className="flex items-center justify-between rounded border p-2">
              <span>
                {item.name} × {item.quantity}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() =>
                    dispatch({
                      type: 'UPDATE_QTY',
                      payload: { id: item.id, quantity: item.quantity - 1 },
                    })
                  }
                >
                  -
                </Button>
                <Button
                  variant="secondary"
                  onClick={() =>
                    dispatch({
                      type: 'REMOVE_ITEM',
                      payload: { id: item.id },
                    })
                  }
                >
                  حذف
                </Button>
              </div>
            </div>
          )}
        />
        {cart.length > 0 && (
          <div className="mt-3">
            <Button variant="primary" onClick={() => dispatch({ type: 'CLEAR_CART' })}>
              تفريغ السلة
            </Button>
          </div>
        )}
      </Card>

      <Card title="كتالوج المنتجات (API)" subtitle="اختبار useFetch وuseLocalStorage">
        <div className="mb-4 flex items-center gap-2">
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'secondary'}
            onClick={() => setViewMode('grid')}
          >
            شبكة (Grid)
          </Button>
          <Button
            variant={viewMode === 'list' ? 'primary' : 'secondary'}
            onClick={() => setViewMode('list')}
          >
            قائمة (List)
          </Button>
          <Button variant="secondary" onClick={refetchCatalog}>
            تحديث
          </Button>
        </div>

        {catalogLoading && <p className="text-sm text-slate-600">جاري تحميل المنتجات...</p>}

        {catalogError && (
          <div className="space-y-2 rounded border border-red-300 bg-red-50 p-3">
            <p className="text-sm text-red-700">حدث خطأ: {catalogError}</p>
            <Button variant="secondary" onClick={refetchCatalog}>
              إعادة المحاولة
            </Button>
          </div>
        )}

        {!catalogLoading &&
          !catalogError &&
          (!catalogData || catalogData.products.length === 0) && (
            <p className="text-sm text-slate-600">لا توجد منتجات حالياً.</p>
          )}

        {!catalogLoading && !catalogError && catalogData && catalogData.products.length > 0 && (
          <div className={viewMode === 'grid' ? 'grid grid-cols-2 gap-3' : 'flex flex-col gap-2'}>
            {catalogData.products.slice(0, 6).map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded border p-3">
                <span className="font-medium text-slate-800">{item.title}</span>
                <span className="text-sm text-slate-600">${item.price}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </main>
  );
};

export default App;
