import React from "react";
import Banner from "../ui/Banner";
import ProductCard from "../ui/ProductCard";
import { IoIosArrowRoundForward } from "react-icons/io";
import RoundCard from "../ui/RoundCard";
import { useNavigate } from "react-router-dom";
import Breadcrumb from "../components/BreadCrumb";
import { FaHome, FaBox } from "react-icons/fa";
import FAQPage from "../ui/FAQPage";

const prodcutdata = [
  {
    id: 1,
    title: "Standard",
    subtitle: "Mumbai, Pune, Bangalore & Hyderabad",
    badge: "New Options",
    price: "100 staring at Rs.200",
    image:
      "https://i.pinimg.com/1200x/41/1e/fa/411efa8a20a7a92798a949e3fb03cbd1.jpg",
    rating: 4.5,
  },
  {
    id: 2,
    price: "100 staring at Rs.200",
    title: "Classic",
    image:
      "https://i.pinimg.com/736x/c5/96/27/c59627e03be50c6e935a30d8c9e1b148.jpg",
    rating: 4,
  },
  {
    id: 3,
    price: "100 staring at Rs.200",
    title: "Rounded Corner",
    image:
      "https://i.pinimg.com/736x/f2/02/04/f20204e10340ed83998b72843e9c6978.jpg",
    rating: 4.6,
  },
  {
    id: 4,
    price: "100 staring at Rs.200",
    title: "Square",
    // subtitle: "Track steps, heart rate, and sleep patterns",
    badge: "New options",
    image:
      "https://i.pinimg.com/736x/02/10/38/02103804d0132d6edc66b928e678d58e.jpg",
    rating: 4.2,
  },
  {
    id: 5,
    price: "100 staring at Rs.200",
    title: "Leaf Visiting Cards",
    subtitle: "High-carbon steel, razor-sharp edge",
    image:
      "https://i.pinimg.com/1200x/3c/1c/c6/3c1cc641c408b77d66a29c9fa1198753.jpg",
    rating: 4.3,
  },
  {
    id: 6,
    price: "100 staring at Rs.200",
    title: "Oval Visiting Cards",
    subtitle: "Extra thick for joint comfort, eco-friendly",
    badge: "Buy 25 @Rs.250",
    image:
      "https://i.pinimg.com/736x/b5/ef/28/b5ef28b53bbd2011186644a02d7dc54b.jpg",
    rating: 3.5,
  },
  {
    id: 7,
    price: "100 staring at Rs.200",
    title: "Circle Visiting Cards",
    subtitle: "RGB backlit, tactile switches for gaming",
    image:
      "https://i.pinimg.com/1200x/63/ec/38/63ec3820b13892a7aa9ed31fe1bf1dc2.jpg",
    rating: 3.8,
  },
];
const prodcutdata2 = [
  {
    id: 1,
    title: "Glossy",
    subtitle: "Mumbai, Pune, Bangalore & Hyderabad",
    badge: "New Options",
    price: "100 staring at Rs.200",
    image:
      "https://i.pinimg.com/1200x/f3/45/8f/f3458fa81422ef7ed36afda036c79ab2.jpg",
    rating: 4.5,
  },
  {
    id: 2,
    price: "100 staring at Rs.200",
    title: "Matte",
    image:
      "https://i.pinimg.com/736x/4e/83/cc/4e83cc93db6d801fcdf43a80260f5ff6.jpg",
    rating: 4,
  },
  {
    id: 3,
    price: "100 staring at Rs.200",
    title: "Non-Tearable",
    image:
      "https://i.pinimg.com/1200x/10/8c/a5/108ca553f2af688b174c0be0b7e8ebe9.jpg",
    rating: 4.6,
  },
  {
    id: 4,
    price: "100 staring at Rs.200",
    title: "Spot UV",
    // subtitle: "Track steps, heart rate, and sleep patterns",
    badge: "New options",
    image:
      "https://i.pinimg.com/736x/7c/55/45/7c5545b873248e15028123f6ad8c9eb3.jpg",
    rating: 4.2,
  },
  {
    id: 5,
    price: "100 staring at Rs.200",
    title: "Raised Foil Visiting Cards",
    subtitle: "High-carbon steel, razor-sharp edge",
    image:
      "https://i.pinimg.com/736x/9c/d9/f6/9cd9f609a2fb04110292d861bd2cf326.jpg",
    rating: 4.3,
  },
  {
    id: 6,
    price: "100 staring at Rs.200",
    title: "Premium Plus Glossy",
    subtitle: "Extra thick for joint comfort, eco-friendly",
    badge: "Buy 25 @Rs.250",
    image:
      "https://i.pinimg.com/736x/51/28/78/512878bffcbe9de5f067d92c63dc64bd.jpg",
    rating: 3.5,
  },
  {
    id: 7,
    price: "100 staring at Rs.200",
    title: "Magnetic Visiting Cards",
    subtitle: "RGB backlit, tactile switches for gaming",
    image:
      "https://i.pinimg.com/736x/90/44/4c/90444c661f02b9c8032011dc3c8e4c16.jpg",
    rating: 3.8,
  },
  {
    id: 8,
    price: "100 staring at Rs.200",
    title: "Transparent Visiting Cards",
    subtitle: "RGB backlit, tactile switches for gaming",
    image:
      "https://i.pinimg.com/736x/29/22/cc/2922cced7a1ec00540ad82182d8c4958.jpg",
    rating: 3.8,
  },
  {
    id: 9,
    price: "100 staring at Rs.200",
    title: "Bulk Visiting Cards",
    subtitle: "RGB backlit, tactile switches for gaming",
    image:
      "https://i.pinimg.com/736x/38/12/d6/3812d6c5959c7f2cc0d8189ebaab0c76.jpg",
    rating: 3.8,
  },
  {
    id: 10,
    price: "100 staring at Rs.200",
    title: "Velvet Touch",
    subtitle: "RGB backlit, tactile switches for gaming",
    image:
      "https://i.pinimg.com/736x/49/0c/6d/490c6d21db8885d6e57df94426600cde.jpg",
    rating: 3.8,
  },
];

