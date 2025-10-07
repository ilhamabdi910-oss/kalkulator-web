let currency = "USD";

function setCurrency(type) {
  currency = type;
  document.getElementById("usdBtn").classList.remove("active");
  document.getElementById("idrBtn").classList.remove("active");

  if (type === "USD") {
    document.getElementById("usdBtn").classList.add("active");
    document.getElementById("balance").placeholder = "Total Modal ($)";
  } else {
    document.getElementById("idrBtn").classList.add("active");
    document.getElementById("balance").placeholder = "Total Modal (Rp)";
  }

  document.getElementById("hasil").value = "";
}

function hitung() {
  const balance = parseFloat(document.getElementById("balance").value);
  const risk = parseFloat(document.getElementById("risk").value);

  if (isNaN(balance) || isNaN(risk)) {
    alert("Masukkan angka yang valid!");
    return;
  }

  const hasil = (balance * risk) / 100;
  const formatted =
    currency === "USD"
      ? `$${hasil.toFixed(2)}`
      : `Rp${hasil.toLocaleString("id-ID")}`;

  document.getElementById("hasil").value = formatted;
}
