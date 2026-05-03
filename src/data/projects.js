import carbonIntensity from '../assets/projects/carbon-intensity.png';
import kalkulator from '../assets/projects/kalkulator.png';
import industri from '../assets/projects/industri.png';
import platziStore from '../assets/projects/platzi-store.png';

export const projects = [
  {
    id: 1,
    title: 'Carbon Intensity',
    description: 'Website yang menampilkan data intensitas karbon (CO2) dari berbagai wilayah. Menggunakan API eksternal untuk menampilkan data real-time tentang emisi karbon dan energi bersih.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Flowbite', 'API'],
    image: carbonIntensity,
    link: 'https://carbon-intensity-eight.vercel.app/',
    github: 'https://github.com/muhamadrafi999/Carbon-Intensity.git'
  },
  {
    id: 2,
    title: 'Kalkulator',
    description: 'Aplikasi kalkulator sederhana untuk melakukan operasi matematika dasar seperti penjumlahan, pengurangan, perkalian, dan pembagian. Desain modern dan responsif.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    image: kalkulator,
    link: 'https://muhamadrafi999.github.io/Kalkulator/',
    github: 'https://github.com/muhamadrafi999/Kalkulator.git'
  },
  {
    id: 3,
    title: 'Perkembangan Dunia Industri',
    description: 'Website edukasi yang membahas tentang perkembangan dunia industri dari masa ke masa. Menampilkan informasi tentang revolusi industri, teknologi, dan dampaknya.',
    technologies: ['HTML5', 'CSS3'],
    image: industri,
    link: 'https://muhamadrafi999.github.io/Perkembangan-Dunia-Industri/',
    github: 'https://github.com/muhamadrafi999/Perkembangan-Dunia-Industri.git'
  },
  {
    id: 4,
    title: 'Platzi Fake Store',
    description: 'Website e-commerce fake store yang menampilkan berbagai produk dengan kategori. Mengintegrasikan API untuk mengambil data produk secara real-time.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Flowbite', 'API'],
    image: platziStore,
    link: 'https://platzi-fake-store-lilac.vercel.app/',
    github: 'https://github.com/muhamadrafi999/Platzi-Fake-Store.git'
  }
];