// Click (or press Enter/Space on) a package to highlight it and its price.
(function () {
  var rows = document.querySelectorAll(".row");

  function toggleRow(row) {
    var product = row.querySelector(".product");
    var price = row.querySelector(".price");
    var willOpen = !product.classList.contains("is-open");

    rows.forEach(function (r) {
      r.querySelector(".product").classList.remove("is-open");
      r.querySelector(".product").setAttribute("aria-expanded", "false");
      r.querySelector(".price").classList.remove("is-open");
    });

    if (willOpen) {
      product.classList.add("is-open");
      product.setAttribute("aria-expanded", "true");
      price.classList.add("is-open");
    }
  }

  rows.forEach(function (row) {
    var product = row.querySelector(".product");
    product.addEventListener("click", function () { toggleRow(row); });
    product.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleRow(row);
      }
    });
  });
})();

// Compute the "buy everything" total from each price card's data attributes.
(function () {
  var cards = document.querySelectorAll(".row .price");
  var value = 0, price = 0;
  cards.forEach(function (c) {
    value += Number(c.dataset.value) || 0;
    price += Number(c.dataset.price) || 0;
  });
  if (!price || !value) return;
  var fmt = function (n) { return "₱" + n.toLocaleString("en-US"); };
  document.getElementById("total-value").textContent = fmt(value) + "+";
  document.getElementById("total-price").textContent = fmt(price);
  document.getElementById("total-save").textContent = Math.floor((1 - price / value) * 100);
})();
