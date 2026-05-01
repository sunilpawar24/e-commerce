export const getProductImage = (product) => {
  if (!product) return { primary: 'https://picsum.photos/800', fallback: 'https://picsum.photos/801' };

  // High-end curated mapping using Pexels (highly reliable)
  const curatedImages = {
    'iPhone 15 Pro': 'https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg',
    'MacBook Pro M3': 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
    'Sony WH-1000XM5': 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg',
    'Men\'s Classic Leather Jacket': 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg',
    'Premium Denim Jeans': 'https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg',
    'Luxury Leather Watch': 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg',
    'Organic Face Serum': 'https://images.pexels.com/photos/3612182/pexels-photo-3612182.jpeg',
    'Matte Liquid Lipstick': 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg',
    'Designer Coffee Table': 'https://images.pexels.com/photos/631411/pexels-photo-631411.jpeg',
    'Modern Desk Lamp': 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg',
    'Premium Yoga Mat': 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg',
    'Adjustable Dumbbells': 'https://images.pexels.com/photos/4162489/pexels-photo-4162489.jpeg'
  }

  const categoryDefaults = {
    'Electronics': 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg',
    'Fashion': 'https://images.pexels.com/photos/994517/pexels-photo-994517.jpeg',
    'Home': 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
    'Books': 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg',
    'Beauty': 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg',
    'Sports': 'https://images.pexels.com/photos/3644444/pexels-photo-3644444.jpeg'
  }

  const primary = curatedImages[product.name] || categoryDefaults[product.category] || categoryDefaults['Fashion'];
  
  return {
    primary: `${primary}?auto=compress&cs=tinysrgb&w=800`,
    fallback: `https://picsum.photos/seed/${encodeURIComponent(product.name)}/800/800`
  };
}
