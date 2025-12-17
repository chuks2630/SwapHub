'use client'
import { placeholderImage, t, isLogin } from "@/utils"
import { useEffect, useState } from "react"
import {createChestApi, getMyItemsApi} from '@/utils/api';
import { Select } from 'antd';
import Link from 'next/link';
import { FaArrowRight } from "react-icons/fa";
import toast from 'react-hot-toast'

const AddCollection = () => {

 const [chestDetails, setChestDetails] = useState({
            name: "",
            description: "",
            chest_type: "",
          });
const [errors, setErrors] = useState({});
const [slug, setSlug] = useState(null);
const validateForm = () => {
        let newErrors = {};
        if (!chestDetails.name.trim()) newErrors.name = "Name is required";
        if (!chestDetails.description.trim()) newErrors.description = "Description is required";
        if (!chestDetails.chest_type) newErrors.chest_type = "Please select a visibility";
    
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0; // Returns true if no errors
    };
    
      const handleChestSubmit = async () => {
        if (!validateForm()) {
          console.log("Validation failed!", errors);
          return;
       }

       if(isLogin()){
        const res = await createChestApi.addChest(chestDetails);
        console.log(res);
        if(res?.data?.error == false){
            const data = res?.data?.data.slug;
            setSlug(data);
            toast.success('Collection has been created successfully')
        }
       }

      }
      
    const handleChange = (e) => {
        const { name, value } = e.target;
        setChestDetails((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle select change
    const handleSelectChange = (e) => {
        setChestDetails((prev) => ({
            ...prev,
            chest_type: e.target.value,
        }));
    };

    return(
           <>
                <section className='adListingSect container'>
                    <div className="row formWrapper">
                    <label htmlFor="chest">Create Collection</label>
                            <div className="col-12">
                                <label htmlFor="title" className='auth_label' >{t('title')}</label>
                                <input placeholder={t('enterTitle')} className='bg'  type='text' name='name' value={chestDetails.name} onChange={handleChange}  required />
                            </div>
                            
                            <div className="col-12">
                                <label className='auth_label' htmlFor="description">{t('description')}</label>
                                <textarea placeholder={t('enterDescription')} name='description' className= 'bg' value={chestDetails.description} onChange={handleChange} required />
                            </div>
        
                            <div className="col-12">
                                <label htmlFor="visibility" className='auth_label'>Visibilty</label>
                                <select name="chest_type" className='location_select' value={chestDetails.chest_type} onChange={handleSelectChange}>
                                    <option value="">Select</option>
                                    <option value="public">Public</option>
                                    <option value="private">Private</option>
                                </select>
                            </div>

                            <div className="col-12">
                            <div className="upFormBtn">
                                    <button  className='nextBtn' onClick={handleChestSubmit}>Create</button>
                                </div>
                            </div>
                            { slug && 
                            <Link href= {`/my-chest/${slug}`} className="text-center">
                            
                            <span style={{color: 'blue', textDecoration: 'underline'}}><FaArrowRight /> Proceed to Add Item(s) to collection</span></Link>
                            }
                            </div>
                </section>
             </>
    )
    

}

export default AddCollection