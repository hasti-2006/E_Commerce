import type { Product } from '@/types/product'

// ─── Product image imports ────────────────────────────────────────────────────

// Mapping:
//  image1  + image2   → Merino Oversized Coat
//  image3  + image4   → Silk Slip Dress
//  image5  + image6   → Cashmere Turtleneck
//  image7  + image8   → Wide-Leg Linen Trousers
//  image9  + image10  → Structured Blazer
//  image11 + image12  → Ribbed Knit Cardigan
//  image13 + image14  → Maxi Pleated Skirt
//  image15 + image16  → Silk Blouse
//  image17            → Hero main (homepage)
//  image18            → Hero editorial banner (homepage)

import image1  from '@/assets/images/image1.jpg'
import image2  from '@/assets/images/image2.jpg'
import image3  from '@/assets/images/image3.jpg'
import image4  from '@/assets/images/image4.jpg'
import image5  from '@/assets/images/image5.jpg'
import image6  from '@/assets/images/image6.jpg'
import image7  from '@/assets/images/image7.jpg'
import image8  from '@/assets/images/image8.jpg'
import image9  from '@/assets/images/image9.jpg'
import image10 from '@/assets/images/image10.jpg'
import image11 from '@/assets/images/image11.jpg'
import image12 from '@/assets/images/image12.jpg'
import image13 from '@/assets/images/image13.jpg'
import image14 from '@/assets/images/image14.jpg'
import image15 from '@/assets/images/image15.jpg'
import image16 from '@/assets/images/image16.jpg'

export const MOCK_PRODUCTS: Product[] = [
  {
    _id: '1',
    name: 'Merino Oversized Coat',
    price: 28500,
    category: 'outerwear',
    tag: 'Bestseller',
    color: 'Ivory',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'A relaxed silhouette in pure merino wool. The structured shoulders and fluid drape create an effortlessly refined look for every season.',
    care: 'Dry clean only. Store on a padded hanger away from direct sunlight.',
    img: image1,
    imgs: [image1, image2],
    stock: 12,
    createdAt: '2024-01-01',
  },
  {
    _id: '2',
    name: 'Silk Slip Dress',
    price: 14200,
    category: 'dresses',
    tag: 'New',
    color: 'Champagne',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Pure silk charmeuse with a bias cut that moves beautifully. Adjustable straps for a custom fit, finished with a delicate hem.',
    care: 'Hand wash cold or dry clean. Do not wring. Lay flat to dry.',
    img: image3,
    imgs: [image3, image4],
    stock: 8,
    createdAt: '2024-01-15',
  },
  {
    _id: '3',
    name: 'Cashmere Turtleneck',
    price: 9800,
    category: 'tops',
    tag: 'Bestseller',
    color: 'Oatmeal',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Two-ply cashmere in a relaxed ribbed turtleneck. Timeless, luxurious, essential. The kind of piece you reach for every day.',
    care: 'Hand wash cold with cashmere wash. Lay flat to dry. Do not tumble dry.',
    img: image5,
    imgs: [image5, image6],
    stock: 20,
    createdAt: '2024-01-10',
  },
  {
    _id: '4',
    name: 'Wide-Leg Linen Trousers',
    price: 7600,
    category: 'bottoms',
    tag: 'New',
    color: 'Sand',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'Relaxed wide-leg trousers in washed linen. A high waist and clean front pleat create a modern, elegant silhouette.',
    care: 'Machine wash cold, gentle cycle. Tumble dry low. Iron while slightly damp.',
    img: image7,
    imgs: [image7, image8],
    stock: 15,
    createdAt: '2024-02-01',
  },
  {
    _id: '5',
    name: 'Structured Blazer',
    price: 18900,
    category: 'outerwear',
    tag: 'Limited',
    color: 'Charcoal',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Impeccably tailored in a wool-blend. A versatile piece that moves effortlessly from boardroom to evening without missing a beat.',
    care: 'Dry clean only. Steam to refresh between wears.',
    img: image9,
    imgs: [image9, image10],
    stock: 5,
    createdAt: '2024-02-10',
  },
  {
    _id: '6',
    name: 'Ribbed Knit Cardigan',
    price: 11200,
    category: 'tops',
    tag: '',
    color: 'Sage',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'A fine-gauge ribbed cardigan with a relaxed drape. Wear open as a layer or closed as a top — it works beautifully either way.',
    care: 'Hand wash cold. Lay flat to dry. Do not iron directly on knit.',
    img: image11,
    imgs: [image11, image12],
    stock: 18,
    createdAt: '2024-02-15',
  },
  {
    _id: '7',
    name: 'Maxi Pleated Skirt',
    price: 8400,
    category: 'bottoms',
    tag: 'New',
    color: 'Black',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Fluid pleats in a lightweight crepe. A graceful silhouette that moves with you from morning to evening.',
    care: 'Dry clean recommended. Machine wash cold gentle cycle if needed.',
    img: image13,
    imgs: [image13, image14],
    stock: 10,
    createdAt: '2024-03-01',
  },
  {
    _id: '8',
    name: 'Silk Blouse',
    price: 10500,
    category: 'tops',
    tag: '',
    color: 'Blush',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      '100% silk with a relaxed collar and slightly oversized fit. Tuck into tailored trousers or layer under a blazer.',
    care: 'Dry clean or hand wash cold. Do not tumble dry.',
    img: image15,
    imgs: [image15, image16],
    stock: 14,
    createdAt: '2024-03-05',
  },
]