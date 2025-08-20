/* Elements */

// noInternetContainer
let noInternetElement = document.querySelector('.noInternet');

// Products Container
let productsContainer = document.querySelector(".products")

// Add To Cart Button
let addToCartBtn = document.querySelector(".AddToCartBtn")

// Remove From Cart Button
let removeFromCartBtn = document.querySelector(".RemoveFromCartBtn")

// Cart Icon
let cartIcon = document.querySelector(".shoppingCart");

// Cart Badge
let cartBadge = document.querySelector(".badge");

// Cart Container
let cartContainer = document.querySelector(".cartsProudect");

// Cart Products Container
let cartProductsContainer = document.querySelector(".buyProudect");

// Cart Total Price Element
let cartTotalPriceElement = document.querySelector(".total .totalPrice");

// Search Input Field
let searchInput = document.getElementById('search');

// Search Option Select Box
let searchOptionSelectBox = document.getElementById('searchOption');

/* Variables */

// Search Mode
let searchMode = 'title';

// Products
let products = [
    { id: 1, title: "Dell G15-5520", category: "Labtop", color: "Black", price: "36870", salePrice: "36270", imageURL: "images/Labtop1.jpg" },
    { id: 2, title: "Lenovo V15", category: "Labtop", color: "gray", price: "13333", salePrice: "13011", imageURL: "images/Labtop2.jpg" },
    { id: 3, title: "HP Victus", category: "Labtop", color: "Black", price: "47699", salePrice: "47438", imageURL: "images/Labtop3.jpg" },
    { id: 4, title: "Dell Vostro", category: "Labtop", color: "Black", price: "29660", salePrice: "29320", imageURL: "images/Labtop4.jpg" },
    { id: 5, title: "R50i", category: "Earbuds", color: "Black", price: "1699", salePrice: "1399", imageURL: "images/Earbuds1.jpg" },
    { id: 6, title: "R100", category: "Earbuds", color: "White", price: "1600", salePrice: "1499", imageURL: "images/Earbuds.jpg" },
    { id: 7, title: "Life P2", category: "Earbuds", color: "Black", price: "2899", salePrice: "2699", imageURL: "images/Earbuds3.jpg" },
    { id: 8, title: "Life Note E", category: "Earbuds", color: "Black", price: "2485", salePrice: "1600", imageURL: "images/Earbuds4.jpg" },
    { id: 8, title: "Generic", category: "Over Ear", color: "Blue", price: "215", salePrice: "185", imageURL: "images/Over Ear1.jpg" },
    { id: 9, title: "Panduo", category: "smart watch", color: "Green", price: "450", salePrice: "375", imageURL: "images/smartwatch1.jpg" },
    { id: 10, title: "Muktrics", category: "smart watch", color: "Black", price: "400", salePrice: "350", imageURL: "images/smartwatch2.jpg" },
    { id: 11, title: "BigPlayer", category: "smart watch", color: "Brown", price: "730", salePrice: "650", imageURL: "images/smartwatch3.jpg" },
    { id: 12, title: "Samsung Galaxy A34", category: "phone", color: "Awesome Silver", price: "11286", salePrice: "10400", imageURL: "images/phone1.jpg" },
    { id: 13, title: "A24", category: "phone", color: "Black", price: "49900", salePrice: "38090", imageURL: "images/phone2.jpg" },
    { id: 14, title: "Oppo Reno 8T", category: "phone", Gold: "gray", price: "12793", salePrice: "12.445", imageURL: "images/phone3.jpg" },
    { id: 15, title: "Galaxy S22", category: "phone", color: "Green", price: "24299", salePrice: "24899", imageURL: "images/phone4.jpg" },
    { id: 16, title: "Galaxy S22 Ultra", category: "phone", color: "Phantom Black", price: "32800", salePrice: "33400", imageURL: "images/phone5.jpg" },
    { id: 17, title: "Galaxy S21", category: "phone", color: "Light Green", price: "21990", salePrice: "19299", imageURL: "images/phone6.jpg" },
    { id: 18, title: "Galaxy Z Fold5", category: "phone", color: "	Light blue", price: "73930", salePrice: "66000", imageURL: "images/phone7.jpg" },
]

// Cart Products
let cartProducts = localStorage.getItem("proudectInCart") ? JSON.parse(localStorage.getItem("proudectInCart")) : [];

// Cart Total Price
let cartTotalPrice = localStorage.getItem("totalPrice") ? +(localStorage.getItem("totalPrice")) : 0;

let quantity = 1

/* Functions */

// checkInternet Function
function checkInternet()
{
    noInternetElement.style.display = window.navigator.onLine ? 'none' : 'block';
}

// isFavorite Function
function checkFavorite(productId)
{
    // Get All Favorite Products
    let favoriteProducts = JSON.parse(localStorage.getItem('favorites')) || [];
    // Check If Favorite Products Includes Our Product
    let isFavorite = favoriteProducts.includes(productId);
    return isFavorite;
}

