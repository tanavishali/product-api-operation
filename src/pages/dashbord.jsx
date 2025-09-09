import React from "react";
// import Home from '../Components/comanComponent/home'
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { FcRating } from "react-icons/fc";
import { TbMoneybag } from "react-icons/tb";

import {
  FaEnvelope,
  FaPhone,
  FaBuilding,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { li, title } from "framer-motion/client";

const Dashbord = () => {
  const [products, setproduct] = useState([]);

  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState();

  console.log(selectedProduct);

 useEffect(()=>{

  const getproduct= async()=>{
    try{
      const response=await axios.get('https://dummyjson.com/products?limit=100')
      console.log(response);
      
      setproduct(response.data.products);
      console.log(products);
    }
    catch(error){
    console.error('Error fetching products:', error);
  }}
    getproduct();
 }, []);

  const location = useLocation();
  // console.log(loca tion);

  // const path=location.pathname;
  const userData = location.state.user;
  // console.log  (location.state);
  //   const queryParams = new URLSearchParams(location);
  // console.log(queryParams);
  // console.log(userData);
  return (
    <div className="p-6 bg-gray-50 ">
      <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
        Products List
      </h1>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((item) => (
          <li
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
          >
            <div className="h-60 ">
              <img
                src={item.images[0]}
                alt={item.title}
                className="h-60 object-cover hover:scale-105 transition-transform duration-500"
              />
               
            </div>

            <div className="p-5 space-y-3">
              <h2 className="text-lg font-bold text-gray-800 ">
                {item.id}. {item.title}
              </h2>

              <p className="text-sm text-gray-600 ">{item.description}</p>

              <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                {item.category}
              </span>

              <div className="flex justify-between items-center mt-3">
                <span className="text-xl font-bold text-amber-600">
                  {<TbMoneybag />}
                  {item.price}
                </span>
                <span className="text-sm bg-yellow-200 text-yellow-800 px-2 py-1 rounded-md">
                  {<FcRating />} {item.rating}
                </span>
              </div>
              <div className="mt-4">
                <h3 className="font-semibold text-gray-700 mb-2">Reviews:</h3>
                <ul className="space-y-2">
                  {item.reviews && item.reviews.length > 0 ? (
                    item.reviews.map((review, idx) => (
                      <li
                        key={idx}
                        className="border p-2 rounded-lg bg-gray-50 hover:bg-gray-100"
                      >
                        <p className="text-sm">
                          <span className="font-bold text-amber-600">
                            <FcRating /> {review.rating}
                          </span>{" "}
                          - {review.comment}
                        </p>
                        <p className="text-xs text-gray-500">
                          By {review.reviewerName} ({review.reviewerEmail})
                        </p>
                        <p className="text-xs text-gray-500">
                          date : {review.date}
                        </p>
                      </li>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">No reviews yet.</p>
                  )}
                </ul>
              </div>
              {/* Action Button */}
              <button
                onClick={() => {
                  setSelectedProduct(item);
                  setIsOpen(true);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
                more details
              </button>
              {isOpen && selectedProduct && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                  <div className="bg-white p-6 rounded-lg shadow-lg w-96 hover:bg-white hover:shadow-2xl  transition-shadow duration-300">
                    <h2 className="text-lg font-bold text-gray-800 ">
                      {selectedProduct.id}. {selectedProduct.title},{" "}
                      {selectedProduct.returnPolicy} ,{" "}
                      {selectedProduct.warrantyInformation} ,{" "}
                      {selectedProduct.shippingInformation},
                    </h2>
                    <p className="text-sm text-gray-600">
                      {selectedProduct.description}
                    </p>
                    <p className="text-lg font-bold text-amber-600">
                      {" "}
                      Price :{selectedProduct.price} DiscountPercentage:
                      {selectedProduct.discountPercentage}
                    </p>

                    <button
                      onClick={() => setIsOpen(false)}
                      className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashbord;
