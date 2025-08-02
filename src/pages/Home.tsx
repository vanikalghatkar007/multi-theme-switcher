import { useEffect, useState } from 'react';
import { useContext } from 'react';
import { ThemeContext } from '../theme/ThemeContext';

export const Home = () => {
  const { theme } = useContext(ThemeContext);

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setProducts(data.slice(0, 6));
        setLoading(false);
      })
      .catch(err => {
        setError('Error loading products');
        setLoading(false);
      });
  }, []);

  return (
    <main className='pt-24 p-6'>
      <h1 className='text-3xl font-bold mb-4'>Welcome to the Home Page</h1>
      <p className='mb-4'>Browse our products below:</p>
      {loading && <p className='animate-pulse text-gray-500'>Loading...</p>}
      {error && <p className='text-red-500'>{error}</p>}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
        {products.map((product) => (
<div
  key={product.id}
  className={`card rounded shadow-md p-4 transition duration-300 hover:scale-105 ${
    theme === 'theme2'
      ? 'bg-gray-800 text-white'
      : theme === 'theme3'
      ? 'bg-blue-100 text-gray-800'
      : 'bg-white text-black'
  }`}
>

            <h2 className='text-lg font-semibold mb-2'>{product.title}</h2>
            <img src={product.image} alt={product.title} className='h-32 object-contain mx-auto mb-2' />
            <p className='text-sm'>{product.description.substring(0, 100)}...</p>
            <button className='mt-2 px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700'>Buy</button>
          </div>
        ))}
      </div>
    </main>
  );
};

