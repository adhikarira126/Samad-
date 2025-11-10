import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, ChevronDown, Heart, User } from 'lucide-react';

export default function PashtushWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  const categories = [
    'Pashmina Shawls',
    'Scarves',
    'Wraps',
    'Stoles',
    'Men\'s Collection',
    'Gift Sets'
  ];

  const products = [
    {
      id: 1,
      name: 'Classic Pashmina Shawl',
      price: 299,
      image: 'https://images.unsplash.com/photo-1601924357840-3b57c0c8d7ec?w=400&h=500&fit=crop',
      category: 'Shawls'
    },
    {
      id: 2,
      name: 'Embroidered Silk Scarf',
      price: 189,
      image: 'https://images.unsplash.com/photo-1584249339917-c25f1ba8e808?w=400&h=500&fit=crop',
      category: 'Scarves'
    },
    {
      id: 3,
      name: 'Cashmere Wrap',
      price: 349,
      image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=500&fit=crop',
      category: 'Wraps'
    },
    {
      id: 4,
      name: 'Luxury Stole',
      price: 259,
      image: 'https://images.unsplash.com/photo-1596783968026-3c2f6f2a4c17?w=400&h=500&fit=crop',
      category: 'Stoles'
    },
    {
      id: 5,
      name: 'Floral Pashmina',
      price: 319,
      image: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=400&h=500&fit=crop',
      category: 'Shawls'
    },
    {
      id: 6,
      name: 'Solid Color Scarf',
      price: 169,
      image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=500&fit=crop',
      category: 'Scarves'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-100 to-orange-100 text-amber-900 text-center py-2 text-sm">
        Free Shipping on Orders Over $200 | Authentic Handcrafted Pashminas
      </div>

      {/* Header */}
      <header className="border-b sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <div className="text-2xl font-serif font-bold text-amber-900">
              PASHTUSH
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8 text-sm">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className="hover:text-amber-700 transition-colors"
                  onMouseEnter={() => setActiveCategory(cat)}
                  onMouseLeave={() => setActiveCategory(null)}
                >
                  {cat}
                </button>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button className="hover:text-amber-700">
                <Search size={20} />
              </button>
              <button className="hover:text-amber-700">
                <User size={20} />
              </button>
              <button className="hover:text-amber-700">
                <Heart size={20} />
              </button>
              <button className="hover:text-amber-700 relative">
                <ShoppingCart size={20} />
                <span className="absolute -top-2 -right-2 bg-amber-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden border-t bg-white">
            <nav className="px-4 py-4 space-y-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className="block w-full text-left py-2 hover:text-amber-700"
                >
                  {cat}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601924357840-3b57c0c8d7ec?w=1600&h=900&fit=crop')] bg-cover bg-center opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-amber-900 mb-6">
              Timeless Elegance
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Discover our collection of handcrafted pashminas and cashmere scarves, 
              woven by artisans in the Himalayas.
            </p>
            <button className="bg-amber-900 text-white px-8 py-4 rounded hover:bg-amber-800 transition-colors text-lg font-medium">
              Shop Collection
            </button>
          </div>
        </div>
      </section>

      {/* Category Highlights */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {['Pashmina Shawls', 'Silk Scarves', 'Gift Sets'].map((cat, idx) => (
            <div key={cat} className="group cursor-pointer">
              <div className="relative h-80 overflow-hidden rounded-lg mb-4">
                <img
                  src={`https://images.unsplash.com/photo-${['1601924357840-3b57c0c8d7ec', '1584249339917-c25f1ba8e808', '1590735213920-68192a487bc2'][idx]}?w=600&h=800&fit=crop`}
                  alt={cat}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-serif font-bold mb-2">{cat}</h3>
                  <p className="text-sm opacity-90">Explore Now →</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-amber-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              Bestsellers
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Our most loved pieces, handpicked for their exceptional quality and timeless design
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow group">
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg hover:bg-amber-50 transition-colors">
                    <Heart size={20} className="text-amber-900" />
                  </button>
                </div>
                <div className="p-6">
                  <p className="text-xs text-amber-700 uppercase tracking-wide mb-2">
                    {product.category}
                  </p>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-amber-900">
                      ${product.price}
                    </span>
                    <button className="bg-amber-900 text-white px-4 py-2 rounded hover:bg-amber-800 transition-colors text-sm">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-6">
              Crafted with Heritage
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Each piece in our collection is meticulously handwoven by skilled artisans 
              in the Kashmir Valley, using techniques passed down through generations.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              We source only the finest cashmere and pashmina fibers, ensuring every 
              shawl, scarf, and wrap meets our exacting standards of quality and luxury.
            </p>
            <button className="text-amber-900 border-2 border-amber-900 px-6 py-3 rounded hover:bg-amber-900 hover:text-white transition-colors">
              Our Story
            </button>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600003014755-ba79a7a17d92?w=800&h=600&fit=crop"
              alt="Artisan weaving"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-serif font-bold mb-4">PASHTUSH</h3>
              <p className="text-amber-100 text-sm">
                Authentic handcrafted pashminas and luxury accessories
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-amber-100">
                <li><a href="#" className="hover:text-white">Shawls</a></li>
                <li><a href="#" className="hover:text-white">Scarves</a></li>
                <li><a href="#" className="hover:text-white">Wraps</a></li>
                <li><a href="#" className="hover:text-white">Gift Sets</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-sm text-amber-100">
                <li><a href="#" className="hover:text-white">Our Story</a></li>
                <li><a href="#" className="hover:text-white">Artisans</a></li>
                <li><a href="#" className="hover:text-white">Quality</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="text-sm text-amber-100 mb-4">
                Subscribe for exclusive offers
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Email address"
                  className="flex-1 px-4 py-2 rounded-l text-gray-900 text-sm"
                />
                <button className="bg-amber-700 px-4 py-2 rounded-r hover:bg-amber-600 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-amber-800 pt-8 text-center text-sm text-amber-100">
            <p>© 2024 Pashtush. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}