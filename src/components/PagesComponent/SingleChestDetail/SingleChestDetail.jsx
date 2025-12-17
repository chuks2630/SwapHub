'use client'
import { useEffect, useRef, useState } from "react";
import { isLogin } from '@/utils';
import MakeOfferModal from "@/components/ProductDetails/MakeOfferModal";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight, FaHeart, FaRegCalendarCheck, FaRegHeart, FaRegLightbulb } from "react-icons/fa6";
import { RiArrowLeftLine, RiArrowRightLine } from "react-icons/ri";
import { FiShare2 } from "react-icons/fi";
import { IoChatboxEllipsesOutline, IoLocationOutline } from "react-icons/io5";
import { placeholderImage, t, useIsRtl } from "@/utils";
import { useParams, usePathname, useRouter } from "next/navigation";
import { getUserChestsApi, itemOfferApi, manageFavouriteApi } from "@/utils/api";
import Swal from "sweetalert2";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import NoData from "@/components/NoDataFound/NoDataFound";
import BreadcrumbComponent from "@/components/Breadcrumb/BreadcrumbComponent";
import { userSignUpData } from "@/redux/reuducer/authSlice";
import Loader from "@/components/Loader/Loader";
import { CurrentLanguageData } from "@/redux/reuducer/languageSlice";
import { MdOutlineAttachFile, MdVerifiedUser } from "react-icons/md";
import Link from "next/link";
import { IoMdStar } from "react-icons/io";
import { BsExclamationOctagon } from "react-icons/bs";
import { Dropdown } from "antd";
import { HiArrowsRightLeft } from "react-icons/hi2";
import ReactShare from "@/components/SEO/ReactShare";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import ProductCard from "@/components/Cards/ProductCard";
import ProductCardSkeleton from "@/components/Skeleton/ProductCardSkeleton";

