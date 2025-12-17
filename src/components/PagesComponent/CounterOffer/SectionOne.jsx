'use client'
import { Menu, Card } from "antd";
import NoData from "@/components/NoDataFound/NoDataFound";
import {  placeholderImage, t} from "@/utils";
import { Checkbox } from "antd";
const SectionOne = ({selectedCollection, handleNext, CurrencySymbol, userName, userCollections, setSelectedCollection, handleCheckboxChange, checkedItems, otherItems}) => {

    return (

        <>
        <div className="row my-4 p-3">
        {/* <h6 className="mb-3">{userName}'s Collections</h6> */}
        {/* <div className="justify-content-around d-flex">
                <h6>Selected Items &nbsp; &nbsp; &nbsp; <span className="badge">{checkedItems.size}</span></h6>
                <h6>Estimated Worth &nbsp; &nbsp; &nbsp; <span className="badge">{totalPrice}</span></h6>
                </div> */}
            
            {/* Sidebar Menu */}
            <div className="col-4">
            <Menu
                mode="vertical"
                selectedKeys={[selectedCollection ? selectedCollection.id : "other"]}
                onClick={(e) => {
                if (e.key === "other") {
                    setSelectedCollection(otherItems); // Show Other Items
                } else {
                    const selected = userCollections.find((col) => String(col.id) === String(e.key));
                    setSelectedCollection(selected);

                
                }
                }}
            >
                {userCollections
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
                    {(selectedCollection?.items ?? otherItems).map((item) => (
                        <div className="col-md-3 col-8" key={item.id}>
                            <Checkbox
                            checked={checkedItems.has(item.id)} 
                            onChange={(e) => handleCheckboxChange(item, e.target.checked)} className="my-2" />
                            <Card className="m-2" cover={<img alt="example" src={item.image} />}>
                            <Card.Meta title={item.name} description={CurrencySymbol + ' ' + item.price.toLocaleString()} />
                            </Card>
                        </div>
                    ))}

                </div>
            </div>
    </div>
    <div className="row">
         <div className="col-12">
                <div className="formBtns">
                    <button type='button' className='nextBtn' onClick={handleNext}>{t('next')}</button>
                </div>
        </div>
    </div>
        </>
    )
}
export default SectionOne