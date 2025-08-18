'use client';

import { useState, useContext, useEffect } from 'react';
import ProductDetails from '@/components/ProductDetails';
import RecentlyViewed from '@/components/RecentlyViewed';
import { CartContext } from '@/context/CartContext';

export default function ProductDetailsWrapper({ product }) {
  const { addToCart } = useContext(CartContext);

  const [selectedColor, setSelectedColor] = useState( product.variants[0]?.color || '' ); // set the initial Color value of Product
  const [selectedSize, setSelectedSize] = useState('');

  const availableSizesForColor = product.variants.find((v)=> v.color == selectedColor)?.sizes || []; // fix: set the sizes of selected Color

  //save products to recently viewed
  useEffect(() => {
    const storedViewedProducts = JSON.parse(localStorage.getItem('recentlyViewedProducts')) || []
    const updatedViewedProducts = [...storedViewedProducts.filter((p)=> p.id !== product.id), product] // to remove duplicates
    localStorage.setItem('recentlyViewedProducts', JSON.stringify(updatedViewedProducts));
  }, [product])
  

  useEffect(() => {
    setSelectedSize('');
  }, [selectedColor]);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor  ) {
      alert('Please select both Color and Size.');
      return;
    }
    addToCart(product, selectedColor, selectedSize);
  };

  return (
    <>
      <ProductDetails
        product={product}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        onColorSelect={setSelectedColor}
        onSizeSelect={setSelectedSize}
        onAddToCart={handleAddToCart}
        availableSizesForColor={availableSizesForColor}
      />
      <RecentlyViewed />
    </>
  );
}
