// Array simpan semua produk
const products = [
  {
    id: 1,
    name: "Poco F7",
    price: "RM 1,619.00",
    image: "images/phone.png",
    specs: [
      "Display: 6.67-inch AMOLED, 120Hz refresh rate, HDR10+",
      "Processor: Snapdragon 8 Gen 2",
      "RAM: 8GB / 12GB LPDDR5",
      "Storage: 256GB / 512GB UFS 4.0",
      "Battery: 5000mAh with 120W fast charging",
      "OS: Android 14 (MIUI 15 for POCO)"
    ]
  },
  {
    id: 2,
    name: "Xiaomi Pad 5",
    price: "RM 4,299.00",
    image: "images/tab.png",
    specs: [
      "Display: 12.4-inch AMOLED, 120Hz refresh rate",
      "Processor: Snapdragon 8 Gen 3 for Galaxy",
      "RAM: 12GB LPDDR5X",
      "Storage: 512GB (expandable via microSD up to 1TB)",
      "Battery: 10,090mAh with 45W fast charging",
      "OS: Android 14 (One UI 6.1)"
    ]
  },
  {
    id: 3,
    name: "Redmi Buds 6 Pro",
    price: "RM 239.00",
    image: "images/earbud.png",
    specs: [
      "Bluetooth Version: 5.4",
      "Noise Cancellation: Adaptive ANC up to 52dB",
      "Battery Life: Up to 38 hours (with case)",
      "Charging: USB Type-C & wireless",
      "Low Latency Mode: 49ms Gaming Mode"
    ]
  },
  {
    id: 4,
    name: "Redmi Watch 5",
    price: "RM 399.00",
    image: "images/smartwatch.png",
    specs: [
      "Display: 1.75-inch AMOLED, Always-on",
      "Battery Life: Up to 14 days",
      "Sensors: Heart rate, SpO₂, GPS",
      "Connectivity: Bluetooth 5.3, GNSS",
      "Water Resistance: 5ATM"
    ]
  }
];

// Cari div tempat gallery disimpan (dalam HTML you)
const gallery = document.querySelector(".row.g-4");

// Kosongkan isi asal
gallery.innerHTML = "";

// Loop setiap produk dan generate kad + modal
products.forEach((p) => {
  // Generate HTML card
  const card = `
    <div class="col-md-3">
      <div class="card h-100 shadow">
        <img src="${p.image}" class="card-img-top" alt="${p.name}">
        <div class="card-body text-center">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text">${p.price}</p>
          <button class="btn btn-primary" data-id="${p.id}">View Details</button>
        </div>
      </div>
    </div>
  `;

  gallery.insertAdjacentHTML("beforeend", card);
});

// Bila user klik "View Details"
gallery.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-primary")) {
    const id = e.target.getAttribute("data-id");
    const product = products.find((p) => p.id == id);
    showProductModal(product);
  }
});

// Function untuk papar modal secara dinamik
function showProductModal(product) {
  // Kalau dah ada modal lama, padam dulu
  const existingModal = document.getElementById("dynamicModal");
  if (existingModal) existingModal.remove();

  // Bina modal baru
  const modalHTML = `
    <div class="modal fade" id="dynamicModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">${product.name}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body text-center">
            <img src="${product.image}" class="modal-img mb-3" alt="${product.name}">
            <h4>Specification:</h4>
            <ul class="text-start">
              ${product.specs.map(spec => `<li>${spec}</li>`).join("")}
            </ul>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>
  `;

  // Masukkan ke dalam body
  document.body.insertAdjacentHTML("beforeend", modalHTML);

  // Papar modal
  const modal = new bootstrap.Modal(document.getElementById("dynamicModal"));
  modal.show();
}
