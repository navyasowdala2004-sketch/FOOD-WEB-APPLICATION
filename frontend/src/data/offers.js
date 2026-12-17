export const foodOffers = [
  {
    code: "FOOD10",
    title: "A little treat",
    description: "Save 10% on your food subtotal.",
    minimumFoodSubtotal: 299,
    discountPercent: 10,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
  },
  {
    code: "FOOD20",
    title: "The feast deal",
    description: "Save 20% when you order more to share.",
    minimumFoodSubtotal: 599,
    discountPercent: 20,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700",
  },
  {
    code: "FIRST50",
    title: "Flat ₹50 off",
    description: "Take ₹50 off a qualifying food order.",
    minimumFoodSubtotal: 399,
    discountAmount: 50,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700",
  },
];

export const getOfferDiscount = (offer, foodSubtotal) => {
  if (foodSubtotal < offer.minimumFoodSubtotal) {
    return 0;
  }

  const discount = offer.discountPercent
    ? (foodSubtotal * offer.discountPercent) / 100
    : offer.discountAmount;

  return Math.min(discount, foodSubtotal);
};
