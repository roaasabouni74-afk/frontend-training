import type React from 'react';
import { useReducer, useState } from 'react';
import './App.css';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { List } from './components/List';
<<<<<<< HEAD
import { SignupForm } from './forms/SignupForm';
=======
>>>>>>> origin/main
import type { CartAction, CartItem, CartState, Product, User } from './types';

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
<<<<<<< HEAD
  (item: CartItem) => item.product.id === action.payload.id
);
      if (existing) {
        return {
          items: state.items.map((item: CartItem) =>
=======
        (item) => item.product.id === action.payload.id
      );
      if (existing) {
        return {
          items: state.items.map((item) =>
>>>>>>> origin/main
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
<<<<<<< HEAD
          (item: CartItem) => item.product.id !== action.payload.productId
=======
          (item) => item.product.id !== action.payload.productId
>>>>>>> origin/main
        ),
      };
    case 'UPDATE_QUANTITY':
      if (action.payload.quantity <= 0) {
        return {
<<<<<<< HEAD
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
=======
          items: state.items.filter(
            (item) => item.product.id !== action.payload.productId
          ),
        };
      }
      return {
        items: state.items.map((item) =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
>>>>>>> origin/main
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
<<<<<<< HEAD
  (sum: number, item: CartItem) => sum + item.product.price * item.quantity,
  0
);

  return (
    <main className="app">
      <h1>ب-3-3: النماذج والتحقق بـ Zod</h1>

      <Card title="إنشاء حساب" subtitle="React Hook Form + Zod">
        <SignupForm />
      </Card>
=======
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <main className="app">
      <h1>ب-3-1: أنواع React</h1>
>>>>>>> origin/main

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
<<<<<<< HEAD
          getKey={(product: Product) => product.id}
          renderItem={(product: Product) => (
=======
          getKey={(product) => product.id}
          renderItem={(product) => (
>>>>>>> origin/main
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
<<<<<<< HEAD
          getKey={(item: CartItem) => item.product.id}
          emptyMessage="السلة فارغة."
          renderItem={(item: CartItem) => (
=======
          getKey={(item) => item.product.id}
          emptyMessage="السلة فارغة."
          renderItem={(item) => (
>>>>>>> origin/main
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