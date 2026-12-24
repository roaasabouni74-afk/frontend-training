import React, { useReducer, useState } from 'react';
import Button from './components/Button';
import Card from './components/Card';
import List from './components/List';
import type { CartAction, CartItem, User } from './types';

interface Product {
  id: number;
  name: string;
  price: number;
}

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
    </main>
  );
};

export default App;
