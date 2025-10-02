import arabikaImg from '@assets/generated_images/Arabica_coffee_product_package_f6154b95.png';
import robustaImg from '@assets/generated_images/Robusta_coffee_product_package_736ce190.png';
import excelsaImg from '@assets/generated_images/Excelsa_coffee_product_package_bb19f5bd.png';
import peaberryImg from '@assets/generated_images/Peaberry_coffee_product_package_6731057e.png';
import tubrukImg from '@assets/generated_images/Tubruk_coffee_product_package_09890aa9.png';
import petaniImg from '@assets/generated_images/Farmer_packaged_coffee_product_06519de2.png';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
  weight: string;
  roastLevel?: string;
  origin: string;
}

// TODO: remove mock functionality - replace with API data
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Kopi Arabika Wonosalam',
    price: 45000,
    description: 'Kopi Arabika premium dari perkebunan Wonosalam dengan cita rasa yang halus, aroma bunga yang khas, dan tingkat keasaman yang seimbang. Cocok untuk pecinta kopi dengan karakter mild dan fruity.',
    imageUrl: arabikaImg,
    category: 'Premium',
    weight: '250g',
    roastLevel: 'Medium',
    origin: 'Wonosalam, Jombang',
  },
  {
    id: '2',
    name: 'Kopi Robusta Wonosalam',
    price: 55000,
    description: 'Kopi Robusta pilihan dengan body yang kuat, rasa yang bold, dan kandungan kafein tinggi. Sempurna untuk Anda yang menyukai kopi dengan karakter kuat dan creamy.',
    imageUrl: robustaImg,
    category: 'Premium',
    weight: '250g',
    roastLevel: 'Dark',
    origin: 'Wonosalam, Jombang',
  },
  {
    id: '3',
    name: 'Kopi Excelsa',
    price: 70000,
    description: 'Kopi Excelsa yang langka dengan profil rasa unik, kombinasi antara fruity dan dark. Memiliki aroma yang kompleks dan after taste yang panjang. Pilihan untuk penikmat kopi sejati.',
    imageUrl: excelsaImg,
    category: 'Special',
    weight: '250g',
    roastLevel: 'Medium Dark',
    origin: 'Wonosalam, Jombang',
  },
  {
    id: '4',
    name: 'Kopi Lanang (Peaberry)',
    price: 50000,
    description: 'Kopi Lanang atau Peaberry yang istimewa, biji kopi tunggal dengan konsentrasi rasa yang lebih intense. Produksi terbatas dengan kualitas premium dan rasa yang lebih complex.',
    imageUrl: peaberryImg,
    category: 'Special',
    weight: '250g',
    roastLevel: 'Medium',
    origin: 'Wonosalam, Jombang',
  },
  {
    id: '5',
    name: 'Kopi Tubruk',
    price: 45000,
    description: 'Kopi Tubruk tradisional Indonesia yang sudah digiling halus, siap seduh. Praktis dan menghasilkan kopi dengan rasa autentik khas Indonesia. Cocok untuk penyajian tradisional.',
    imageUrl: tubrukImg,
    category: 'Traditional',
    weight: '250g',
    roastLevel: 'Medium Dark',
    origin: 'Wonosalam, Jombang',
  },
  {
    id: '6',
    name: 'Kopi Kemasan Petani Wonosalam',
    price: 20000,
    description: 'Kopi langsung dari petani Wonosalam dengan kemasan sederhana. Harga terjangkau dengan kualitas terjamin. Dukung petani lokal dengan membeli kopi asli Wonosalam.',
    imageUrl: petaniImg,
    category: 'Budget',
    weight: '200g',
    roastLevel: 'Medium',
    origin: 'Wonosalam, Jombang',
  },
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
};
