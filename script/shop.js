const products = [
  {name:"Paracetamol", price:50, img:"../images/1.jpg"},
  {name:"Ibuprofen", price:80, img:"../images/2.jpg"},
  {name:"Metformin", price:120, img:"../images/3.jpg"},
  {name:"Amlodipine", price:100, img:"../images/4.jpg"},
  {name:"Vitamin C", price:60, img:"../images/5.webp"},
  {name:"Cetirizine", price:40, img:"../images/6.webp"},
  {name:"Amoxicillin", price:90, img:"../images/7.webp"},
  {name:"Azithromycin", price:110, img:"../images/8.webp"},
  {name:"Cough Syrup", price:70, img:"../images/9.webp"},
  {name:"Pain Relief Gel", price:85, img:"../images/10.jpeg"},
  {name:"Antacid Tablets", price:55, img:"../images/11.jpg"},
];
const productList = document.getElementById("productList");
let cartCount = 0;
products.forEach(p => {
  productList.innerHTML += `
    <div class="product-card">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart('${p.name}')">Add to Cart</button>
    </div>
  `;
});
function addToCart(name){
  cartCount++;
  document.getElementById("cart").innerText = cartCount;
  alert(`✅ ${name} added to cart!`);
}
function showCart(){
  alert(`🛒 You have ${cartCount} item(s) in cart.`);
}