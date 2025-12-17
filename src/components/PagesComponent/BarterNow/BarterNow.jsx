'use client'
import React, { useEffect,useState } from 'react'
import { useSelector } from 'react-redux'
import BreadcrumbComponent from '../../Breadcrumb/BreadcrumbComponent'
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import {  userSignUpData } from '../../../redux/reuducer/authSlice';
import {getUserChestsApi, swapChestApi, getOtherItemApi, allItemApi } from '@/utils/api'
import ChooseItem from './ChooseItem'
import ExchangeItem from './ExchangeItem'
import ReviewRequest from './ReviewRequest'
import { useRouter, useParams} from 'next/navigation';
import {  isLogin, t } from '@/utils'

const BarterNow = () => {
    const router = useRouter();
    const pathname = useParams();
    const UserData = useSelector(userSignUpData);
    const [selectedItems, setSelectedItems] = useState([]);
    const [exchangeItems, setExchangeItems] = useState([]);
    const [activeTab, setActiveTab] = useState(1)
    const slug = pathname.slug;
     const [DisabledTab, setDisabledTab] = useState({
        chooseItems: false,
        exchangeItems: true,
        sendRequest: true,
      });
    const [chestData, setChestData] = useState({});
    const [Chests, setChests] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [exchangeTotalPrice, setExchangeTotalPrice] = useState(0);
    const [selectedItemsData, setSelectedItemsData] = useState([]);
    const [barterType, setBarterType]  = useState('');
    const [singleItem, setSingleItem] = useState('');
    
    const systemSettingsData = useSelector((state) => state?.Settings)
    const CurrencySymbol = systemSettingsData?.data?.data?.currency_symbol;
    const [authSelectedCollection, setAuthSelectedCollection] = useState(null);
    const [authOtherItems, setAuthOtherItems] = useState([]);
    const [authCheckedItems, setAuthCheckedItems] =useState(new Set());

      
    
    const fetchChestData = async () => {
        try {
            const response = await getUserChestsApi.getChest({
                slug: slug,
            });
            setBarterType('collection');
            if (response?.data?.error == false) {
              const responseData = response?.data?.data;
                setChestData(responseData[0]);

            } else {
                const res = await allItemApi.getItems({slug: slug});
                setBarterType('item')

                if (res?.data?.error == false){
                  const resData = res?.data?.data?.data;
                  console.log(resData);
                  handleChooseSelect(resData[0].id, resData[0].price);
                  setSelectedItemsData(resData);
                  setSingleItem(resData[0]);
                  handleChooseItemSubmit();
                }    
  
            }
        } catch (error) {
            console.error("Error:", error);
        }
    }

    useEffect(() => {
        fetchChestData()
    }, [slug])
    
    useEffect(() => {
      if (chestData && barterType === 'collection') {
          const filteredSelectedItems = chestData.items
          ? chestData.items.filter((item) => selectedItems.includes(item.id))
          : [];
        setSelectedItemsData(filteredSelectedItems);
      }
    }, [selectedItems, chestData, barterType]);



      const handleGoBack = () => {

        setActiveTab((prev) => {
            return prev - 1;
        })
      }

      const handleChooseItemSubmit = () => {
        setActiveTab(2);
        setDisabledTab({
        chooseItems: true,
        exchangeItems: false,
        sendRequest: true,
        })
      }

      const handleExchangeItemSubmit = () => {
        setActiveTab(3);
        setDisabledTab({
        chooseItems: true,
        exchangeItems: true,
        sendRequest: false,
        })
      }

      const handleTabClick = (tab) => {
        if (tab === 1 && !DisabledTab.chooseItems) {
          setActiveTab(1);
        } else if (tab === 2 && !DisabledTab.exchangeItems) {
          setActiveTab(2);
        } else if (tab === 3 && !DisabledTab.sendRequest) {
          setActiveTab(3);
        } 
      }

      
      const handleChooseSelect = (itemId, itemPrice) => {
        setSelectedItems((prevSelected) => {
          if (prevSelected.includes(itemId)) {
            // Remove item → Deduct its price
            setTotalPrice((prevPrice) => prevPrice - itemPrice);
            return prevSelected.filter((id) => id !== itemId);
          } else {
            // Add item → Increase total price
            setTotalPrice((prevPrice) => prevPrice + itemPrice);
            return [...prevSelected, itemId];
          }
        });
      };

  const handleExchangeSelect = (itemId, itemPrice) => {
    setExchangeItems((prevSelected) => {
        if (prevSelected.includes(itemId)) {
          // Remove item → Deduct its price
          setExchangeTotalPrice((prevPrice) => prevPrice - itemPrice);
          return prevSelected.filter((id) => id !== itemId);
        } else {
          // Add item → Increase total price
          setExchangeTotalPrice((prevPrice) => prevPrice + itemPrice);
          return [...prevSelected, itemId];
        }
      });
  };

   const getUserChestsData = async () => {
      try{
        if (!UserData) return;
        const user = UserData.id;
        const res = await getUserChestsApi.getChest({user_id: user});
        const userChests = res?.data?.data || [];
        setChests(userChests);

        const response = await getOtherItemApi.getOtherItem({ user_id: user });
                  const data  = response?.data?.data;
                  setAuthOtherItems(data);
      }catch (error) {
        console.error("Error fetching user chets data:", error)
      }
    } ;
  
  useEffect(()=>{
    getUserChestsData();
  }, [UserData]);

  const swapChest = async () =>{
    const authCheckedArray = [...authCheckedItems];
    const allData = {
        reciever_item:selectedItems,
        sender_item:authCheckedArray,
        reciever_id:chestData.user_id ? chestData.user_id : singleItem.user_id,
    }

    const res = await swapChestApi.sendRequest(allData);
    if (res?.data?.error === true) {
          toast.error(res?.data?.message)
          return
        }else{
            toast.success(res?.data.message)
        }
  }
  const handlefullsubmission = () =>{
     if (!isLogin()) {
          toast.error(t('loginFirst'))
          return
        }

        if (selectedItems.length < 1){
            toast.error('Please Select Items you want from sellers collection')
            return
        }

        if(exchangeItems.length < 1 ){
            toast.error('Please Select Items you want to swap with')
            return
        }

        swapChest();

  }

  const toggleExchangeItem = (item) => {
    setExchangeItems((prev) =>
      prev.some((i) => i.id === item.id)
        ? prev.filter((i) => i.id !== item.id) // Remove if already selected
        : [...prev, item] // Add if not selected
    );
  };

  // const toggleOfferedItem = (item) => {
  //   setOfferedItems((prev) =>
  //     prev.some((i) => i.id === item.id)
  //       ? prev.filter((i) => i.id !== item.id) // Remove if already selected
  //       : [...prev, item] // Add if not selected
  //   );
  // };
  
  const handleAuthCheckboxChange = (item, isChecked) => {
    setAuthCheckedItems((prevChecked) => {
      const updatedChecked = new Set(prevChecked);
      if (isChecked) {
        updatedChecked.add(item.id); // Add item when checked
        toggleExchangeItem(item);
        setExchangeTotalPrice(exchangeTotalPrice + item.price);
      } else {
        updatedChecked.delete(item.id); // Remove item when unchecked
        toggleExchangeItem(item);
        setExchangeTotalPrice(exchangeTotalPrice - item.price);
      }
      return updatedChecked;
    });
  }

    return(
         <>
      <BreadcrumbComponent title2={'Choose Items'} />
      <section className='adListingSect container'>
        <div className="row">
          <div className="col-12">
            <span className='heading'>Choose Items</span>
          </div>

        </div>
        <div className="row tabsWrapper">

          <div className="col-12">
            <div className="tabsHeader">
              {barterType === 'collection' &&
              <span className={`tab ${activeTab === 1 ? 'activeTab' : ''}${DisabledTab.chooseItems ? 'PagArrowdisabled' : ''}`} onClick={() => handleTabClick(1)}>Select Items</span>
            }
              <span className={`tab ${activeTab === 2 ? 'activeTab' : ''}${DisabledTab.exchangeItems ? 'PagArrowdisabled' : ''}`} onClick={() => handleTabClick(2)}>Exchange Items</span>
              <span className={`tab ${activeTab === 3 ? 'activeTab' : ''}${DisabledTab.sendRequest ? 'PagArrowdisabled' : ''}`} onClick={() => handleTabClick(3)}>Review Request</span>
              
            </div>
          </div>

          <div className="col-12">
            <div className="contentWrapper">

              <div className='row'>
                {
                  activeTab === 1 && barterType === 'collection' &&
                  <ChooseItem handleChooseSelect = {handleChooseSelect} totalPrice={totalPrice} chestData = {chestData} selectedItems={selectedItems} handleChooseItemSubmit= {handleChooseItemSubmit} />
                }
                {
                  activeTab === 2 &&
                  <ExchangeItem Chests= {Chests} handleExchangeItemSubmit= {handleExchangeItemSubmit} exchangeTotalPrice={exchangeTotalPrice} handleGoBack={handleGoBack} handleExchangeSelect= {handleExchangeSelect} exchangeItems={exchangeItems} authOtherItems={authOtherItems} authSelectedCollection={authSelectedCollection} setAuthSelectedCollection={setAuthSelectedCollection} handleAuthCheckboxChange={handleAuthCheckboxChange} CurrencySymbol={CurrencySymbol} authCheckedItems={authCheckedItems} barterType={barterType}/> 
                }
                {
                  activeTab === 3 && 
                  <ReviewRequest handleGoBack={handleGoBack} exchangeTotalPrice={exchangeTotalPrice} totalPrice={totalPrice} handlefullsubmission = {handlefullsubmission} selectedItemsData={selectedItemsData} exchangeItems={exchangeItems}/>
                }
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <AdSuccessfulModal IsAdSuccessfulModal={IsAdSuccessfulModal} OnHide={() => setIsAdSuccessfulModal(false)} CreatedAdSlug={CreatedAdSlug} /> */}
    </>
    )
}
export default BarterNow