type Currency = "USD" | "PKR" | "EUR";
class AmountFormatter {
  static formatAmount(amount: number, currency: Currency = "USD") {
    const lacales = {
      USD: "en-US",
      PKR: "en-PK",
      EUR: "de-DE"
    }
    const formattedAmount = new Intl.NumberFormat(lacales[currency], {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
      .format(amount).replace(/[^0-9.,]/g, "")


    return `${currency} ${formattedAmount}`;
  }
}

export default AmountFormatter;
