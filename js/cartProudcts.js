/* Elements */

// Cart Products
let cartProducts = localStorage.getItem("proudectInCart") ? JSON.parse(localStorage.getItem("proudectInCart")) : [];

// Products Container
let productsContainer = document.querySelector(".products");

// Favorites Container
let favoritesContainer = document.querySelector(".favorites");

// Cart Total Price Element
let cartTotalPriceElement = document.querySelector(".total .totalPrice")

/* Variables */

// Cart Total Price
let cartTotalPrice = localStorage.getItem("totalPrice") ? +(localStorage.getItem("totalPrice")) : 0;

// Products
let products = [
  { id: 1, title: "oppo reno 7", category: "phone", color: "Black", price: "1120", salePrice: "1000", imageURL: "images/1.jpg" },
  { id: 2, title: "Iphone 14", category: "phone", color: "gray", price: "2120", salePrice: "2000", imageURL: "images/2.jpg" },
  { id: 3, title: "relme", category: "phone", color: "white", price: "3120", salePrice: "3000", imageURL: "images/3.jpg" },
  { id: 4, title: "infinx", category: "smart watch", color: "Blue", price: "4120", salePrice: "4000", imageURL: "images/4.jpg" },
  { id: 5, title: "oppo reno 7", category: "smart watch", color: "Black", price: "1120", salePrice: "1000", imageURL: "images/1.jpg" },
  { id: 6, title: "Iphone 14", category: "smart watch", color: "gray", price: "2120", salePrice: "2000", imageURL: "images/2.jpg" },
  { id: 7, title: "relme", category: "Labtob", color: "white", price: "3120", salePrice: "3000", imageURL: "images/3.jpg" },
  { id: 8, title: "infinx", category: "Labtob", color: "Blue", price: "4120", salePrice: "4000", imageURL: "images/4.jpg" },
  { id: 9, title: "oppo reno 7", category: "Labtob", color: "Black", price: "1120", salePrice: "1000", imageURL: "images/1.jpg" },
  { id: 10, title: "Iphone 14", category: "Air pods", color: "gray", price: "2120", salePrice: "2000", imageURL: "images/2.jpg" },
  { id: 11, title: "relme", category: "Air pods", color: "white", price: "3120", salePrice: "3000", imageURL: "images/3.jpg" },
  { id: 12, title: "infinx", category: "Air pods", color: "Blue", price: "4120", salePrice: "4000", imageURL: "images/4.jpg" },
]

/* Functions */

