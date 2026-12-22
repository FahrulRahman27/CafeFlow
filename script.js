const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");
const destinationCards = document.querySelectorAll(".destination-card");
const emptyMessage = document.getElementById("emptyMessage");
const loginBtn = document.getElementById("loginBtn");

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const keyword = searchInput.value.trim().toLowerCase();
  let found = 0;

  destinationCards.forEach(function (card) {
    const destinationName = card.dataset.name;
    const isMatch = destinationName.includes(keyword);

    card.style.display = isMatch ? "block" : "none";

    if (isMatch) {
      found++;
    }
  });

  if (keyword === "") {
    searchMessage.textContent = "Masukkan nama negara atau kota terlebih dahulu.";
  } else if (found > 0) {
    searchMessage.textContent = `Ditemukan ${found} destinasi.`;
  } else {
    searchMessage.textContent = "";
  }

  emptyMessage.hidden = found !== 0;
});

searchInput.addEventListener("input", function () {
  if (searchInput.value.trim() === "") {
    destinationCards.forEach(function (card) {
      card.style.display = "block";
    });
    searchMessage.textContent = "";
    emptyMessage.hidden = true;
  }
});

loginBtn.addEventListener("click", function () {
  alert("Fitur Login belum dihubungkan ke sistem akun.");
});
