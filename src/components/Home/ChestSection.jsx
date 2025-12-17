'use client'
import { useEffect, useState } from "react"
import ChestCard from '../Cards/ChestCard'
import { useSelector } from "react-redux";
import Link from "next/link";
import InfiniteScroll from "react-infinite-scroll-component";
import { getUserChestsApi } from "@/utils/api";
import ProductCardSkeleton from "../Skeleton/ProductCardSkeleton.jsx";
import NoData from "../NoDataFound/NoDataFound.jsx";
import { userSignUpData } from "../../redux/reuducer/authSlice";

const ChestSection = () => {
const userData = useSelector(userSignUpData);
const [Chests, setChests] = useState([]);
const [currentPage, setCurrentPage] = useState(1);
const [hasMore, setHasMore] = useState(true);
const [page, setPage] = useState(1);
const [isLoading, setIsLoading] = useState(false);
const getChestsData = async () => {
    if (page === 1) {
        setIsLoading(true);
    }
        try {
            const res = await getUserChestsApi.getChest()
            // console.log(res);
            const data = res?.data
            // console.log(data.data)
                if (data?.data?.length  > 0) {
                    const currentPage = data?.data?.current_page;
                    const lastPage = data?.data?.last_page;
                    setChests((prevData) => [...prevData, ...data?.data]);
                    setHasMore(currentPage < lastPage);
                } else {
                    // Initial load or reload
                    setChests([]);
                }
           
        } catch (error) {
            console.log(error)
        } finally{
            setIsLoading(false);
        }
    }

    useEffect(() => {
            getChestsData()
    }, [page]);

    const fetchMoreData = () => {
        setPage(prevPage => prevPage + 1);
    };

    const AllItemLoader = () => {
        return <div className="loader p-5"></div>
    }

    return(
        <div className="container my-4">
                <h4>Popular Collections</h4>
                {
                                isLoading ? (
                                    <div className="row top_spacing product_card_card_gap">
                                        {[...Array(8)].map((_, index) => (
                                            <div className="col-xxl-3 col-lg-4 col-md-6 col-6" key={index}>
                                                <ProductCardSkeleton />
                                            </div>
                                        ))}
                                    </div>
                                )
                                    :
                                    (
                                        Chests.length > 0 ? (
                                            <InfiniteScroll
                                                dataLength={Chests.length}
                                                next={fetchMoreData}
                                                hasMore={hasMore}
                                                loader={<AllItemLoader />}
                                            >
                                                <div className={`row product_card_card_gap ${'top_spacing'}`}>
                                                {Chests
                                                    ?.filter((data) => data.items && data.items.length > 0) // Only chests with items
                                                    .map((data, index) => (
                                                        <div className="col-xxl-3 col-lg-4 col-md-6 col-6 product_card_card_gap" key={index}>
                                                        <Link href={userData?.id === data?.user_id ? `/my-chest/${data?.slug}` : `/chest-details/${data.slug}`} prefetch={false}>
                                                            {isLoading ? (
                                                            <ProductCardSkeleton /> // Show skeleton while loading
                                                            ) : (
                                                            <ChestCard data={data} /> // Show product card when loaded
                                                            )}
                                                        </Link>
                                                        </div>
                                                    ))}

                                                </div>
                                            </InfiniteScroll>
                                        ) :
                                            (
                                                Chests.length === 0 && <NoData />
                                            )
                                    )}
            </div>
    )
}
export default ChestSection