// showProducts Function
function showProducts(products)
{
    // Iterate Over All Products
    let pro = products.map((product) => {
        // Check If Product Is Favorite
        let isFavorite = checkFavorite(product.id);
        // If Product Is Favorite Show Solid Heart Else Show Normal Heart
        let heartIconClass = isFavorite ? "fas" : "far";
        // Product Image Height
        let productImageHeight;
        // Change Product Image Height Based On Product Category
        switch(product.category)
        {
            case 'phone':
                productImageHeight = '330px';
                break;
            case 'smart watch':
                productImageHeight = '240px';
                break;
            default:
                productImageHeight = '200px';
                break;
        }

        // Product Structure
        return `
            <div class="product-item col-4 mb-4 p-4">
                <div class="card border border-info pt-3">
                    <img class="product-item-img card-img-top m-auto" src="${product.imageURL}" alt="Card image" style="width:80%; height:${productImageHeight};">
                    <div class="product-itm-desc card-body pb-0 pl-4">
                        <p class="card-title">Product: ${product.title}.</p>
                        <p class="card-text">Category :${product.category}.</p>
                        <p class="color">Color: ${product.color}.</p>
                        <p class="card-price">Price: <span> <del>${product.price} EGP</del> ${product.salePrice} EGP</span></p>
                    </div>
                    <div class="product-item-action d-flex justify-content-between pr-4 pl-4">
                    <button id="add-btn-${product.id}" class="AddToCartBtn btn btn-primary mb-2" onClick="addToCart(${product.id})">Add To Cart</button>
                    <button id="remove-btn-${product.id}" class="RemoveFromCartBtn btn btn-primary mb-2" onClick="removeFromCart(${product.id})">Remove From Cart</button>
                        <i id="fav-${product.id}" class="${heartIconClass} fa-heart" onClick="toggleFavorite(${product.id})"></i>
                    </div>
                </div>
            </div>
        `;
    });

    // Join All Products
    productsContainer.innerHTML = pro.join('');
}

// searchProducts Function
function searchProducts(searchQuery)
{
    // Iterate Over All Products
    let filteredProducts = products.filter((product) => {
        // Check If Search Mode Is Title
        if(searchMode === 'title')
        {
            // Return Product That Its Title Includes Search Query
            return product.title.toLowerCase().includes(searchQuery.toLowerCase());
        }
        // Check If Search Mode Is Category
        else if(searchMode === 'category')
        {
            // Return Product That Its Title Includes Search Query
            return product.category.toLowerCase().includes(searchQuery.toLowerCase());
        }
    });
    // Show All Filterd Products
    showProducts(filteredProducts);
}

// handleSearchOptionChange Function
function handleSearchOptionChange(option)
{
    // Selected Option
    let selectedOption = option;

    // Check If Selected Option Equals "searchTittle"
    if(selectedOption === "searchTittle")
    {
        // Set Search Mode To Title
        searchMode = 'title';
    }
    // Check If Selected Option Equals "searchCategory"
    else if(selectedOption === "searchCategory")
    {
        // Set Search Mode To Category
        searchMode = 'category';
    }

    // Set Placeholder Of Search Input Field To This Value
    searchInput.placeholder = `search by ${searchMode}`;
    // Focus On Search Input Field
    searchInput.focus();
    // Empty The Search Input Field
    searchInput.value = '';
    showProducts(products);
}

// addToCart Function
function addToCart(productId)
{
    // If User Is Logged In
    if(localStorage.getItem("userName"))
    {
        // Get Product That User Select To Add To Cart
        let selectedProduct = products.find((product) => product.id === productId);
        // Get Index Number Of The Selected Product
        let selectedProductIndex = cartProducts.findIndex((product) => product.id === productId);
        // Check If selected Product Index Not Equals -1
        if(selectedProductIndex === -1)
        {
            // Show Cart Product
            showCartProduct(selectedProduct);
            // Add Product To Cart Products
            cartProducts = [...cartProducts, selectedProduct];
            // Add Cart Products To Local Storage
            localStorage.setItem("proudectInCart", JSON.stringify(cartProducts));

            // Get Selected Product Quantity
            let selectedProductQuantity = localStorage.getItem(`quantity-${selectedProduct.id}`) ? +(localStorage.getItem(`quantity-${selectedProduct.id}`)) : 1;
            // Increment Cart Total Price With Product Price
            cartTotalPrice += (+selectedProduct.salePrice) * selectedProductQuantity;
            // Add New Cart Total Price To Cart Total Price Element
            cartTotalPriceElement.innerHTML = `${cartTotalPrice} EGP`;
            // Add New Cart Total Price To Local Storage
            localStorage.setItem("totalPrice", JSON.stringify(cartTotalPrice));

            // Hide Add To Cart Button
            document.getElementById(`add-btn-${productId}`).style.display = "none";
            // Show Remove From Cart Button
            document.getElementById(`remove-btn-${productId}`).style.display = "inline-block";

            // Check If There Are Products In Cart
            if(cartProducts.length != 0)
            {
                // Show Cart Badge
                cartBadge.style.display = "block";
                // Add Length Of Cart Products To Cart Badge
                cartBadge.innerHTML = cartProducts.length;
            }
            // If There Are No Products In Cart
            else
            {
                // Hide Cart Badge
                cartBadge.style.display = "none";
            }
        } 
    }
    // If User Is Not Logged In
    else
    {
        // Navigate To Login Page
        window.location = "login.html";
    }
}