// Show Cart Products Function
function showCartProducts(products)
{
  // Iterate Over All Products
  let y = products.map((product) => {
    // Get Quantity Of The Product
    let productQuantity = +(localStorage.getItem(`quantity-${product.id}`)) || 1;

    // Product Structure
    return `
      <div id="product-${product.id}" class="product-item col-6 mb-4">
        <div class="card border border-info">
          <div class="row">
            <div class="col-md-4">
              <img class="product-item-img card-img-top ml-3 mt-4" src="${product.imageURL}" alt="Card image">
            </div>
            <div class="col-md-8">
              <div class="product-item-desc card-body pb-0">
                <p class="card-title">Product: ${product.title}.</p>
                <p class="card-text">Category: ${product.category}.</p>
                <p class="color">Color: ${product.color}.</p>
                <p class="card-price">Price: <span><del>${product.price}</del> EGP ${product.salePrice}</span></p>
              </div>
              <div class="product-item-action d-flex justify-content-between align-items-center pr-4 pl-3">
                <button id="remove-btn-${product.id}" class="RemoveFromCartBtn btn btn-primary mb-2 d-inline-block" onClick="removeFromCart(${product.id})">Remove From Cart</button>
                <span class="text-danger mins p-0 m-0" style="font-size : 30px;  cursor: pointer; " onClick="mins(${product.id},${product.salePrice})">-</span>
                <span class="text-success pls p-0 m-0" style="font-size : 30px;  cursor: pointer; " onClick="pls(${product.id},${product.salePrice})">+</span>
                <div class="text-primary" style="font-size : 25px" id="quantity-${product.id}">${productQuantity}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  })

  // Join All Products
  productsContainer.innerHTML = y.join('');
}

// Show Favorite Products Function
function showFavoriteProducts()
{
  // Get Favorite Products From Local Storage
  let favoriteProducts = JSON.parse(localStorage.getItem('favorites')) || [];

  let pro = [];
  let indicators = '';
  let slideContent = '';
  const itemsPerSlide = 3;

  // Iterate Over All Favorite Products
  for (let i = 0; i < favoriteProducts.length; i++)
  {
    // Get Current Favorite Product
    const favoriteId = favoriteProducts[i];
    // Find Favorite Product From All Products
    const favoriteProduct = products.find((product) => product.id === favoriteId);
    if(favoriteProduct)
    {
      const heartIconClass = 'fas';

      slideContent += `
        <div class="col-4">
          <div class="card border border-info pt-3">
            <img class="product-item-img card-img-top m-auto" src="${favoriteProduct.imageURL}" alt="Card image" style="width:80%; height: 150px;">
            <div class="row">
              <div class="product-itm-desc card-body pb-2 pl-4 col-10">
                <p class="card-title">Product: ${favoriteProduct.title}.</p>
                <p class="card-text">Category: ${favoriteProduct.category}.</p>
              </div>
              <div class="product-item-action d-flex justify-content-between mt-4 pt-4 col-2">
                <i id="fav-${favoriteProduct.id}" class="${heartIconClass} fa-heart" onClick="removeFromFavorites(${favoriteProduct.id})"></i>
              </div>
            </div>
          </div>
        </div>
      `;

      if((i + 1) % itemsPerSlide === 0 || i === favoriteProducts.length - 1)
      {
        pro.push(`
          <div class="carousel-item ${pro.length === 0 ? 'active' : ''}">
            <div class="row">${slideContent}</div>
          </div>
        `);

        indicators += `<li data-target="#carouselExampleIndicators" data-slide-to="${pro.length - 1}" class="${pro.length === 0 ? 'active' : ''}"></li>`;

        slideContent = '';
      }
    }
  }

  const carouselInner = document.querySelector('.carousel-inner');
  carouselInner.innerHTML = pro.join('');

  const carouselIndicators = document.querySelector('.carousel-indicators');
  carouselIndicators.innerHTML = indicators;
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
    // Add New Cart Items In Local Storage
    localStorage.setItem("proudectInCart", JSON.stringify(cartProducts));

    cartTotalPrice = 0;
  
    let productItem = document.getElementById(`product-${productId}`);
    if(productItem)
    {
      productItem.remove();
    }
    // Iterate Over All Cart Items
    cartProducts.forEach((product) => {
      // Increment Totol Price With Item Price
      cartTotalPrice += +product.salePrice * selectedProductQuantity;
    });
    // Add New Total Price To Total Price Element
    cartTotalPriceElement.innerHTML = cartTotalPrice;
    // Add New Total Price To Local Storage
    localStorage.setItem("totalPrice", JSON.stringify(cartTotalPrice));
  }
}

// removeFromFavorites Function
function removeFromFavorites(productId)
{
  // Get Favorite Products From Local Storage
  const favoriteProducts = JSON.parse(localStorage.getItem('favorites')) || [];
  // Heart Icon
  var heartIcon = document.getElementById(`fav-${productId}`);
  heartIcon.classList.remove("fas");
  // Set Heart Icon To Normal
  heartIcon.classList.add("far");
  // Get Index Number Of Product In Favorite Products
  const favoriteProductIndex = favoriteProducts.indexOf(productId);
  // Check If Index Not Equlas -1
  if(favoriteProductIndex !== -1)
  {
    // Remove Product From Favorite Products
    favoriteProducts.splice(favoriteProductIndex, 1);
  }
  // Add New Favorite Products To Local Storage
  localStorage.setItem('favorites', JSON.stringify(favoriteProducts));
  showFavoriteProducts();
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
}

// Check If There Are Cart Products
if(cartProducts)
{
  showCartProducts(JSON.parse(localStorage.getItem("proudectInCart")));
}

// Check If There Are Cart Products
if(cartProducts)
{
  // Iterate Over All Cart Products
  cartProducts.map((product) => {
    cartTotalPrice += +product.salePrice * +(localStorage.getItem(`quantity-${product.id}`));
  })
  cartTotalPriceElement.innerHTML = cartTotalPrice / 2;
}

showFavoriteProducts();

