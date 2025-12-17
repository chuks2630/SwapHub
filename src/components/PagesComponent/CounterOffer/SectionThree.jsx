'use client'
import { Card } from "antd";
import {  placeholderImage, t} from "@/utils";

const SectionThree = ({exchangeItems, offeredItems, CurrencySymbol, handleGoBack, handleSubmission, totalPrice, authTotalPrice}) => {
    return(
        <>
            <div className="row my-4 p-3">
            <h6>Items You Will Recieve</h6>
           <div className="col-md-6">
                <div className="row">
                {exchangeItems?.map((item) => (
                        <div className="col-md-4 col-6" key={item.id}>
                            <Card className="m-2" cover={<img alt="example" src={item.image} />}>
                            <Card.Meta title={item.name} description={CurrencySymbol + ' ' + item.price.toLocaleString()} />
                            </Card>
                        </div>
                    ))}
                </div>
           </div>
                    <p>Estimated Value: {CurrencySymbol + ' ' + totalPrice}</p>
            </div>
            {/* Display Items */}
            <div className="row">
            <h6>Items You Will Give</h6>
            <div className="col-md-6">
                <div className="row">
                {offeredItems?.map((item) => (
                        <div className="col-md-4 col-6" key={item.id}>
                            <Card className="m-2" cover={<img alt="example" src={item.image} />}>
                            <Card.Meta title={item.name} description={CurrencySymbol + ' ' + item.price} />
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
            <p>Estimated Value: {CurrencySymbol + ' ' + authTotalPrice}</p>
        </div>
        <div className="row">
            <div className="col-12">
                <div className="formBtns">
                    <button className='backBtn' onClick={handleGoBack}>{t('back')}</button>
                    <button type='button' className='nextBtn' onClick={handleSubmission}>{t('submit')}</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default SectionThree;