const businessCardData = [
  {
    id: 1,
    title: "QR code Visiting Cards",
    subtitle: "Mumbai, Pune, Bangalore & Hyderabad",
    badge: "New Options",
    price: "100 staring at Rs.200",
    image:
      "https://i.pinimg.com/1200x/1f/da/ef/1fdaefb9944edf9242ecc40e81cef43e.jpg",
    rating: 4.5,
  },
  {
    id: 2,
    price: "1 staring at Rs.750",
    title: "NFC Visiting Cards",
    image:
      "https://i.pinimg.com/1200x/82/a7/cf/82a7cf7daf6efdd15da0bac9718193e9.jpg",
    rating: 4,
  },
];

const data = [
  {
    id: 1,
    title: "Beauty & Spa",

    image:
      "https://i.pinimg.com/736x/c8/78/fa/c878fa2a6a9c267c5965903db77bf6db.jpg",
  },
  {
    id: 2,
    title: "Clothing",
    image:
      "https://i.pinimg.com/736x/8f/c5/97/8fc5972e5b2f2cded9ad8d0db8d8b487.jpg",
  },
  {
    id: 3,
    title: "Travel Agencies",
    image:
      "https://i.pinimg.com/1200x/35/3f/b3/353fb33b385e9182c9c19cbfef4a8648.jpg",
  },
  {
    id: 4,
    title: "Food Catering",
    image:
      "https://i.pinimg.com/736x/49/2f/e8/492fe8dcf4bfa07254352139aeda956d.jpg",
  },
];

const ProductCatgeoryVariant1 = () => {
  const navigate = useNavigate();
  const breadcrumbItems = [
    { name: "Home", href: "/", icon: <FaHome /> },
    { name: "Products Category", href: "/products-category", icon: <FaBox /> },
  ];

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <div>
        <img src="/ss.png" />
      </div>
      <section className="m-8">
        <div>
          <h3 className="text-xl font-bold px-4  my-3">Shop by shapes</h3>
          <p className="px-4 mb-2">Select from various shapes & sizes.</p>

          <div className="grid md:grid-cols-5 gap-6 m-4">
            {prodcutdata.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onClick={() => navigate(`/products/visiting-card/${item.title}`)}
              />
            ))}
          </div>
        </div>
        <div className="mt-10">
          <h3 className="text-xl font-bold px-4 my-3">
            Shop by papers & textures
          </h3>
          <p className="px-4 mb-2">Most Popular</p>
          <div className="grid md:grid-cols-5 gap-6 m-4">
            {prodcutdata2.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onClick={() => navigate(`/description`)}
              />
            ))}
          </div>
        </div>
        <div className="mt-10">
          <h3 className="text-xl font-bold px-4 my-3">
            Shop specialty business cards
          </h3>
          <p className="px-4 mb-2">
            Make a statement with our selection of specialty cards, intended for
            unique projects and uses
          </p>
          <div className="grid md:grid-cols-3 m-4">
            {businessCardData.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onClick={() => navigate(`/description`)}
              />
            ))}
          </div>
        </div>
        <div className="mt-10">
          <h3 className="text-xl font-bold px-4 my-3">
            Creative ways to use your cards
          </h3>
          <div className="flex items-center justify-between">
            <p className="px-4 mb-2 max-w-xl">
              Looking for something specific? Check out these on-trend templates
              for top industries.
            </p>
            <div className="flex items-center text-blue-500 ">
              <a href="">See more Business Card templates </a>
              <IoIosArrowRoundForward size={30} />
            </div>
          </div>
          <div className="grid md:grid-cols-5 gap-6 m-4">
            {data.map((item) => (
              <RoundCard
                key={item.id}
                item={item}
                onClick={() => navigate(`/description`)}
              />
            ))}
          </div>
        </div>
      </section>
      <FAQPage />
    </div>
  );
};

export default ProductCatgeoryVariant1;
