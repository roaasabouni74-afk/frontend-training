import { useEffect, useMemo, useState } from 'react';

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=10';

export default function ProductsList() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const response = await fetch(PRODUCTS_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`فشل الجلب (HTTP ${response.status})`);
        }

        const data = await response.json();
        setProducts(Array.isArray(data.products) ? data.products : []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setErrorMessage(err.message || 'حدث خطأ أثناء تحميل المنتجات.');
        }
      } finally {
        setIsLoading(false);
      }
    }

    fetchProducts();
    return () => controller.abort();
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter((item) => item.title.toLowerCase().includes(q));
  }, [products, searchQuery]);

  if (isLoading) {
    return <p>جاري تحميل المنتجات...</p>;
  }

  if (errorMessage) {
    return <p role="alert">{errorMessage}</p>;
  }

  return (
    <section>
      <h2>قائمة المنتجات</h2>
      <label htmlFor="product-search">بحث حسب الاسم</label>
      <input
        id="product-search"
        type="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="اكتبي اسم المنتج..."
      />

      {filteredProducts.length === 0 ? (
        <p>لا توجد منتجات مطابقة لبحثك.</p>
      ) : (
        <ul>
          {filteredProducts.map((product) => (
            <li key={product.id}>
              <strong>{product.title}</strong> — ${product.price}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