// removeFromCart Function
function removeFromCart(productId)
{
    // Get Index Number Of Selected Product
    let selectedProductIndex = cartProducts.findIndex((product) => product.id === productId);
    // Quantity Element
    let quantityElement = document.getElementById(`quantity-${productId}`);
    // Quantity
    let selectedProductQuantity = +(quantityElement.innerHTML);

    // Check If Selected Product Index Not Equals -1
    if(selectedProductIndex !== -1)
    {
        // Remove Product From Cart Products
        cartProducts.splice(selectedProductIndex, 1);
        // Add New Cart Products To Local Storage
        localStorage.setItem("proudectInCart", JSON.stringify(cartProducts));

        cartTotalPrice = 0;
        // Show Add To Cart Button
        document.getElementById(`add-btn-${productId}`).style.display = "inline-block";
        // Hide Remove From Cart Button
        document.getElementById(`remove-btn-${productId}`).style.display = "none";

        let buyProudectItem = document.getElementById(`buyProudectItem-${productId}`);
        if(buyProudectItem)
        {
            buyProudectItem.remove();
        }

        // Iterate Over All Cart Products
        cartProducts.forEach((product) => {
            // Show Cart Product
            showCartProduct(product);
            cartTotalPrice += +product.salePrice * selectedProductQuantity;
        });

        // Add New Cart Total Price To Cart Total Price Element
        cartTotalPriceElement.innerHTML = `${cartTotalPrice} EGP`;
        // Add New Cart Total Price To Local Storage
        localStorage.setItem("totalPrice", JSON.stringify(cartTotalPrice));

        // Check If There Are Products In Cart
        if(cartProducts.length !== 0)
        {
            // Show Cart Badge
            cartBadge.style.display = "block";
            // Add Length Of Cart Products To Cart Badge
            cartBadge.innerHTML = cartProducts.length;
        }
        // If There Are No Products In Cart
        else
        {
            // Hide Cart Badge
            cartBadge.style.display = "none";
        }
    }
}

// openCart Function
function openCart()
{
    // Chech If Cart Is Shown
    if(cartContainer.style.display == "block")
    {
        // Hide Cart
        cartContainer.style.display = "none"
    }
    // If Cart Is Hidden
    else
    {
        // Show Cart
        cartContainer.style.display = "block"
    }
    
}

// addToFavorites Function
function addToFavorites(productId)
{
    // Get All Fovorite Products From Local Storage
    let favoriteProducts = JSON.parse(localStorage.getItem('favorites')) || [];
    // Check If Favorite Products Not Include Our Product
    if(!favoriteProducts.includes(productId))
    {
        // Add Our Product To Favorite Products
        favoriteProducts.push(productId);
    }
    // Add New Favorite Products To Local Storage
    localStorage.setItem('favorites', JSON.stringify(favoriteProducts));
}

// removeFromFavorites Function
function removeFromFavorites(productId)
{
    // Get All Fovorite Products From Local Storage
    let favoriteProducts = JSON.parse(localStorage.getItem('favorites')) || [];
    // Get Index Number Of Our Product In Favorite Products
    let selectedProductIndex = favoriteProducts.indexOf(productId);
    // Check If Selected Product Index Not Equals -1
    if(selectedProductIndex !== -1)
    {
        // Remove Our Product From Favorite Products
        favoriteProducts.splice(selectedProductIndex, 1);
    }
    // Add New Favorite Products To Local Storage
    localStorage.setItem('favorites', JSON.stringify(favoriteProducts));
}

// toggleFavorite Function
function toggleFavorite(productId)
{
    // Check If User Logged In
    if(localStorage.getItem("userName"))
    {
        // Heart Icon
        var heartIcon = document.getElementById(`fav-${productId}`);
        // Check If Heart Icon Is Normal
        if(heartIcon.classList.contains("far"))
        {
            heartIcon.classList.remove("far");
            // Set Heart Icon To Solid
            heartIcon.classList.add("fas");
            // Add Product To Favorite Products
            addToFavorites(productId);
        }
        // If Heart Icon Is Solid
        else
        {
            heartIcon.classList.remove("fas");
            // Set Heart Icon To Normal
            heartIcon.classList.add("far");
            // Remove Product From Favorite Products
            removeFromFavorites(productId);
        }
    }
    // If User Not Logged In
    else
    {
        // Navigate To Login Page
        window.location = "login.html";
    }
}

