export const products=[
  {
    id: 'p-1',
    name: 'Wireless Mouse',
    price: 25,
    category: 'Electronics',
    description: 'Ergonomic wireless mouse with adjustable DPI and long battery life.',
    image: 'https://cdn-icons-png.flaticon.com/512/888/888879.png'
  },
  {
    id: 'p-2',
    name: 'Bluetooth Headphones',
    price: 60,
    category: 'Electronics',
    description: 'Noise-cancelling over-ear headphones with deep bass sound.',
    image: 'https://cdn-icons-png.flaticon.com/512/727/727269.png'
  },
  {
    id: 'p-3',
    name: 'Running Shoes',
    price: 85,
    category: 'Sports',
    description: 'Lightweight running shoes designed for maximum comfort and support.',
    image: 'https://cdn-icons-png.flaticon.com/512/2589/2589874.png'
  },
  {
    id: 'p-4',
    name: 'Coffee Maker',
    price: 120,
    category: 'Home Appliances',
    description: 'Automatic coffee maker with programmable timer and 12-cup capacity.',
    image: 'https://cdn-icons-png.flaticon.com/512/1046/1046784.png'
  },
  {
    id: 'p-5',
    name: 'Smart Watch',
    price: 150,
    category: 'Electronics',
    description: 'Water-resistant smartwatch with fitness tracking and notifications.',
    image: 'https://cdn-icons-png.flaticon.com/512/747/747376.png'
  },
  {
    id: 'p-6',
    name: 'Backpack',
    price: 45,
    category: 'Accessories',
    description: 'Durable backpack with multiple compartments for daily use.',
    image: 'https://cdn-icons-png.flaticon.com/512/1046/1046857.png'
  },
  {
    id: 'p-7',
    name: 'Desk Lamp',
    price: 30,
    category: 'Home Decor',
    description: 'LED desk lamp with adjustable brightness and touch control.',
    image: 'https://cdn-icons-png.flaticon.com/512/1046/1046875.png'
  },
  {
    id: 'p-8',
    name: 'Gaming Keyboard',
    price: 95,
    category: 'Electronics',
    description: 'Mechanical keyboard with RGB lighting and customizable keys.',
    image: 'https://cdn-icons-png.flaticon.com/512/190/190411.png'
  },
  {
    id: 'p-9',
    name: 'Water Bottle',
    price: 20,
    category: 'Sports',
    description: 'Stainless steel insulated water bottle that keeps drinks cold for 24 hours.',
    image: 'https://cdn-icons-png.flaticon.com/512/2965/2965567.png'
  },
  {
    id: 'p-10',
    name: 'Sunglasses',
    price: 40,
    category: 'Fashion',
    description: 'UV-protected stylish sunglasses with polarized lenses.',
    image: 'https://cdn-icons-png.flaticon.com/512/869/869636.png'
  },
  {
    id: 'p-11',
    name: 'Laptop Stand',
    price: 55,
    category: 'Accessories',
    description: 'Adjustable aluminum laptop stand for better posture and cooling.',
    image: 'https://cdn-icons-png.flaticon.com/512/2920/2920349.png'
  },
  {
    id: 'p-12',
    name: 'Yoga Mat',
    price: 35,
    category: 'Sports',
    description: 'Non-slip yoga mat with extra cushioning for comfort and stability.',
    image: 'https://cdn-icons-png.flaticon.com/512/2936/2936886.png'
  }
]

;
export function findProduct(id){
   return products.find((item)=>item.id===id)
}