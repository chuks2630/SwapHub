import BarterNow from '@/components/PagesComponent/BarterNow/BarterNow.jsx';

const BarterNowPage = ({params}) => {
    return (
        <>
        <BarterNow slug={params.slug}/>
        </>
    )
}
export default BarterNowPage