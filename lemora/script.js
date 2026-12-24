
// LUMORA Product Information

const product = {

    id: 101,

    name: "Premium Classic T-Shirt",

    price: 49,

    category: "Men's Collection",

    stock: 10

};

console.log(product);



// Select HTML elements

const productName = document.querySelector(".product-info h1");

const productCategory = document.querySelector(".product-category");

const productPrice = document.querySelector(".product-price");

const totalPrice = document.querySelector("#totalPrice");


// Update HTML elements using product object

productName.textContent = product.name;

productCategory.textContent = product.category;

productPrice.textContent = "$" + product.price.toFixed(2);

totalPrice.textContent = product.price.toFixed(2);


// Select quantity-related HTML elements

const quantityDisplay = document.querySelector("#quantity");

const increaseBtn = document.querySelector("#increaseBtn");

const decreaseBtn = document.querySelector("#decreaseBtn");

const addToCartBtn = document.querySelector(".add-to-cart-btn");

// Store the selected quantity

let quantity = 1;

// Display the initial quantity

quantityDisplay.textContent = quantity;



// Increase quantity when the + button is clicked

increaseBtn.addEventListener("click", function () {

    if (quantity < product.stock) {

        quantity++;

        quantityDisplay.textContent = quantity;

        calculateTotal();

    }


});


// Decrease quantity when the - button is clicked

decreaseBtn.addEventListener("click", function () {

    if (quantity > 1) {

        quantity--;

        quantityDisplay.textContent = quantity;

        calculateTotal();
    }

});


// Calculate the total product price

function calculateTotal() {

    const total = product.price * quantity;

    totalPrice.textContent = total.toFixed(2);

}

// Display the initial total price

calculateTotal();




// Add product to cart

addToCartBtn.addEventListener("click", function () {

    alert(
        product.name +
        " added to cart successfully! Quantity: " +
        quantity +
        " | Total: $" +
        (product.price * quantity).toFixed(2)
    );

});