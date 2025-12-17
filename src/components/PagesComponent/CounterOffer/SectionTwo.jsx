'use client'
import { t} from "@/utils"
import { Menu, Card, Checkbox } from "antd";


const SectionTwo = ({handleGoBack, handleNext, handleAuthCheckboxChange, authCheckedItems, CurrencySymbol, authUserCollections, authOtherItems, authSelectedCollection, setAuthSelectedCollection}) => {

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
                    const selected = authUserCollections.find((col) => String(col.id) === String(e.key));
                    setAuthSelectedCollection(selected);

                
                }
                }}
            >
                {authUserCollections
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
                    <button className='backBtn' onClick={handleGoBack}>{t('back')}</button>
                    <button type='button' className='nextBtn' onClick={handleNext}>{t('next')}</button>
                </div>
            </div>
        </div>
        </>
    )
}
export default SectionTwo