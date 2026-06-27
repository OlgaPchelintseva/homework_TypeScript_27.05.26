interface Product{
    id: string;
    name: string;
    price: number;
    inStock: boolean;
}

interface ProductCardProps {
    product: Product;
}

export const ProductCard = ({product}: ProductCardProps): JSX.Element => {
    return (
        <div style={{
            border: '1px solid #ccc',
            maxWidth: '450px',
            textAlign: 'left',
            padding: '30px 10px',
            margin: 'auto',
            color: 'black',
            fontFamily: 'serif',
            fontSize: '1.1rem'
        }}>
            <h3 style={{
                margin: '0px',
                marginBottom: '10px'
            }}>{product.name}</h3>
            <p style={{
                marginBottom: '10px'
            }}>Цена: {product.price} ₽</p>
            <p>{product.inStock === true ? 'В наличии' : 'Нет в наличии'}</p>
        </div>
    );
}