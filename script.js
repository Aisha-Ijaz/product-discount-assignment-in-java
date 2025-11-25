let products = [
    { name: "oil", price: 200 },
    { name: "sugar", price: 250 },
    { name: "flour", price: 400 },
    { name: "rice", price: 800 }
];


let userProduct = prompt("Enter product name:").toLowerCase();

for (let product of products) {
    if (product.name.toLowerCase() === userProduct) {
        if (product.name.toLowerCase() === "oil") {
            let discount = product.price * 0.10; 
            let discountedPrice = product.price - discount;
            alert(`Discounted price of oil is: ${discountedPrice}`);
        } else {
            alert(`${product.name} has no discount. Price is: ${product.price}`);
        }
    }
}
