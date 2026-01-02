async function saveInvoice() {
  const invoice = {
    customer: customer.value,
    invoiceNo: invoiceNo.value,
    item: item.value,
    qty: Number(qty.value),
    price: Number(price.value),
    total: Number(qty.value) * Number(price.value)
  };

  await fetch("http://localhost:5000/api/invoices", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(invoice)
  });

  alert("Invoice Saved!");
}
