import React ,{useState} from 'react';
import { Modal, Checkbox, Button } from 'antd';

const ItemSelectionModal = ({ visible, onClose, userItems, addItem , chestData, handleLoadMore, currentPage, lastPage, selectedItems, setSelectedItems, IsLoadMore}) => {
  

  // Handle checkbox change
  const handleCheckboxChange = (itemId) => {
    setSelectedItems((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  // Handle confirm selection
  const handleConfirm = () => {
    addItem()
    onClose();
  };
  const filteredUserItems = userItems.filter(
    (item) => 
      Array.isArray(chestData.items) && 
      !chestData.items.some((chestItem) => chestItem.id === item.id) // Exclude matching items
  );
  

//   const filteredChests = chests.filter(
//     (chest) => Array.isArray(chestData.items) && chestData.items.some((chestItem) => chestItem.id === chest.id)
// );


  return (
    <Modal title="Select Items" open={visible} onCancel={onClose} footer={null}>
      <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {filteredUserItems.length > 0 ? filteredUserItems.map((item) => (
          <div key={item.id} style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
            <Checkbox
              checked={selectedItems.includes(item.id)}
              onChange={() => handleCheckboxChange(item.id)}
            />
            <img src={item.image} alt={item.name} style={{ width: 40, height: 40, marginLeft: 10 }} />
            <span style={{ marginLeft: 10 }}>{item.name}</span>
          </div>
        )) : 
           <div>
            <p>No data </p>
            <p>Sorry you have no ads yet</p>
            </div>
        }
      </div>
      {
            IsLoadMore ?
                <div className="loader"></div>
                    :
                        currentPage < lastPage && userItems && userItems.length > 0 && (
                        <div className="loadMore">
                            <button onClick={handleLoadMore}> {t('loadMore')} </button>
                        </div>
                                          )
        }
      <div style={{ textAlign: 'right', marginTop: 20 }}>
        <Button onClick={onClose} style={{ marginRight: 10 }}>Cancel</Button>
        <Button type="primary" onClick={handleConfirm}>Confirm</Button>
      </div>
    </Modal>
  );
};

export default ItemSelectionModal;
