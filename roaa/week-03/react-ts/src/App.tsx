import type React from 'react';
import { useReducer, useState } from 'react';
import './App.css';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { List } from './components/List';
import { SignupForm } from './forms/SignupForm';
import { BookingWizard } from './forms/BookingWizard';
import { useFetch } from './hooks/useFetch';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { CartAction, CartItem, CartState, Product, User } from './types';

interface DummyProduct {
  id: number;
  title: string;
  price: number;
  category: string;
}

interface DummyProductsResponse {
  products: DummyProduct[];
}

const PRODUCTS: Product[] = [
  { id: 'p-1', name: 'لوحة مفاتيح ميكانيكية', price: 85 },
  { id: 'p-2', name: 'فأرة لاسلكية', price: 45 },
  { id: 'p-3', name: 'سماعة رأس', price: 70 },
];

const initialCartState: CartState = { items: [] };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(
        (item: CartItem) => item.product.id === action.payload.id
      );
      if (existing) {
        return {
          items: state.items.map((item: CartItem) =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        items: [...state.items, { product: action.payload, quantity: 1 }],
      };
    }
    case 'REMOVE_ITEM':
      return {
        items: state.items.filter(
          (item: CartItem) => item.product.id !== action.payload.productId
        ),
      };
    case 'UPDATE_QUANTITY':
      if (action.payload.quantity <= 0) {
        return {
          items: state.items.filter(
            (item: CartItem) => item.product.id !== action.payload.productId
          ),
        };
      }
      return {
        items: state.items.map((item: CartItem) =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    case 'CLEAR_CART':
      return { items: [] };
    default:
      return state;
  }
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [nameInput, setNameInput] = useState<string>('');
  const [emailInput, setEmailInput] = useState<string>('');
  const [cart, dispatch] = useReducer(cartReducer, initialCartState);

  const { data, loading, error, refetch } = useFetch<DummyProductsResponse>(
    'https://dummyjson.com/products'
  );
  const [viewMode, setViewMode] = useLocalStorage<'grid' | 'list'>(
    'products_view_mode',
    'grid'
  );

  const fetchedProducts = data?.products ?? [];

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNameInput(e.target.value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmailInput(e.target.value);
  };

  const handleLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    const trimmedEmail = emailInput.trim();
    if (!trimmedName || !trimmedEmail) return;

    setUser({
      id: Date.now(),
      name: trimmedName,
      email: trimmedEmail,
    });
    setNameInput('');
    setEmailInput('');
  };

  const totalAmount = cart.items.reduce(
    (sum: number, item: CartItem) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <main className="app">
      <h1>ب-3-3: النماذج والخطافات المخصصة</h1>

      <Card
        title="منتجات من الخادم"
        subtitle="useFetch + useLocalStorage (شبكة / قائمة)"
      >
        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'secondary'}
            onClick={() => setViewMode('grid')}
          >
            شبكة
          </Button>
          <Button
            variant={viewMode === 'list' ? 'primary' : 'secondary'}
            onClick={() => setViewMode('list')}
          >
            قائمة
          </Button>
        </div>

        {loading && <p>جاري تحميل المنتجات...</p>}

        {error && (
          <div>
            <p style={{ color: '#e11d48' }}>حدث خطأ: {error}</p>
            <Button variant="primary" onClick={refetch}>
              إعادة المحاولة
            </Button>
          </div>
        )}

        {!loading && !error && fetchedProducts.length === 0 && (
          <p>لا توجد منتجات متاحة حالياً.</p>
        )}

        {!loading && !error && fetchedProducts.length > 0 && (
          <div
            style={
              viewMode === 'grid'
                ? {
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                    gap: '10px',
                  }
                : { display: 'flex', flexDirection: 'column', gap: '8px' }
            }
          >
            {fetchedProducts.slice(0, 12).map((item) => (
              <div
                key={item.id}
                style={{
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  padding: '10px',
                }}
              >
                <strong>{item.title}</strong>
                <div style={{ fontSize: '0.85rem', opacity: 0.8 }}>
                  {item.category} — ${item.price}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card title="طلب موعد" subtitle="ب3-4: نموذج متعدد الخطوات">
        <BookingWizard />
      </Card>

      <Card title="إنشاء حساب" subtitle="React Hook Form + Zod">
        <SignupForm />
      </Card>

      <Card title="حالة المستخدم" subtitle="useState<User | null>">
        {user ? (
          <div>
            <p>
              مرحباً، <strong>{user.name}</strong> ({user.email})
            </p>
            <Button variant="secondary" onClick={() => setUser(null)}>
              تسجيل الخروج
            </Button>
          </div>
        ) : (
          <form onSubmit={handleLoginSubmit}>
            <input
              type="text"
              placeholder="الاسم"
              value={nameInput}
              onChange={handleNameChange}
            />
            <input
              type="email"
              placeholder="البريد الإلكتروني"
              value={emailInput}
              onChange={handleEmailChange}
            />
            <Button type="submit" variant="primary">
              دخول
            </Button>
          </form>
        )}
      </Card>

      <Card title="المنتجات" subtitle="List<Product>">
        <List<Product>
          items={PRODUCTS}
          getKey={(product: Product) => product.id}
          renderItem={(product: Product) => (
            <div>
              <span>
                {product.name} — ${product.price}
              </span>
              <Button
                variant="primary"
                onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}
              >
                إضافة
              </Button>
            </div>
          )}
        />
      </Card>

      <Card title="سلة المشتريات" subtitle="useReducer + List<CartItem>">
        <List<CartItem>
          items={cart.items}
          getKey={(item: CartItem) => item.product.id}
          emptyMessage="السلة فارغة."
          renderItem={(item: CartItem) => (
            <div>
              <span>
                {item.product.name} × {item.quantity}
              </span>
              <Button
                variant="secondary"
                onClick={() =>
                  dispatch({
                    type: 'UPDATE_QUANTITY',
                    payload: {
                      productId: item.product.id,
                      quantity: item.quantity - 1,
                    },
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
                    payload: { productId: item.product.id },
                  })
                }
              >
                حذف
              </Button>
            </div>
          )}
        />
        <p>الإجمالي: ${totalAmount}</p>
        {cart.items.length > 0 ? (
          <Button
            variant="secondary"
            onClick={() => dispatch({ type: 'CLEAR_CART' })}
          >
            تفريغ السلة
          </Button>
        ) : null}
      </Card>
    </main>
  );
}