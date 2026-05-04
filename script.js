function copyWallet() {
  const wallet = document.getElementById("walletId").innerText;
  navigator.clipboard.writeText(wallet).then(() => {
    alert("Binance wallet ID copied: " + wallet);
  });
}
