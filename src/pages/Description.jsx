import React, { useState } from "react";
import { Link } from "react-router-dom";
import OfferdiscountTextCarousal from "../components/OfferdiscountTextCarousal";
import bg4 from "../../public/bg4.jpg";
import { FaWhatsapp } from "react-icons/fa";
import {
  ChevronDown,
  Image as ImageIcon,
  UploadCloud,
  BookOpen,
  LayoutGrid,
} from "lucide-react";
import InnerImageZoom from "react-inner-image-zoom";
import { HiTemplate } from "react-icons/hi";
import { FaHome, FaBox, FaBookReader } from "react-icons/fa";
// import 'react-inner-image-zoom/style.css';

import ProductCarousal from "../ui/ProductCarousal";
import ReviewsSection from "../ui/ReviewsPage";
import FAQPage from "../ui/FAQPage";
import Breadcrumb from "../components/BreadCrumb";

const qtyOptions = [
  { qty: 100, price: 200, unit: 2.0 },
  { qty: 200, price: 340, unit: 1.7 },
  { qty: 500, price: 750, unit: 1.5 },
  { qty: 1000, price: 1200, unit: 1.2 },
  { qty: 1500, price: 2000, unit: 1.52 },
  { qty: 2000, price: 2500, unit: 1.5 },
];

const data = [
  {
    id: 1,
    title: "Wireless Bluetooth Earbuds",
    subtitle: "Noise cancelling with 24hr battery life",
    // badge: "Buy 25 @Rs.1500",
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    title: "Stainless Steel Water Bottle",
    subtitle: "Insulated, keeps drinks hot/cold for 12 hours",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    title: "Organic Cotton T-Shirt",
    subtitle: "100% organic cotton, comfortable fit",
    // badge: "Buy 25 @Rs.150",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    title: "Smart Fitness Tracker",
    subtitle: "Track steps, heart rate, and sleep patterns",
    // badge: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 5,
    title: "Professional Chef's Knife",
    subtitle: "High-carbon steel, razor-sharp edge",
    image:
      "https://images.unsplash.com/photo-1602063238987-b6783ff91331?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGtpdGNoZW4lMjBrbml2ZXN8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 6,
    title: "Yoga Mat Non-Slip",
    subtitle: "Extra thick for joint comfort, eco-friendly",
    // badge: "Buy 25 @Rs.250",
    image:
      "https://i.pinimg.com/1200x/0d/63/26/0d63267a7d15f497798cc7019353d245.jpg",
  },
  {
    id: 7,
    title: "Mechanical Keyboard",
    subtitle: "RGB backlit, tactile switches for gaming",
    image:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 8,
    title: "Portable Power Bank",
    subtitle: "10000mAh capacity, fast charging",
    // badge: "Buy 25 @Rs.1000",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 9,
    title: "Ceramic Coffee Mug Set",
    subtitle: "Set of 4, dishwasher and microwave safe",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 10,
    title: "Wireless Charging Stand",
    subtitle: "Fast charging for all Qi-enabled devices",
    // badge: "Buy 25 @Rs.300",
    image:
      "https://i.pinimg.com/1200x/33/a9/ca/33a9ca93546c49f27778046c51ecd189.jpg",
  },
  {
    id: 11,
    title: "Bluetooth Portable Speaker",
    subtitle: "360° sound, waterproof, 20hr playtime",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 12,
    title: "Men's Leather Wallet",
    subtitle: "Genuine leather, RFID blocking technology",
    // badge: "Buy 25 @Rs.300",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
  },
];

const reviews = [
  {
    id: 1,
    title: "test",
    body: "fdgfdg",
    name: "anjali",
    rating: 4,
    date: "2025-08-20",
    verified: false,
  },
  {
    id: 2,
    title: "Classic Visiting Cards",
    body: "superb",
    name: "anant j.",
    rating: 5,
    date: "2025-08-18",
    verified: true,
  },
  {
    id: 3,
    title: "Great Job!",
    body: "Loved it",
    name: "saakshi s.",
    rating: 5,
    date: "2025-08-17",
    verified: true,
  },
];

const options = [
  { value: "Standard", label: "Standard" },
  {
    value: "SameDay",
    label: (
      <>
        Same Day Delivery - Mumbai,
        <br /> Pune, Bengaluru & Hyderabad
      </>
    ),
  },
];

