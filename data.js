const products = [
  { name: "Mobile Phone", price: "₹15,000" },
  { name: "Laptop", price: "₹50,000" },
  { name: "Headphones", price: "₹1,200" }
];

let productHTML = "";
products.forEach(p => {
  productHTML += `
    <div class="card">
      <h3>${p.name}</h3>
      <p>Price: ${p.price}</p>
      <button onclick="alert('Added to Wishlist!')">Add to Wishlist</button>
    </div>`;
});

if (document.getElementById("products")) {
  document.getElementById("products").innerHTML = productHTML;
}