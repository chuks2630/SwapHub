'use client'
import React from 'react';
import { Modal, Button } from 'antd';
import {  t } from "@/utils";

const EditChestModal = ({chestDetails, setChestDetails, visible, onClose, handleChestEditSubmit}) => {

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

    return (
        <>
        <Modal title="Edit Collection" open={visible} onCancel={onClose} footer={null}>
            
                <div className='row formWrapper'>
                    <div className="col-12 mb-3">
                         <label htmlFor="title" className='form-check auth_label' >{t('title')}</label>
                         <input placeholder={t('enterTitle')} className='form-control'  type='text' name='name' value={chestDetails.name} onChange={handleChange}  required />
                    </div>
                                                
                    <div className="col-12 mb-3">
                        <label className='form-check auth_label' htmlFor="description">{t('description')}</label>
                        <textarea placeholder={t('enterDescription')} name='description' className= 'form-control' value={chestDetails.description} onChange={handleChange} required />
                    </div>
                            
                    <div className="col-12 mb-3">
                        <label htmlFor="visibility" className='form-check auth_label'>Visibilty</label>
                        <select name="chest_type" className='form-select' value={chestDetails.chest_type} onChange={handleSelectChange}>
                            <option value="public">Public</option>
                            <option value="private">Private</option>
                        </select>
                    </div>
    
                </div>
              <div style={{ textAlign: 'right', marginTop: 20 }}>
                <Button onClick={onClose} style={{ marginRight: 10 }}>Cancel</Button>
                <Button type="primary" onClick={handleChestEditSubmit}>Confirm</Button>
              </div>
            </Modal>
        </>
    )
}
export default EditChestModal;