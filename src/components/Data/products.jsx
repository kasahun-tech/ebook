import product1 from '../../assets/product1.png';
import product2 from '../../assets/product2.jpg';
import product3 from '../../assets/product3.jpg';
import product4 from '../../assets/product4.jpg';

const products = [
  {
    id: 1,
    title: "Bedtime Stories for Kids",
    price: 4.99,
    age: "4-5",
    category: "Storytelling",
    format: "PDF",
    image: product1,
    previewImages: [
      "/img/gallery-1.webp",
      "/img/gallery-2.webp",
      "/img/gallery-3.webp"
    ],
    pdfUrl: "/downloads/bedtime-stories.pdf",
    audioUrl: "/downloads/bedtime-stories.mp3",
    description: "A collection of magical bedtime stories for little ones."
  },
  {
    id: 2,
    title: "Sing Along with Me!",
    price: 3.99,
    age: "2-3",
    category: "Songs & Rhymes",
    format: "Audio",
    image: product2,
    previewImages: [
      "/img/gallery-1.webp",
      "/img/gallery-2.webp",
      "/img/gallery-3.webp"
    ],
    audioUrl: "/downloads/sing-along.mp3",
    description: "Interactive songs and rhymes perfect for toddlers."
  },
  {
    id: 3,
    title: "Picture Book of Animals",
    price: 5.99,
    age: "4-5",
    category: "Picture Books",
    format: "PDF",
    image: product3,
    previewImages: [
      "/img/gallery-1.webp",
      "/img/gallery-2.webp",
      "/img/gallery-3.webp"
    ],
    pdfUrl: "/downloads/animals-picture-book.pdf",
    description: "A beautifully illustrated book featuring animals of the world."
  },
  {
    id: 4,
    title: "Learning Numbers",
    price: 6.49,
    age: "3-4",
    category: "Educational",
    format: "Interactive eBook",
    image: product4,
    pdfUrl: "/downloads/learning-numbers.pdf",
    audioUrl: "/downloads/learning-numbers.mp3",
    description: "Fun way to learn numbers and shapes with colorful graphics."
  }
];


export default products;

