// utils/currencyConverter.ts

// კურსი (შეგიძლია შეცვალო რეალური კურსით)
export const USD_TO_GEL_RATE = 2.7;

// USD-იდან GEL-ში კონვერტაცია
export const convertUSDtoGEL = (usdPrice: number): number => {
  return parseFloat((usdPrice * USD_TO_GEL_RATE).toFixed(2));
};

// GEL-იდან USD-ში კონვერტაცია
export const convertGELtoUSD = (gelPrice: number): number => {
  return parseFloat((gelPrice / USD_TO_GEL_RATE).toFixed(2));
};

// ფორმატირება
export const formatUSD = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

export const formatGEL = (price: number): string => {
  return `₾${price.toFixed(2)}`;
};
