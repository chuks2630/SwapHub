import Image from "next/image";
import React, {useState } from 'react';
import { placeholderImage , t} from "@/utils";
const ReviewRequest = ({selectedItemsData, exchangeItems, handlefullsubmission, totalPrice, exchangeTotalPrice, handleGoBack}) => {

    return (
        <>
        <div className="col-12">
                    <div className="row">
                        <div className="col-12">
                            <h5>Exchange Request</h5>
                            <p>Items You Want</p>
                            <div className="row">
                            {selectedItemsData.length > 0 ? (
                                selectedItemsData.map((item) => (
                                    <div className= "col-md-2 col-4 p-2"  key={item.id} >
                                    <Image src={item.image} width={50} height={50}  onErrorCapture={placeholderImage} alt="Selected Item" className='product_card_prod_img' />
                                </div>
                                ))
                                ) : (
                                <p>No selected items</p>
                                )
                            }
                                    
                            </div>
                            <div className="my-3">
                            <p>Estimated Value &nbsp; &nbsp; &nbsp; <span className="badge">{totalPrice}</span></p>
                            </div>
                            <h5 className="mt-5">Trading With</h5>
                            <div className="row">
                            {exchangeItems.length > 0 ? (
                                exchangeItems.map((item) => (
                                    <div className= "col-md-2 col-4 p-2"  key={item.id} >
                                    <Image src={item.image} width={50}  onErrorCapture={placeholderImage} height={50} alt="Selected Item" className='product_card_prod_img' />
                                </div>
                                ))
                                ) : (
                                <p>No exchange items</p>
                                )
                            }
                                
                            </div>
                        </div>
                        <div className="col-12 my-3">
                            <p>Estimated Value &nbsp; &nbsp; &nbsp; <span className="badge">{exchangeTotalPrice.toLocaleString()}</span></p>
                        </div>
                        <div className="formBtns">
                                <button className='backBtn' onClick={handleGoBack}>{t('back')}</button>
                                <button type='button' className='nextBtn' onClick={handlefullsubmission}>Submit Request</button>
                        </div>
                    </div>
                </div>
        </>
    )
}
export default ReviewRequest