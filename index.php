<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="style.css">
  <title>LuckSpicY</title>
</head>
<body>
  <nav class="nav">
    <ul>
      <li>
        <a href='#'>LuckSpicY Mart</a>
      </li>
    </ul>
  </nav>
  <div class="container">
    <div class="hero">
      <h1>Welcome to LuckSpicY Mart</h1>
      <p>Every box holds a surprise – grab your LuckSpicY!</p>
  </div>
  <div class="list">
    <input type="radio" id="radio1" name="group1" checked>
    <label for="radio1">All Collections</label>

    <input type="radio" id="radio2" name="group1">
    <label for="radio2">Display Figures</label>

    <input type="radio" id="radio3" name="group1">
    <label for="radio3">Key Chains</label>
  </div>
  <div class="products">
        <?php
        $products = [
          [
            "name" => "SKULLPANDA - The Ink Plum Blossom Series",
            "category" => "Display Figures",
            "price" => "Rp 230.000",
            "image" => "img/f1.png"
          ],
          [
            "name" => "SKULLPANDA - Winter Symphony Series",
            "category" => "Key Chains",
            "price" => "Rp 250.000",
            "image" => "img/k1.png"
          ],
          [
            "name" => "SKULLPANDA - The Sound Series",
            "category" => "Display Figures",
            "price" => "Rp 189.000",
            "image" => "img/f2.png"
          ],
          [
            "name" => "SKULLPANDA - L’impressionnisme Series",
            "category" => "Key Chains",
            "price" => "Rp 290.000",
            "image" => "img/k2.png"
          ],
          [
            "name" => "SKULLPANDA - The Mirage Series",
            "category" => "Display Figures",
            "price" => "Rp 240.000",
            "image" => "img/f3.png"
          ],
          [
            "name" => "SKULLPANDA - YOU FOUND ME! Series",
            "category" => "Key Chains",
            "price" => "Rp 175.000",
            "image" => "img/k3.png"
          ]
        ];
        foreach ($products as $product) {
          echo "<div class='card'>";
          echo "<img src='{$product['image']}' alt='{$product['name']}' />";
          echo "<h3>{$product['name']}</h3>";
          echo "<p>{$product['category']}</p>";
          echo "<strong>{$product['price']}</strong><br>";
          echo "<button>Tambah ke Keranjang</button>";
          echo "</div>";
        }
        ?>
    </div>
    <div class="cart">
      <h2>🛒 Shopping Cart</h2>
      <ul id="cart-list"></ul>
      <p id="cart-total">Total: Rp 0</p>
    </div>
    <footer>
      <p> &copy; 2025 LuckSpicY Mart. All rights reserved.</p>
    </footer>
</body>
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
<script src="script.js"></script>
</html> 