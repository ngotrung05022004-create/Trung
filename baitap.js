const DISCOUNT_BY_TYPE = {
    electronics: 0.10,
    clothing: 0.20,
    food: 0.05
};

function applyTypeDiscount(price, type) {
    const discountRate = DISCOUNT_BY_TYPE[type] || 0; 
    return price - price * discountRate;
}

function calculatePrice(product) {
    let price = product.price;

    
    price = applyTypeDiscount(price, product.type);

    
    if (product.quantity > 10) {
        price -= 5; 
    }

   
    if (product.isMember) {
        price -= 10; 
    }

    return price;
}
