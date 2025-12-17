'use client'
import React, { useEffect, useState } from 'react'
import {useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { userSignUpData } from '../../../redux/reuducer/authSlice';
import { getTradeApi, getOtherItemApi, getUserChestsApi, updateRequestApi } from "@/utils/api";
import BreadcrumbComponent from "@/components/Breadcrumb/BreadcrumbComponent";
import NoData from "@/components/NoDataFound/NoDataFound";
import {  placeholderImage} from "@/utils";
import SectionOne from "./SectionOne";
import SectionTwo from "./SectionTwo";
import SectionThree from "./SectionThree";
import CounterSuccessfulModal from './CounterSuccessfulModal';

const CounterOffer = ({id}) => {
    const [collections, setCollections] = useState([]);
     const UserData = useSelector(userSignUpData)
    const [otherItems, setOtherItems] = useState([]);
    const[userCollections, setUserCollections] = useState([]);
    const [selectedCollection, setSelectedCollection] = useState(null)
    const systemSettingsData = useSelector((state) => state?.Settings)
    const CurrencySymbol = systemSettingsData?.data?.data?.currency_symbol;
    const [checkedItems, setCheckedItems] = useState(new Set());
    const [totalPrice, setTotalPrice] = useState(0);
    const [authTotalPrice, setAuthTotalPrice] = useState(0);
    const[userName, setUserName] = useState('');
    const [activeTab, setActiveTab] = useState(1);
    const [authSelectedCollection, setAuthSelectedCollection] = useState(null);
    const [authUserCollections, setAuthUserCollections] = useState([]);
    const [authOtherItems, setAuthOtherItems] = useState([]);
    const [authCheckedItems, setAuthCheckedItems] =useState(new Set());
    const [offeredItems, setOfferedItems] = useState([]);
    const [exchangeItems, setExchangeItems] = useState([]);
    const [IsAdSuccessfulModal, setIsAdSuccessfulModal] = useState(false)

    const getTradeData = async () => {
        try {
            const res = await getTradeApi.getTrade({ id: id });
            const data = res?.data.data;
            console.log(data);
        setCollections(data);
        } catch (error) {
            
        }
        
    }

    const toggleExchangeItem = (item) => {
      setExchangeItems((prev) =>
        prev.some((i) => i.id === item.id)
          ? prev.filter((i) => i.id !== item.id) // Remove if already selected
          : [...prev, item] // Add if not selected
      );
    };

    const toggleOfferedItem = (item) => {
      setOfferedItems((prev) =>
        prev.some((i) => i.id === item.id)
          ? prev.filter((i) => i.id !== item.id) // Remove if already selected
          : [...prev, item] // Add if not selected
      );
    };

    const handleCheckboxChange = (item, isChecked) => {
        setCheckedItems((prevChecked) => {
          const updatedChecked = new Set(prevChecked);
          if (isChecked) {
            updatedChecked.add(item.id); // Add item when checked
            toggleExchangeItem(item);
            setTotalPrice(totalPrice + item.price);
          } else {
            updatedChecked.delete(item.id); // Remove item when unchecked
            toggleExchangeItem(item);
            setTotalPrice(totalPrice - item.price);
          }
          return updatedChecked;
        });
      };


    useEffect ( () => {
        getTradeData();
    }, [id]);

    const getUserCollections = async (user) => {
        
        try {
            const res = await getOtherItemApi.getOtherItem({ user_id: user });
            console.log(res);
            const data  = res?.data?.data;
            setOtherItems(data);
            console.log(data);
            const response = await getUserChestsApi.getChest({ user_id: user });
            setUserCollections(response?.data?.data);
            console.log(response);
        } catch (error) {
            console.error('Error fetching user collections:', error);
        }
    };

    const getAuthUserCollections = async (user) => {
        
      try {
          const res = await getOtherItemApi.getOtherItem({ user_id: user });
          const data  = res?.data?.data;
          setAuthOtherItems(data);
          const response = await getUserChestsApi.getChest({ user_id: user });
          setAuthUserCollections(response?.data?.data);
      } catch (error) {
          console.error('Error fetching user collections:', error);
      }
  };

    useEffect(() => {
        if (collections.length > 0) {  // ✅ Ensure collections is not empty
            const { sender, reciever } = collections[0];
    
            if (sender.id && reciever.id) {
                if (sender.id !== UserData.id) {
                    getUserCollections(sender.id);
                    getAuthUserCollections(reciever.id);
                    setUserName(sender.name);
                } else {
                    getUserCollections(reciever.id);
                    getAuthUserCollections(sender.id);
                    setUserName(reciever.name);
                }
            }
        }
    }, [collections]);  // ✅ Add `collections` as a dependency
    
    const handleAuthCheckboxChange = (item, isChecked) => {
      setAuthCheckedItems((prevChecked) => {
        const updatedChecked = new Set(prevChecked);
        if (isChecked) {
          updatedChecked.add(item.id); // Add item when checked
          toggleOfferedItem(item);
          setAuthTotalPrice(authTotalPrice + item.price);
        } else {
          updatedChecked.delete(item.id); // Remove item when unchecked
          toggleOfferedItem(item);
          setAuthTotalPrice(authTotalPrice - item.price);
        }
        return updatedChecked;
      });
    }

    const handleNext = ()=> {
      setActiveTab((prev)=>{
        return prev + 1
      })
    }

    const handleGoBack = () => {

      setActiveTab((prev) => {
          return prev - 1;
      })
    }

    const sendCounterRequest = async () => {
      const checkedArray = [...checkedItems];
      const authCheckedArray = [...authCheckedItems];
      const data = {
        id: id,
        status: 'counter_offer',
        reciever_item: checkedArray,
        sender_item: authCheckedArray
      }

      try {
        const response = await updateRequestApi.sendRequest(data);
        if (response?.data?.error === true) {
          toast.error(response?.data?.message)
          return
        }else{
          setIsAdSuccessfulModal(true);
        }
      } catch (error) {
        console.error(error);
        toast.error('something went wrong');
      }
     
    }

    const handleSubmission = () => {
      if(checkedItems.size < 1 && authCheckedItems.size < 1 ){
        toast.error('please select Items for swap')
        return
      }else{
        sendCounterRequest();
      }
    }


    return (
        <>
        <section className='adListingSect container'>
        {
          activeTab == 1 &&
          <SectionOne selectedCollection = {selectedCollection} handleNext = {handleNext} CurrencySymbol = {CurrencySymbol} userCollections={userCollections} setSelectedCollection= {setSelectedCollection} handleCheckboxChange={handleCheckboxChange} checkedItems={checkedItems} otherItems = {otherItems} />
        }
        {
          activeTab == 2 &&
          <SectionTwo handleGoBack={handleGoBack} handleNext={handleNext} handleAuthCheckboxChange={handleAuthCheckboxChange} authCheckedItems={authCheckedItems} CurrencySymbol={CurrencySymbol} authUserCollections={authUserCollections} authOtherItems= {authOtherItems} authSelectedCollection= {authSelectedCollection} setAuthSelectedCollection ={setAuthSelectedCollection} />
        }
        {
          activeTab == 3 &&
          <SectionThree offeredItems= {offeredItems} exchangeItems = {exchangeItems} CurrencySymbol = {CurrencySymbol} handleGoBack={handleGoBack} handleSubmission={handleSubmission} totalPrice= {totalPrice} authTotalPrice= {authTotalPrice}/>
        }
      </section>
      <CounterSuccessfulModal IsAdSuccessfulModal={IsAdSuccessfulModal} OnHide={() => setIsAdSuccessfulModal(false)} />
        </>
    )
}

export default CounterOffer;