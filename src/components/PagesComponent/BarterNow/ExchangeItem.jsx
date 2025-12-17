import Image from "next/image";
import React, {useState } from 'react';
import { placeholderImage , t} from "@/utils";
import { Menu, Card, Checkbox , Select} from "antd";

const ExchangeItem = ({handleExchangeItemSubmit, exchangeItems, handleGoBack, CurrencySymbol, barterType,handleAuthCheckboxChange, exchangeTotalPrice, Chests,authCheckedItems, authOtherItems, authSelectedCollection, setAuthSelectedCollection}) => {
    const [selectedChestId, setSelectedChestId] = useState(null); // Stores selected chest ID
    const handleChestSelect = (value) => {
    setSelectedChestId(value); // Update selected chest
    }
    const selectedChest = Chests.find((chest) => chest.id === parseInt(selectedChestId));
       return (
               <>
                 <div className="row my-4 p-3">
            
            {/* Sidebar Menu */}
            <div className="col-4">
            <Menu
                mode="vertical"
                selectedKeys={[authSelectedCollection ? authSelectedCollection.id : "other"]}
                onClick={(e) => {
                if (e.key === "other") {
                    setAuthSelectedCollection(authOtherItems); // Show Other Items
                } else {
                    const selected = Chests.find((col) => String(col.id) === String(e.key));
                    setAuthSelectedCollection(selected);

                
                }
                }}
            >
                {Chests
                .filter((collection) => collection.items?.length > 0) // Only collections with items
                .map((collection) => (
                    <Menu.Item key={collection.id}>{collection.name}</Menu.Item>
                ))}
                <Menu.Item key="other">Other Items</Menu.Item> {/* Special Item */}
            </Menu>
            </div>
            {/* Display Items */}
            <div className="col-8">
                <div className="row">
                    {(authSelectedCollection?.items ?? authOtherItems).map((item) => (
                        <div className="col-md-3 col-8" key={item.id}>
                            <Checkbox
                            checked={authCheckedItems.has(item.id)} 
                            onChange={(e) => handleAuthCheckboxChange(item, e.target.checked)} className="my-2" />
                            <Card className="m-2" cover={<img alt="example" src={item.image} />}>
                            <Card.Meta title={item.name} description={CurrencySymbol + ' ' + item.price} />
                            </Card>
                        </div>
                    ))}

                </div>
            </div>
    </div>






               <div className="col-12">
                   <div className="row">
                       {/* <div className="col-12">
                       <label htmlFor="chest">Select Swap Items</label>
                            <div className='extradet_select_wrap my-3'>
                            <Select
                            style={{ width: "100%" }}
                            className="location_select"
                            onChange={handleChestSelect} // No need for `event.target.value`
                            value={selectedChestId || ""} 
                            >
                            <Option value="">Select a Chest</Option>
                            {Chests && Chests.map((Chest) => (
                                <Option key={Chest.id} value={Chest.id}>
                                {Chest.name}
                                </Option>
                            ))}
                            </Select>

                            </div>
                            { selectedChest && (
                           <div className="row">
                               {
                                   selectedChest.items.map((data, index) => (
                                       <div className= "col-md-2 col-4 p-2 cursor-pointer"  key={index} >
                                       <Image src={data.image}   width={20} height={20} alt="Product" className={`product_card_prod_img ${
                                           exchangeItems.includes(data.id) ? "clicked" : ""
                                         }`} onErrorCapture={placeholderImage} onClick={() => handleExchangeSelect(data.id, data.price)} />
                                       </div>
                                   ))
                               }
                               
                           </div>
                           )}
                       </div> */}
                       <div className="col-12 my-5">
                           <h6>Selected Items &nbsp; &nbsp; &nbsp; <span className="badge">{exchangeItems.length}</span></h6>
                           <h6>Estimated Worth &nbsp; &nbsp; &nbsp; <span className="badge">{exchangeTotalPrice.toLocaleString()}</span></h6>
                       </div>
                       <div className="formBtns">
                            {barterType === 'collection' &&
                               <button className='backBtn' onClick={handleGoBack}>{t('back')}</button>
                            }
                               <button type='button' className='nextBtn' onClick={() => handleExchangeItemSubmit()}>{t('next')}</button>
                       </div>
                   </div>
               </div>
               </>
           )
}
export default ExchangeItem