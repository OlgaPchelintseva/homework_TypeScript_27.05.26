import { ProductCard } from "./components/ProductCard";
import { GenericList } from "./components/GenericList";

const ProductList = (): JSX.Element => {
  const products: Product[] = [
    {id: 1, name: 'Ноутбук', price: 75000, inStock: true},
    {id: 2, name: 'Мышь', price: 1500, inStock: false},
    {id: 3, name: 'Монитор', price: 12000, inStock: true}
  ];

  return (
    <div>
      <h1 style={{
        fontFamily: 'serif',
        fontWeight: 'bold',
        letterSpacing: '0.2px'
      }}>Домашнее задание: TypeScript</h1>
      <h2 style={{
        fontFamily: 'serif',
        fontWeight: 'bold',
        fontSize: '1.7rem',
        marginBottom: '20px'
      }}>Список товаров</h2>
      <GenericList 
        items={products}
        renderItem={(product) => (
          <ProductCard 
            product={product}
          />
        )}
      />
    </div>
  );
}

export default ProductList;