function Description() {
  const [selectedSpeed, setSelectedSpeed] = useState("Standard");
  const [selectedQty, setSelectedQty] = useState("Standard");

  const [showAllQty, setShowAllQty] = useState(false);
  const [isHeartClicked, setIsHeartClicked] = useState(false);
  const visibleQty = showAllQty
    ? qtyOptions
    : qtyOptions.filter((o) => o.qty <= 500);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const images = [
    "https://i.pinimg.com/1200x/84/73/8e/84738e521dd7f2c32e338f0608ac5960.jpg",
    "https://i.pinimg.com/736x/ac/14/4d/ac144dfdef00f84aad93c858cf47322d.jpg",
    "https://i.pinimg.com/1200x/c2/99/55/c29955d7a5ec7aaf15ead2ce2648b38c.jpg",
    "https://i.pinimg.com/736x/2a/12/d5/2a12d5b270d29281dec55c6e9f2dcf22.jpg",
  ];
  const [activeIdx, setActiveIdx] = useState(0);
  const activeSrc = images[activeIdx];

  const LARGE_W = 1400; // 2x for detail
  const LARGE_H = 1000;
  const handleWishlistClick = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const rating1 = 4.8;
  const breadcrumbItems = [
    { name: "Home", href: "/", icon: <FaHome /> },
    { name: "Products Category", href: "/products-category", icon: <FaBox /> },
    { name: "Description", href: "/description", icon: <FaBookReader /> },
  ];
  return (
    <div className="">
      <OfferdiscountTextCarousal />

      <Breadcrumb items={breadcrumbItems} />

      {/* 2-col layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5">
        {/* Left: gallery */}
        <div className="flex flex-col items-center md:sticky md:top-6 md:self-start relative">
          <div className="flex gap-6">
            <div className="w-[500px] h-[400px] overflow-hidden">
              <InnerImageZoom
                src={activeSrc}
                zoomSrc={activeSrc}
                zoomType="hover"
                zoomScale={1.5}
                alt="Product"
                className="object-contain w-full h-full"
              />
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex space-x-4 mt-4">
            {images.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveIdx(i)}
                className={`rounded-md border ${
                  i === activeIdx ? "border-blue-600" : "border-gray-300"
                } p-0.5 hover:border-blue-500`}
              >
                <img
                  src={src}
                  alt={`Thumb ${i + 1}`}
                  className="w-20 h-20 object-cover rounded-md"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: content (independently scrollable) */}
        <div className="flex flex-col space-y-3 md:overflow-y-auto md:pr-2">
          <h2 className="text-2xl font-semibold text-gray-900">
            Rounded Corner Visiting Cards
          </h2>

          <div className="flex items-center text-yellow-500">
            <span>★★★★★</span>
            <span className="text-gray-600 ml-2 text-base">(4.5 / 251)</span>
          </div>

          <p className="text-gray-600 text-base font-medium">
            Lose the corners. Get an edge
          </p>

          <ul className="list-disc list-inside text-gray-600 text-base space-y-2">
            <li>0.6 cm rounded corners</li>
            <li>
              Dimension shown on the design page includes bleed area (safety
              area),
              <b> the final card size will be 8.9 cm x 5.1 cm</b>
            </li>
            <li>
              Stretch your design up to the Bleed area to avoid white borders
              appearing around your card. Keep all your information within the
              safety area.
            </li>
            <li>
              <b>Choose bold fonts size 10 and above when using white text.</b>
            </li>
            <li>
              Need help in designing? You can avail of our
              <span className="text-blue-600 underline cursor-pointer">
                {" "}
                Design Services
              </span>
            </li>
            <li>
              <b>Note:</b> Please do not print designs belonging to
              Government/Quasi Government bodies
            </li>
          </ul>

          <button className="mt-2 bg-green-500 hover:bg-green-600 text-white py-2 px-6 rounded-lg flex items-center justify-center gap-2 text-base font-medium transition-all">
            <FaWhatsapp size={20} /> Share design on WhatsApp
          </button>

          <p className="mt-2 text-gray-600 text-base">
            • Cash on Delivery available
          </p>
          <p className="text-gray-600 text-base">
            • Price below is MRP (inclusive of all taxes)
          </p>

          {/* Right-side extended content */}
          <div className="pt-6 space-y-6">
            <button className="text-gray-800 underline font-medium w-fit">
              See Details
            </button>

            <div className="text-lg text-gray-900 font-semibold">
              100 starting at ₹200.00
            </div>

            <div className="text-gray-900">
              <span className="underline font-semibold">
                Free shipping by 25 August
              </span>{" "}
              to 110001
            </div>

            {/* Delivery Speed */}
            <div>
              <div className="text-xl font-semibold mb-3">Delivery Speed</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSelectedSpeed(opt.value)}
                    className={`rounded-xl px-5 py-4 text-center transition border-2 ${
                      selectedSpeed === opt.value
                        ? "border-black/80 bg-gray-100 font-medium"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            {/* Corners */}
            <div>
              <div className="text-xl font-semibold mb-3">Corners</div>
              <div className="relative">
                <select
                  className="w-full appearance-none rounded-xl border border-gray-300 px-4 py-4 pr-12 text-gray-700 focus:outline-none focus:ring-2 focus:ring-black/30"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select...
                  </option>
                  <option value="rounded">Rounded Corners</option>
                  <option value="square">Standard Corners</option>
                </select>
                <ChevronDown
                  className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  size={20}
                />
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-3">
              <div className="text-xl font-semibold">Quantity</div>

              {/* Active example (100) */}
              <div className="flex items-center justify-between rounded-xl border-2 border-black/80 bg-white px-4 py-4">
                <div className="text-gray-900 font-medium">100</div>
                <div className="text-gray-900 font-semibold">
                  ₹200.00{" "}
                  <span className="ml-2 text-gray-500 text-sm">
                    ₹2.00 / unit
                  </span>
                </div>
              </div>

              {/* Render up to 500 or all based on toggle */}
              {visibleQty
                .filter((o) => o.qty !== 100)
                .map((o) => (
                  <div
                    key={o.qty}
                    className="flex items-center justify-between rounded-xl border border-gray-300 bg-white px-4 py-4 hover:border-black/60 cursor-pointer"
                  >
                    <div className="text-gray-900">{o.qty}</div>
                    <div className="text-gray-900 font-semibold">
                      ₹{o.price.toFixed(2)}{" "}
                      <span className="ml-2 text-gray-500 text-sm">
                        ₹{o.unit.toFixed(2)} / unit
                      </span>
                    </div>
                  </div>
                ))}

              {/* See more / less */}
              <div className="text-center">
                <button
                  className="underline font-medium text-gray-900"
                  onClick={() => setShowAllQty((v) => !v)}
                >
                  {showAllQty ? "Hide quantities" : "See more quantities"}
                </button>
              </div>
            </div>

            {/* Browse / Upload cards */}
            <div className="space-y-3">
              <Link to="/visiting-cards/square/templates" className="block">
                <div className="flex items-center justify-between rounded-xl bg-sky-300 px-5 py-5 hover:shadow-md transition cursor-pointer">
                  <div>
                    <div className="text-gray-900 font-semibold text-lg">
                      Browse designs
                    </div>
                    <div className="text-gray-800">
                      Choose one of our templates
                    </div>
                  </div>
                  <ImageIcon size={28} />
                </div>
              </Link>

              <div className="flex items-center justify-between rounded-xl border border-gray-300 bg-white px-5 py-5">
                <div>
                  <div className="text-gray-900 font-semibold text-lg">
                    Upload design
                  </div>
                  <div className="text-gray-800">
                    Have a design? Upload and edit it
                  </div>
                </div>
                <UploadCloud size={26} />
              </div>
            </div>

            {/* Links */}
            <hr className="my-2 border-gray-200" />
            <div className="space-y-4">
              <button className="flex items-center gap-3 underline text-gray-900 font-medium">
                <LayoutGrid size={22} /> Specs & Templates
              </button>
              <hr className="my-2 border-gray-200" />
              <button className="flex items-center gap-3 underline text-gray-900 font-medium">
                <BookOpen size={22} /> Product Options
              </button>
              <hr className="my-2 border-gray-200" />
            </div>
          </div>
        </div>
      </div>

      {/* ==================== NEW: "Your business is one of a kind..." section ==================== */}
      <section className="px-5 md:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left: Text */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold leading-tight text-gray-900">
              Your business is one of a kind. Now your Visiting Card can be,
              too.
            </h2>

            <p className="mt-6 text-gray-700 text-lg leading-8">
              With a fresh box of professional visiting cards comes confidence –
              the knowledge that you’re prepared for every opportunity that
              comes your way. Whether you’re making first impressions, rewarding
              regulars with a loyalty card or giving satisfied clients your
              contact info for next time, we’re here to help you look and feel
              ready to impress.
            </p>

            <p className="mt-4 text-gray-700 text-lg leading-8">
              As you design, we’ll offer you a wide range of personalisation
              options – including paper stocks and finish options – that could
              work for your style, business and budget.
            </p>

            <h3 className="mt-8 text-2xl font-semibold text-gray-900">
              Creative ways to use your visiting cards.
            </h3>

            <p className="mt-4 text-gray-700 text-lg leading-8">
              Are you looking for something specific? Check out these on-trend
              templates for top industries –
              <a href="#" className="underline font-medium">
                {" "}
                Legal
              </a>
              ,{" "}
              <a href="#" className="underline font-medium">
                Accounting & Tax Advice
              </a>
              ,{" "}
              <a href="#" className="underline font-medium">
                Bakeries
              </a>
              ,{" "}
              <a href="#" className="underline font-medium">
                Auto Dealers
              </a>
              ,{" "}
              <a href="#" className="underline font-medium">
                Music
              </a>
              ,{" "}
              <a href="#" className="underline font-medium">
                Beauty & Spa
              </a>
              ,{" "}
              <a href="#" className="underline font-medium">
                Agriculture & Farming
              </a>
              ,{" "}
              <a href="#" className="underline font-medium">
                Medical Professionals
              </a>
              ,{" "}
              <a href="#" className="underline font-medium">
                Taxi Service
              </a>
              ,{" "}
              <a href="#" className="underline font-medium">
                Graphic Design
              </a>
              ,{" "}
              <a href="#" className="underline font-medium">
                Courier Services
              </a>{" "}
              and{" "}
              <a href="#" className="underline font-medium">
                more
              </a>
              .
            </p>

            <p className="mt-6 text-gray-700 text-lg">
              For Bulk orders exceeding Rs. 10,000 in value, contact our{" "}
              <a href="#" className="underline font-medium">
                Customer Care
              </a>{" "}
              for any assistance.
            </p>

            <div className="mt-6 text-gray-700 text-lg font-semibold">
              <p>Country of origin: India</p>
            </div>

            <p className="mt-6 text-gray-700 text-lg">
              Vistaprint offers{" "}
              <a href="#" className="underline font-medium">
                Classic Visiting Cards design templates
              </a>{" "}
              in assorted styles.
            </p>

            <button className="mt-4 text-black-600 underline font-medium">
              FAQs &rarr;
            </button>
          </div>

          {/* Right: Image panel */}
          <div className="relative">
            <div className="relative h-[420px] md:h-[520px] rounded-3xl overflow-hidden">
              {/* mustard background */}
              <div className="absolute inset-0 bg-[#f6d06a]" />
              {/* angled white shape in the top-left (to mimic screenshot) */}
              <div className="absolute  bg-white rotate-[-28deg] rounded-3xl shadow-sm" />
              {/* card image on top */}
              <img
                src={bg4}
                alt="Visiting cards stack"
                className="absolute right-6 md:right-10 bottom-6 w-[78%] max-w-[620px] rounded-xl shadow-2xl rotate-[-10deg]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="p-8">
        <div>
          <h2 className="text-2xl font-bold px-4">Related products</h2>
          <ProductCarousal data={data} slideshow={5} />
        </div>
        <div className="py-10">
          <h2 className="text-2xl font-bold px-4">
            Frequently bought together with this product
          </h2>
          <ProductCarousal data={data} slideshow={5} />
        </div>
      </section>

      <section className="  m-auto">
        <div className="">
          <ReviewsSection reviews={reviews} total={122} />
        </div>
      </section>

      <section className="  m-auto">
        <div className="">
          <FAQPage />
        </div>
      </section>
    </div>
  );
}

export default Description;
