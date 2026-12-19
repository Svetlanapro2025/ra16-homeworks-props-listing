export default Listing;

type ListingItem = {
    listing_id: number, 
    url: string,
    MainImage: { url_570xN: string },
    title: string,
    currency_code: string,
    price: string,
    quantity: number,
};

type Props = {
    items: ListingItem[],
};

function Listing(props: Props) {
    return (
        <div className="product-grid">
            {props.items.map(item => {
                let currencyCode;
                
                if (item.currency_code === "USD") {
                    currencyCode = "$";
                } else if (item.currency_code === "EUR") {
                    currencyCode = "€";
                } else if (item.currency_code === "GBP") {
                    currencyCode = "£";
                } else {
                    currencyCode = item.currency_code;
                }

                let stockBadge;

                if (item.quantity > 20) {
                       stockBadge = "stock-high"; 
                } else if (item.quantity > 10 && item.quantity <= 20) {
                       stockBadge = "stock-medium";
                } else {
                    stockBadge = "stock-low";
                }

                return (   
                    <div className="product-card">
                        <img src={item.MainImage.url_570xN} alt={item.title} className="product-image"/>
                        <div className="product-info">
                            <h3 className="product-title">{item.title.length > 50 ? item.title.slice(0, 50) + '…' : item.title}</h3>
                            <div className="price-container">
                                <div className="product-price">{currencyCode}{item.price}</div>
                                <span className={`stock-badge ${stockBadge}`}>{item.quantity} left</span>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}