const SingleChestDetail = () => {

    const swiperRef = useRef();
    const descriptionRef = useRef(null);
    const isRtl = useIsRtl();
    const systemSettingsData = useSelector((state) => state?.Settings)
    const path = usePathname()
    const CompanyName = systemSettingsData?.data?.data?.company_name
    const currentUrl = `${process.env.NEXT_PUBLIC_WEB_URL}${path}`;
    const userDetails = useSelector(userSignUpData)
    const CurrentLanguage = useSelector(CurrentLanguageData)
    const CurrencySymbol = systemSettingsData?.data?.data?.currency_symbol
    const [showFullDescription, setShowFullDescription] = useState(false);
    const [chestData, setChestData] = useState({});
     const router = useRouter();
    const pathname = useParams();
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const slug = pathname.slug;
    const [isLoading, setIsLoading] = useState(false);
    const [isReportModal, setIsReportModal] = useState(false)
    const UserData = useSelector(userSignUpData)
    
       useEffect(() => {
            if (swiperRef && swiperRef?.current) {
                swiperRef?.current?.changeLanguageDirection(isRtl ? 'rtl' : 'ltr');
            }
        }, [isRtl]);

    const fetchChestData = async () => {
            try {
                setIsLoading(true); // Set loading to true when fetching data
                const response = await getUserChestsApi.getChest({
                    slug: slug,
                    // sort_by: sort_by === "default" ? "" : sort_by // Map "default" to ""
                });
                // console.log(response);
                const responseData = response?.data?.data;
                // console.log(responseData[0])
                if (responseData) {
                    setChestData(responseData[0]);
                    setIsLoading(false); // Set loading to false after data is fetched
    
                } else {
                    console.error("Invalid response:", response);
                }
            } catch (error) {
                console.error("Error:", error);
            } finally {
                setIsLoading(false); // Set loading to false after data is fetched
            }
        }
        useEffect(() => {
            fetchChestData()
        }, [slug])


        const breakpoints = {
            0: {
                slidesPerView: 2,
            },
            430: {
                slidesPerView: 2,
            },
            576: {
                slidesPerView: 2.5,
            },
            768: {
                slidesPerView: 3,
            },
            1200: {
                slidesPerView: 3,
            },
            1400: {
                slidesPerView: 3,
            },
        };

        const swipePrev = () => {
            swiperRef?.current?.slidePrev();
        };
    
        const swipeNext = () => {
            swiperRef?.current?.slideNext();
        };

        const fullDescription = chestData?.description
        const userData = chestData && chestData?.user

        const toggleDescription = () => {
            setShowFullDescription(!showFullDescription);
            const descriptionBody = descriptionRef.current;
            if (descriptionBody) {
                descriptionBody.classList.toggle('show-full-description');
            }
        };
    
        const getDescriptionHeight = () => {
            return showFullDescription ? "100%" : '300px'; // Adjust height as needed
        };
    
        const maxLength = 350; // Maximum length for truncated description
    
        const truncatedDescription = fullDescription?.length > maxLength && !showFullDescription
            ? `${fullDescription?.slice(0, maxLength)}...`
            : fullDescription;

            const formatDate = (dateString) => {
                const date = new Date(dateString);
                const options = { year: 'numeric', month: 'short', day: 'numeric' };
                return new Intl.DateTimeFormat('en-US', options).format(date);
            };
        
            const formattedDate = chestData?.created_at ? formatDate(chestData.created_at) : '';
        
            const extractYear = (dateString) => {
                const date = new Date(dateString);
                return date.getFullYear();
            };
            const memberSinceYear = userData?.created_at ? extractYear(userData.created_at) : '';

            const handleReportAd = () => {
            
                    if (!isLogin()) {
                        toast.error(t('loginFirst'))
                        return
                    }
            
                    setIsReportModal(true)
                }

                const handleCheckLogin = (e) => {
                        e.preventDefault()
                        if (isLogin()) {
                            if (UserData?.name && UserData?.email && UserData?.mobile) {
                                router.push(`/barter-now/${chestData.slug}`)
                            } else {
                                Swal.fire({
                                    title: "Opps!",
                                    text: "You need to update your profile first for chest exchange!",
                                    icon: "warning",
                                    showCancelButton: false,
                                    customClass: {
                                        confirmButton: 'Swal-confirm-buttons',
                                    },
                                    confirmButtonText: "Ok",
                                }).then((result) => {
                                    if (result.isConfirmed) {
                                        router.push('/profile/edit-profile')
                                    }
                                });
                            }
                        } else {
                            Swal.fire({
                                icon: "error",
                                title: "Oops...",
                                text: t("loginFirst"),
                                allowOutsideClick: false,
                                customClass: {
                                    confirmButton: 'Swal-confirm-buttons',
                                },
                            })
                        }
                    }

    return(
         isLoading ? (
            <Loader />
        ) : (
            <>
                <BreadcrumbComponent title2={chestData?.name} />
                <section id='product_details_page'>
                    {
                        chestData ? (
                            <div className="container">

                                <div className="main_details">
                                    <div className="row" id='details_main_row'>
                                        <div className="col-md-12 col-lg-8">
                                            <div className="">
                                                <div className="position-relative">
                                                <Swiper
                                                    onSwiper={(swiper) => {
                                                        swiperRef.current = swiper;
                                                    }}
                                                    dir={isRtl ? "rtl" : "ltr"}
                                                    slidesPerView={3}
                                                    spaceBetween={20}
                                                    className="subscription-swiper"
                                                    breakpoints={breakpoints}
                                                    freeMode={true}
                                                    modules={[FreeMode]}
                                                >
                                            {isLoading ? (
                                                Array(4).fill(0).map((_, index) => (
                                                    <SwiperSlide key={index}>
                                                        <ProductCardSkeleton />
                                                    </SwiperSlide>
                                                ))
                                            ) : (
                                                chestData.items && chestData.items.map((data, index) => (
                                                    <SwiperSlide key={index}>
                                                        <ProductCard data={data}/>
                                                    </SwiperSlide>
                                                ))
                                            )}
                                            </Swiper>
                                                    <>
                                                         <button className="pop_cat_btns chest_item_left_btn" onClick={swipePrev}>
                                                            <RiArrowLeftLine size={24} color="white" />
                                                        </button>
                                                        <button className="pop_cat_btns chest_item_right_btn" onClick={swipeNext}>
                                                            <RiArrowRightLine size={24} color="white" />
                                                        </button>
                                                    </>
                                                </div>
                                            </div>
                                            {fullDescription &&
                                                <div className="description_card card">
                                                    <div className="card-header">
                                                        <span>{t('description')}</span>
                                                    </div>
                                                    <div
                                                        className="card-body"
                                                        style={{ maxHeight: getDescriptionHeight() }}
                                                        ref={descriptionRef}
                                                    >
                                                        <p>{truncatedDescription}</p>
                                                    </div>
                                                    {fullDescription?.length > maxLength && (
                                                        <div className="card-footer">
                                                            <button onClick={toggleDescription}>
                                                                {showFullDescription ? t('seeLess') : t('seeMore')}
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            }

                                        </div>
                                        <div className="col-md-12 col-lg-4">
                                            <div className="product card">
                                                <div className="card-body">
                                                    <div className="product_div">
                                                        <div className="title_and_price">
                                                            <span className='title'>
                                                                {chestData?.name}
                                                            </span>
                                                            <div className="price">
                                                                <span>{CurrencySymbol}</span>
                                                                <span>{chestData?.estimated_price}</span>
                                                            </div>
                                                        </div>
                                                        {/* <div className="like_share">
                                                            {chestData?.is_liked === true ? (
                                                                <button className="isLiked" onClick={handleLikeItem}><FaHeart size={20} /></button>

                                                            ) : (
                                                                <button onClick={handleLikeItem}><FaRegHeart size={20} /></button>
                                                            )}

                                                            <Dropdown overlay={<ReactShare currentUrl={currentUrl} handleCopyUrl={handleCopyUrl} data={chestData?.name} CompanyName={CompanyName} />} placement="bottomRight" arrow>
                                                                <button><FiShare2 size={20} /></button>
                                                            </Dropdown>


                                                        </div> */}
                                                    </div>
                                                    <div className="product_id">
                                                        <FaRegCalendarCheck size={16} />
                                                        <span> {t('postedOn')}: {formattedDate} </span>

                                                    </div>
                                                </div>

                                            </div>
                                            <div className="user_profile_card card">

                                                {
                                                    (userData?.is_verified === 1 || memberSinceYear) &&
                                                    <div className="seller_verified_cont">
                                                        {
                                                            userData?.is_verified === 1 &&
                                                            <div className="verfied_cont">
                                                                <MdVerifiedUser size={16} />
                                                                <p className="verified_text">{t('verified')}</p>
                                                            </div>
                                                        }
                                                        {
                                                            memberSinceYear &&
                                                            <p className="member_since">
                                                                {t('memberSince')}: {memberSinceYear}
                                                            </p>
                                                        }

                                                    </div>

                                                }

                                                <Link href={`/seller/${chestData?.user_id}`} className="card-body">
                                                    <div className="profile_sec_Cont">
                                                        <div className="profile_sec">

                                                            <Image loading='lazy' src={userData?.profile !== null ? userData?.profile : systemSettingsData?.data?.data?.placeholder_image} alt='profile' className="profImage" width={80} height={80} onErrorCapture={placeholderImage} />

                                                            <div className="user_details">
                                                                <span className="user_name">
                                                                    {userData?.name}
                                                                </span>
                                                                <div className="seller_Rating_cont">
                                                                    <IoMdStar size={16} />
                                                                    {
                                                                        chestData?.user?.reviews_count > 0 && chestData?.user?.average_rating ?

                                                                            <p className="seller_rating">{Math.round(chestData?.user?.average_rating)} | {chestData?.user?.reviews_count} {t('ratings')}</p>
                                                                            :
                                                                            <p className="seller_rating">{t('noRatingsYet')}</p>
                                                                    }
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <FaArrowRight size={24} className="arrow_right" />
                                                    </div>
                                                </Link>
                                                <div className="card-footer">

                                                    <button className='chatBtn' >
                                                        <span><IoChatboxEllipsesOutline size={20} /></span>
                                                        <span>{t('startChat')}</span>
                                                    </button>
                                                    <button className='chatBtn' onClick={handleCheckLogin} >
                                                        <span><HiArrowsRightLeft size={20} /></span>
                                                        <span>Barter Now</span>
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="report_adId_cont">
                                                <div className="reportLabelCont">
                                                    <div className="reportIconCont">
                                                        <BsExclamationOctagon size={24} />
                                                    </div>
                                                    <p>{t('reportItmLabel')}</p>
                                                </div>
                                                <div className="report_Ad">
                                                    <span>{t('adId')} #{chestData?.id}</span>
                                                    <button onClick={handleReportAd} className="reportSeller">{t('reportAd')}</button>
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                                {/* {similarData?.length > 0 &&
                                    <>
                                        <div className="row related_prod_head">
                                            <div className="col-12">
                                                <h4 className="pop_cat_head">{t('relatedAds')}</h4>
                                            </div>
                                        </div>
                                        <div className="row blog_card_row_gap">
                                            <SimilarProducts similarData={similarData} setSimilarData={setSimilarData} />
                                        </div>
                                    </>
                                } */}
                            </div>
                        ) : (
                            <div>
                                <NoData />
                            </div>
                        )
                    }
                </section>
                {/* <MakeOfferModal IsOpenMakeOffer={IsOpenMakeOffer} OnHide={() => setIsOpenMakeOffer(false)} offerData={offerData} />
                {isReportModal && <ReportModal IsReportModalOpen={isReportModal} OnHide={() => setIsReportModal(false)} itemID={chestData?.id} />} */}
            </>
        )
    )
}
export default SingleChestDetail