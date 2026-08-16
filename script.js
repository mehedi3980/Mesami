document.getElementById("year").textContent = new Date().getFullYear();

function orderProduct(productName) {
  const phone = "8801XXXXXXXXX"; // এখানে তোমাদের WhatsApp নম্বর বসাও
  const message = `আসসালামু আলাইকুম, আমি "${productName}" অর্ডার করতে চাই।`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
