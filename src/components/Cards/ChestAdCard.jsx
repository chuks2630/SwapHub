'use client'
import { useSelector } from "react-redux";
import { placeholderImage, t } from "@/utils"
import Image from 'next/image';
import { IoTimerOutline } from "react-icons/io5";
import { MdOutlineLiveTv, MdOutlineSell } from "react-icons/md";
import Link from "next/link";
import { MdAirplanemodeInactive } from "react-icons/md";
import { useEffect, useState } from "react";

const ChestAdCard = ({data, sortBy}) => {
    const isApprovedSort = sortBy === 'approved';
    const systemSettingsData = useSelector((state) => state?.Settings)
    const CurrencySymbol = systemSettingsData?.data?.data?.currency_symbol
    const items = data.items
    const [totalPrice, setTotalPrice] = useState(0);
    useEffect(()=> {
        if(data.items){
            const newTotalPrice = data.items.reduce((sum, item) => sum + item.price, 0);
            setTotalPrice(newTotalPrice);
        }
    })

    return(
        <Link href={`/my-chest/${data?.slug}`} className="chest-ad-card position-relative">
            {/* <div className="chest-card-header">
                <h3>{data?.name}</h3>
            </div> */}
            <div className="chest-image-container ">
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
                : <small className="no-item">No item in collection </small>
            }
                 
                {data?.status === 'approved' ? (
                                    isApprovedSort ? (
                                        <div className="product_card_featured_cont">
                                            <MdOutlineLiveTv size={16} color="white" />
                                            <p className="product_card_featured">{t('live')}</p>
                                        </div>
                                    ) : data?.is_feature ? (
                                        <div className="product_card_featured_cont">
                                            <BiBadgeCheck size={16} color="white" />
                                            <p className="product_card_featured">{t('featured')}</p>
                                        </div>
                                    ) : (
                                        <div className="product_card_featured_cont">
                                            <MdOutlineLiveTv size={16} color="white" />
                                            <p className="product_card_featured">{t('live')}</p>
                                        </div>
                                    )
                                ) : data?.status === 'review' ? (
                                    <div className="product_card_featured_cont">
                                        <IoTimerOutline size={16} color="white" />
                                        <p className="product_card_featured">{t('review')}</p>
                                    </div>
                                ) : data?.status === 'rejected' ? (
                                    <div className="product_card_featured_cont reject_alert">
                                        <RxCross2 size={16} color="white" />
                                        <p className="product_card_featured">{t('rejected')}</p>
                                    </div>
                                ) : data?.status === 'inactive' ? (
                                    <div className="product_card_featured_cont inactive">
                                        <MdAirplanemodeInactive size={16} color="white" />
                                        <p className="product_card_featured">{t('deactivate')}</p>
                                    </div>
                                ) : data?.status === 'sold out' && (
                                    <div className="product_card_featured_cont sold">
                                        <MdOutlineSell size={16} color="white" />
                                        <p className="product_card_featured">{t('soldOut')}</p>
                                    </div>
                                )}
            </div>
            <div className="chest-card-header">
            <p>{data?.name}</p>
                <p><span>{CurrencySymbol}</span>&nbsp;{totalPrice.toLocaleString()}</p>
            </div>
        </Link>
    )
}
export default ChestAdCard