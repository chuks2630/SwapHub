'use client'
import { useEffect, useState } from "react"
import { placeholderImage, t, isLogin } from "@/utils"
import Image from "next/image"
import AdsCard from "@/components/Cards/AdsCard"
import AdsCardSkeleton from "@/components/Skeleton/AdsCardSkeleton"
import BreadcrumbComponent from "@/components/Breadcrumb/BreadcrumbComponent" 
import Link from "next/link"
import ItemSelectionModal from './ItemSelectionModal';
import EditChestModal from "./EditChestModal"
import toast from 'react-hot-toast';
import { getUserChestsApi, getMyItemsApi , addChestItemApi, deleteChestItemApi, updateChestApi, deleteChestApi} from "@/utils/api";
import NoDataFound from '../../../../public/assets/no_data_found_illustrator.svg'
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";
import { Checkbox, Tooltip  } from 'antd'
import { useRouter } from "next/navigation"
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";

const SingleChest = ({slug}) => {
    const router = useRouter();
    const [chestData, setChestData] = useState([]);
     const [IsLoading, setIsLoading] = useState(true)
     const [isModalVisible, setIsModalVisible] = useState(false);
     const [isEditModalVisible, setIsEditModalVisible] = useState(false);
     const [selectedItems, setSelectedItems] = useState([]);
    const [userItems, setUserItems] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const [IsLoadMore, setIsLoadMore] = useState(false)
    const [chests, setChests] = useState([]);
    const [deleteItem, setDeleteItem] = useState([]);
    const [chestDetails, setChestDetails] = useState({
        id: "",
        name: "",
        description: "",
        chest_type: "",
      });
    const systemSettingsData = useSelector((state) => state?.Settings)
    const CurrencySymbol = systemSettingsData?.data?.data?.currency_symbol
    const [errors, setErrors] = useState({});
    const [totalPrice, setTotalPrice] = useState(0);
    const [count, setCount] = useState(0);


    const getChestData = async ()=>{
        try {
        const response = await getUserChestsApi.getChest({slug:slug});
        const data = response?.data?.data[0];
        if(response?.data?.error == false){
            setChestData(data);
            setChests(response?.data?.data);
            
        }else{
            console.log("Error in response: ", response.data.message);
        }
        
        } catch (error) {
            console.error(error)
        } finally{
            setIsLoading(false);
        }
        
    }

    useEffect(() => {
        if (chestData?.items) {
          const newTotalPrice = chestData.items.reduce((sum, item) => sum + item.price, 0);
          const num = chestData.items.length;
          setTotalPrice(newTotalPrice);
          setCount(num);
        }
      }, [chestData]); 

      useEffect(() => {
        if (isLogin()) {
            getChestData();
        } else {
            toast.error('Please Login to Continue');
        }
    }, [slug]); 
    

    useEffect(() => {
        if (chestData) {
            setChestDetails({ 
                id: chestData.id,
                name: chestData.name || "",
                description: chestData.description || "",
                chest_type: chestData.chest_type || "",
                slug: chestData.slug || ""
                 });
        }
    }, [chestData]);

    const getUserItems = async (page) => {
        try {
            const status = 'approved';
            const res = await getMyItemsApi.getMyItems({ page, status: status })
            const data = res?.data
            if (data?.error === false) {
                // If it's a load more operation
                if (page !== undefined && page > 1) {
                    setUserItems((prevData) => [...prevData, ...data?.data?.data]);
                } else {
                    // Initial load or reload
                    setUserItems(data?.data?.data);
                }
                // Set pagination data and stop loading states
                setCurrentPage(data?.data?.current_page);
                setLastPage(data?.data?.last_page);
            } else {
                console.log("Error in response: ", data.message);
            } 
        } catch (error) {
            console.error(error);
        }finally{

            setIsLoadMore(false);
        }
    }

    useEffect(() => {
        getUserItems()
        }, [])

     const handleLoadMore = () => {
        setIsLoadMore(true)
         getUserItems(currentPage + 1); 
    };

    const addItem = async () => {
        try {
            const data = {
                item_id: selectedItems,
                chest_id: chestData.id
            }
            const response = await addChestItemApi.sendRequest(data)
            if (response?.data?.error == false){
                const newChest = response?.data?.data;
                setChestData(newChest);
                toast.success('Items added Successfully')
            }else{
                console.log("Error in response: ", response?.data?.message);
                toast.error(response?.data?.message)
            }
        } catch (error) {
            console.error(error);
        }
    }

const NoAds = () => {
        return (
            <div className="col-12 text-center no_data_conatiner">
                <div>
                    <Image loading="lazy" src={NoDataFound} alt="no_img" width={200} height={200} onError={placeholderImage} />
                </div>
                <div className="no_data_found_text">
                    <h3>{t('noAdsFound')}</h3>
                    <span className="maxwidth">{t('noAdsAvailable')}</span>
                </div>
            </div>
        )
    }

      const handleCheckboxChange = (itemId) => {
        setDeleteItem((prev) =>
          prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
        );
      };

      const buttonClass = deleteItem.length > 0 ? "" : "btn-disabled";
    const isDisabled = deleteItem.length > 0 ? false : true ;


    const deleteChestItem = () => {
            Swal.fire({
                title: `${t('areYouSure')} \u200E`,
                text: 'You want to delete this Items',
                icon: "warning",
                showCancelButton: true,
                customClass: {
                    confirmButton: 'Swal-confirm-buttons',
                    cancelButton: "Swal-cancel-buttons"
                },
                confirmButtonText: t("yes"),
            }).then(async (result) => {
                if (result.isConfirmed) {
                    try{
                        if(deleteItem.length > 0){
                            const data = {
                                item_id: deleteItem,
                                chest_id: chestData.id
                            }
                            const res = await deleteChestItemApi.deleteItem(data)
                            if (res?.data?.error == false){
                                toast.success('Items deleted Successfully')
                            }
                        }else{
                            toast.error('Select Items You Want to delete')
                        }
                    }catch(error){
                        console.error(error)
                    }
                }
            });
        }
    
    const validateForm = () => {
        let newErrors = {};
        if (!chestDetails.name.trim()) newErrors.name = "Name is required";
        if (!chestDetails.description.trim()) newErrors.description = "Description is required";
        if (!chestDetails.chest_type) newErrors.chest_type = "Please select a visibility";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0; // Returns true if no errors
    };
    const handleChestEditSubmit = async () => {
        if (!validateForm()) {
          console.log("Validation failed!", errors);
          return;
       }
    
       if(isLogin()){
        const res = await updateChestApi.editChest(chestDetails);
        if(res?.data?.error == false){
            toast.success('Collection has been updated successfully')
            router.push('/chestads');
        }
       }
    
      }

    const handleDeleteChest = () =>{
        Swal.fire({
            title: `${t('areYouSure')} \u200E`,
            text: 'You want to delete this Collection',
            icon: "warning",
            showCancelButton: true,
            customClass: {
                confirmButton: 'Swal-confirm-buttons',
                cancelButton: "Swal-cancel-buttons"
            },
            confirmButtonText: t("yes"),
        }).then(async (result) => {
            if (result.isConfirmed) {
                try{
                        const data = {
                            chest_id: chestData.id
                        }
                        const res = await deleteChestApi.delete(data)
                        if (res?.data?.error == false){
                            toast.success('Collection deleted Successfully')
                            router.push('/chestads');
                        }


                }catch(error){
                    console.error(error)
                }
            }
        });
    }

    return (
        <>
        <div className="container-fluid">
            <div className="row mt-5 justify-content-center gap-3">
                <div className="col-md-4  mb-5">
                     <div className='listing_product_card'>
                                                        <div className='listing_product_card_head'>
                                                            <div className='prod_name'>
                                                                <span>{chestData?.name}</span>
                                                            </div>
                                                            <div className='price_ad'>
                                                                <div className='price'>
                                                                    <span>{CurrencySymbol}</span>
                                                                    <span>{totalPrice}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className='ad_details'>
                                                        {chestData?.description}
                                                        </div>
                                                        <div className='btn_container'>
                                                            <button className='blakcbtn' onClick={handleDeleteChest} >{t("delete")}</button>
                                                            {chestData?.status == "sold out" || chestData?.status == "rejected" || chestData?.status === "inactive" ? <></> :
                                                                <button className='cyna_btn' onClick={() => setIsEditModalVisible(true)} >
                                                                    {t("edit")}
                                                                </button>
                                                            }
                                                        </div>
                                                    </div>
                    {/* <div className="p-2 chests-col my-3">
                    <div className="chests-box">
                        <h5>
                        {" "}
                        My Other Collections
                        </h5>
                    </div>
                    {
                        filteredChests && filteredChests.map((chest)=>{
                            <div className="chests-box" key={chest.id}>
                            <p style={{ fontSize: "large" }}>{chest.name}</p>
                         </div>
                        })
                    }
                    
                    <div className="pt-5 pb-3 text-center"><Link href={'/add-collection'}><button className="action-btn py-2">Create New Collection</button></Link></div>
                    </div> */}
                </div>
                <div className="col-md-7">
                <div className="d-flex justify-content-between">
                    <div>
                             {
                              count && count > 0 &&
                              <p className="ad_count m-2">Total Ads {count}</p>}

                    </div>
                    <div> 
                    <Tooltip title="Add Item"> 
                    <button className="action-add-btn m-2" onClick={() => setIsModalVisible(true)}><FaPlus /> Add Item</button>
                    </Tooltip>
                    {/* <Tooltip title="Edit Collection">
                    <button className= "action-edit-btn mx-2" onClick={() => setIsEditModalVisible(true)} ><FaEdit /></button>
                    </Tooltip> */}
                    <Tooltip title="Delete Item">
                    <button className= {`${buttonClass} action-delete-btn m-2`} disabled={isDisabled}
                     onClick={deleteChestItem}><FaTrash /> Delete</button>
                    </Tooltip>
                    <ItemSelectionModal
                        visible={isModalVisible}
                        onClose={() => setIsModalVisible(false)}
                        userItems={userItems}
                        selectedItems={selectedItems}
                        setSelectedItems={setSelectedItems}
                        handleLoadMore={handleLoadMore}
                        IsLoadMore={IsLoadMore}  
                        lastPage={lastPage}
                        currentPage={currentPage}
                        chestData = {chestData}
                        addItem = {addItem}
                    />

                    <EditChestModal 
                        visible={isEditModalVisible}
                        onClose={() => setIsEditModalVisible(false)}
                        chestDetails={chestDetails}
                        setChestDetails={setChestDetails}
                        handleChestEditSubmit = {handleChestEditSubmit}

                        />
                    </div>
                </div>
                <div className="row justify-content-center">

                    {
                                                        IsLoading ? (
                                                            Array.from({ length: 12 }).map((_, index) => (
                                                                <div key={index} className="col-xxl-3 col-lg-3 col-6">
                                                                    <AdsCardSkeleton />
                                                                </div>
                                                            ))
                                                        )
                                                            :
                                                            chestData && chestData?.items?.length > 0 ?
                                                                chestData.items.map((item) => (
                                                                    <div key={item?.id} className="col-xxl-3 col-lg-3 col-6 p-2 py-3">
                                                                        <Checkbox
                                                                        checked={deleteItem.includes(item.id)}
                                                                        onChange={() => handleCheckboxChange(item.id)}
                                                                        />
                                                                        <AdsCard data={item} />
                                                                    </div>
                                                                ))
                    
                                                                :
                    
                                                                <NoAds />
                    
                    
                                                    }
                </div>
                </div>
            </div>
        </div>
        </>
    )
}
export default SingleChest