// showCartProduct Function
function showCartProduct(product) {
    // Check If There Is No Cart Products
    if(!document.getElementById(`buyProudectItem-${product.id}`))
    {
        // Get Quantity Of The Product
        let selectedProductQuantity = +(localStorage.getItem(`quantity-${product.id}`)) || 1;
        // Append This HTML To buyProudect Element
        cartProductsContainer.innerHTML += `
            <div id="buyProudectItem-${product.id}" class="row my-2 pr-2">
                <span class="col-6">${product.title}</span>
                <span class="col-2" id="quantity-${product.id}">${selectedProductQuantity}</span>
                <span class="text-danger mins col-2" onClick="mins(${product.id},${product.salePrice})">-</span>
                <span class="text-success pls col-2" onClick="pls(${product.id},${product.salePrice})">+</span>
            </div>
        `;
    }
}

// pls Function
function pls(productId, productSalePrice)
{
    // Product Quantity Element
    let productQuantityElement = document.getElementById(`quantity-${productId}`);
    // Product Quantity
    let productQuantity = +(productQuantityElement.innerHTML);
    // Increment Product Quantity
    productQuantity++;
    // Add New Product Quantity To Product Quantity Element
    productQuantityElement.innerHTML = productQuantity;
    // Add New Product Quantity To Local Storage
    localStorage.setItem(`quantity-${productId}`, productQuantity.toString());
    // Increment Cart Total Price With Price Of The Product
    cartTotalPrice += (+productSalePrice);
    // Add New Cart Total Price To Cart Total Price Element
    cartTotalPriceElement.innerHTML = `${cartTotalPrice} EGP`;
    // Add New Cart Total Price To Local Storage
    localStorage.setItem("totalPrice", JSON.stringify(cartTotalPrice));
    openCart();
}

// mins Function
function mins(productId, productSalePrice)
{
    // Product Quantity Element
    let productQuantityElement = document.getElementById(`quantity-${productId}`);
    // Product Quantity
    let productQuantity = +(productQuantityElement.innerHTML);
    // Check If Product Quantity Greater Than 1
    if(productQuantity > 1)
    {
        // Decrement Quantity
        productQuantity--;
        // Add New Product Quantity To Product Quantity Element
        productQuantityElement.innerHTML = productQuantity;
        // Add New Product Quantity To Local Storage
        localStorage.setItem(`quantity-${productId}`, productQuantity.toString());
        // Decrement Cart Total Price With Price Of The Product
        cartTotalPrice -= (+productSalePrice);
        // Add New Cart Total Price To Cart Total Price Element
        cartTotalPriceElement.innerHTML = `${cartTotalPrice} EGP`;
        // Add New Cart Total Price To Local Storage
        localStorage.setItem("totalPrice", JSON.stringify(cartTotalPrice));
    }
    // If Product Quantity Less Than 1
    else
    {
        // Remove Product From Cart
        removeFromCart(productId);
    }
    openCart();
}

/* Events */

// Execute checkInternet Function When Page Loads
window.onload = function () {
    checkInternet();
}

// Execute openCart Function When Cart Icon Is Clicked On
cartIcon.addEventListener("click", openCart)

// Execute handleSearchOptionChange Function When SearchOption Select Box Change
searchOptionSelectBox.addEventListener('change', function (){
    handleSearchOptionChange(this.value);
});

showProducts(products);

function updateCart()
{
    if(cartProducts)
    {
        // Iterate Over All Cart Products
        cartProducts.map((product) => {
            // Show Cart Product
            showCartProduct(product);
            // Hide Add To Cart Button
            document.getElementById(`add-btn-${product.id}`).style.display = "none";
            // Show Remove From Cart Button
            document.getElementById(`remove-btn-${product.id}`).style.display = "inline-block";
            // Increment Cart Total Price With Product Price 
            cartTotalPrice += +product.salePrice * +(localStorage.getItem(`quantity-${product.id}`));
        })
        // Add Cart Total Price To Cart Total Price Element
        cartTotalPriceElement.innerHTML = `${cartTotalPrice} EGP`;

        // Check If There Are Products In The Cart
        if(cartProducts.length != 0)
        {
            // Show Cart Badge
            cartBadge.style.display = "block";
            // Add Length Of Cart Products To Cart Badge
            cartBadge.innerHTML = cartProducts.length;
        }
        // If There Are No Products In The Cart
        else
        {
            // Hide Cart Badge
            cartBadge.style.display = "none";
        }
    }
}

updateCart()
