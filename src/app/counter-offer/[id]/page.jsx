import dynamic from "next/dynamic";

const CounterOffer = dynamic(() => import("@/components/PagesComponent/CounterOffer/CounterOffer"))
const CounterOfferPage = ({params}) => {

    return (
        <>
            <CounterOffer id = {params.id}/>
        </>
    )
}
export default CounterOfferPage;