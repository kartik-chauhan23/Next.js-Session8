const { trendingMovies } = require('../data/movies');

/** Simulates a remote REST API call. */
async function getTrendingMovies() {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return trendingMovies;
}

/** Simulates a fresh food-order API response for SSR. */
async function getRecentOrders() {
  const restaurants = ['Spice Route', 'Urban Tadka', 'Pizza Studio', 'Green Bowl', 'Burger Lab'];
  const meals = ['Paneer Tikka', 'Veg Biryani', 'Farmhouse Pizza', 'Buddha Bowl', 'Classic Burger'];
  const statuses = ['Delivered', 'Out for delivery', 'Preparing', 'Delivered', 'Delivered'];

  return Array.from({ length: 5 }, (_, index) => ({
    id: `ORD-${String(2401 + index).padStart(5, '0')}`,
    restaurant: restaurants[index],
    item: meals[index],
    amount: [349, 289, 599, 399, 319][index],
    status: statuses[index],
    orderedAt: new Date(Date.now() - index * 86400000).toISOString()
  }));
}

module.exports = { getTrendingMovies, getRecentOrders };
