'use client'
import Image from 'next/image';
import { useSelector } from "react-redux";
import {placeholderImage, t} from "@/utils";
import { FaRegHeart } from "react-icons/fa";
import { useEffect, useState } from "react";

const ChestCard = ({data})=> {
const systemSettingsData = useSelector((state) => state?.Settings)
    const CurrencySymbol = systemSettingsData?.data?.data?.currency_symbol
    const items = data?.items
    const [totalPrice, setTotalPrice] = useState(0);
        useEffect(()=> {
            if(data.items){
                const newTotalPrice = data.items.reduce((sum, item) => sum + item.price, 0);
                setTotalPrice(newTotalPrice);
            }
        })

    return (
        <div className="chest-card">
        <div className="chest-card-header">
          <h5>{data?.name}</h5>
          <button className='chest-icon'>
            <FaRegHeart size={24} className="like_icon" />
          </button>
        </div>
        <div className="chest-image-container">
           {items && items.length > 0
                          ? items.slice(0, 6).map((item) => (
                              <Image 
                                  key={item.id} 
                                  src={item?.image} 
                                  width={120} 
                                  height={100} 
                                  onErrorCapture={placeholderImage} 
                                  className="chest-image" 
                              />
                              ))
                          : ''
           }
        </div>
        <div className="chest-card-header">
        <button className="trade-button">Trade</button>
        <p><span>{CurrencySymbol}</span>&nbsp;{totalPrice.toLocaleString()}</p>
        </div>
      </div>
      

    )
}

export default ChestCard;