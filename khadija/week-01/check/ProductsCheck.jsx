import { useEffect, useState } from 'react';

const ProductsCheck = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('https://dummyjson.com/products?limit=10');
        if (!response.ok) {
          throw new Error('فشل تحميل قائمة المنتجات');
        }

        const data = await response.json();
        setProducts(data.products || []);
      } catch (err) {
        setError(err.message || 'حدث خطأ غير متوقع');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return <p className="p-6 text-right text-gray-600">جاري تحميل المنتجات...</p>;
  }

  if (error) {
    return <p className="p-6 text-right text-red-600">خطأ: {error}</p>;
  }

  return (
    <div className="mx-auto max-w-2xl p-6 text-right">
      <h2 className="mb-4 text-xl font-bold text-gray-800">قائمة المنتجات</h2>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="ابحث عن منتج..."
        className="mb-4 w-full rounded-lg border border-gray-300 px-3 py-2 text-right focus:outline-none"
      />

      {filteredProducts.length === 0 ? (
        <p className="text-gray-500">لا توجد نتائج مطابقة للبحث.</p>
      ) : (
        <ul className="space-y-2">
          {filteredProducts.map((product) => (
            <li
              key={product.id}
              className="flex flex-row-reverse items-center justify-between rounded-lg border border-gray-200 bg-white p-3"
            >
              <span className="font-medium text-gray-800">{product.title}</span>
              <span className="text-sm text-gray-600">${product.price}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductsCheck;
