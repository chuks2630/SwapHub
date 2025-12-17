import Image from "next/image";
import { placeholderImage , t} from "@/utils";

const ChooseItem = ({handleChooseSelect, chestData, selectedItems, handleChooseItemSubmit, totalPrice}) => {

    return (
        <>
        <div className="col-12">
            <div className="row">
                <div className="col-12">
                    <div className="row">
                        {
                            chestData.items && chestData.items.map((data, index) => (
                                <div className= "col-md-2 col-4 p-2 cursor-pointer"  key={index} >
                                <Image src={data.image}   width={20} height={20} alt="Product" className={`product_card_prod_img ${
                                    selectedItems.includes(data.id) ? "clicked" : ""
                                  }`} onErrorCapture={placeholderImage} onClick={() => handleChooseSelect(data.id, data.price)} />
                                </div>
                            ))
                        }
                        
                    </div>
                </div>
                <div className="col-12 my-5">
                    <h6>Selected Items &nbsp; &nbsp; &nbsp; <span className="badge">{selectedItems.length}</span></h6>
                    <h6>Estimated Worth &nbsp; &nbsp; &nbsp; <span className="badge">{totalPrice.toLocaleString()}</span></h6>
                </div>
                <div className="formBtns">
                        <button type='button' className='nextBtn' onClick={handleChooseItemSubmit}>{t('next')}</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default ChooseItem