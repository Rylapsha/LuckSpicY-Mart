document.addEventListener("DOMContentLoaded", function () {
  const radioButtons = document.querySelectorAll('input[name="group1"]');
  const productCards = document.querySelectorAll(".card");
  const cartList = document.getElementById("cart-list");
  const cartTotal = document.getElementById("cart-total");
  let cart = [];

  function filterProducts(category) {
    productCards.forEach((card) => {
      const productCategory = card.querySelector("p").textContent.trim();
      if (category === "All Collections" || productCategory === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }

  filterProducts("All Collections");
  document.querySelector("#radio1").checked = true;

  radioButtons.forEach((radio) => {
    radio.addEventListener("change", () => {
      const label = document.querySelector(`label[for="${radio.id}"]`);
      const category = label.textContent.trim();
      filterProducts(category);
    });
  });
  function addToCart(name, price) {
    const found = cart.find((item) => item.name === name);

    if (found) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Produk yang kamu pilih sudah ada dalam keranjang!",
        footer: "",
      });
      return;
    }

    cart.push({ name, price });
    renderCart();

    Swal.fire({
      icon: "success",
      title: "Produk berhasil ditambahkan!",
      showConfirmButton: false,
      timer: 1500,
    });
  }

  function removeFromCart(name) {
    Swal.fire({
      title: "Apakah kamu yakin ingin membatalkan produk ini?",
      showDenyButton: true,
      confirmButtonText: "Hapus",
      denyButtonText: `Batal`,
    }).then((result) => {
      if (result.isConfirmed) {
        cart = cart.filter((item) => item.name !== name);
        renderCart();
        Swal.fire({
          icon: "success",
          title: "Produk berhasil dihapus!",
          showConfirmButton: false,
          timer: 1200,
        });
      }
    });
  }

  function renderCart() {
    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item) => {
      const li = document.createElement("li");
      li.style.display = "flex";
      li.style.justifyContent = "space-between";
      li.style.alignItems = "center";
      li.style.padding = "8px 10px";

      const nameSpan = document.createElement("span");
      nameSpan.textContent = item.name;

      const rightBox = document.createElement("div");
      rightBox.style.display = "flex";
      rightBox.style.alignItems = "center";
      rightBox.style.gap = "10px";
      rightBox.style.marginLeft = "auto";

      const priceSpan = document.createElement("span");
      priceSpan.textContent = item.price;
      priceSpan.style.color = "#bc6ff1";
      priceSpan.style.fontWeight = "bold";

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Batalkan";
      removeBtn.style.backgroundColor = "#470031";
      removeBtn.style.color = "white";
      removeBtn.style.border = "none";
      removeBtn.style.borderRadius = "5px";
      removeBtn.style.cursor = "pointer";
      removeBtn.style.padding = "5px 10px";
      removeBtn.addEventListener("click", () => removeFromCart(item.name));

      rightBox.appendChild(priceSpan);
      rightBox.appendChild(removeBtn);

      li.appendChild(nameSpan);
      li.appendChild(rightBox);
      cartList.appendChild(li);

      total += parseInt(item.price.replace(/[^\d]/g, ""));
    });

    cartTotal.textContent = `Total: Rp ${total.toLocaleString("id-ID")}`;
  }
  productCards.forEach((card) => {
    const btn = card.querySelector("button");
    const name = card.querySelector("h3").textContent.trim();
    const price = card.querySelector("strong").textContent.trim();

    btn.addEventListener("click", () => addToCart(name, price));
  });
});
