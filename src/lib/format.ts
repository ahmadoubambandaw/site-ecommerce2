export const off = (compareAt: number, price: number) =>
  Math.round((1 - price / compareAt) * 100);

export const money = (value: number) =>
  "$" +
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const soldLabel = (sold: number) =>
  sold >= 1000 ? (sold / 1000).toFixed(1).replace(".0", "") + "k+ sold" : sold + "+ sold";
