interface GenericListProps<T> {
    items: T[];
    renderItem: (item: T) => React.ReactNode;
}

export const GenericList = <T,>({items, renderItem}: GenericListProps<T>): JSX.Element => {
    if (items.length === 0){return}
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
        }}>
            {items.map((item, index) => (
                <div key={index}>
                    {renderItem(item)}
                </div>
            ))}
        </div>
    );
}