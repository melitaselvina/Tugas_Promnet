// Ambil elemen-elemen dari HTML
const form = document.getElementById("itemForm");
const input=  document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("list");

// Event Listener untuk form
form.addEventListener ("submit", function(event) {
    event.preventDefault();  // Cegah reload halaman
    const value = input.value.trim();

    // Jika kosong
    if (value === "") {
        errorMessage.textContent = "Field tidak boleh kosong";
        input.classList.add("invalid");
        input.classList.remove("valid");
        return; // Hentikan proses
    }

    // Jika tidak kosong
    errorMessage.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");

    // Buat elemen list baru
    const li = document.createElement("li");
    li.textContent = value;

    // Tambahkan elemen baru ke dalam list
    list . appendChild(list);

    // Kosongkan input
    input.value = "";

});
