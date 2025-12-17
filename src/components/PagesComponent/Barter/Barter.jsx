"use client";
import { useEffect, useState } from "react";
import {useSelector } from 'react-redux';
import Image from "next/image";
import toast from 'react-hot-toast';
import { placeholderImage, t } from "@/utils"
import NoData from "@/components/NoDataFound/NoDataFound";
import { Table, Button, Modal } from "antd";
import ProfileSidebar from "@/components/Profile/ProfileSidebar";
import BreadcrumbComponent from "@/components/Breadcrumb/BreadcrumbComponent";
import { otherRequestApi, pendingRequestApi,updateRequestApi } from "@/utils/api";
import { userSignUpData } from '../../../redux/reuducer/authSlice';
import { useRouter } from "next/navigation"

const Barter = () => {
     const router = useRouter();
    const [pendingRequests, setPendingRequests] = useState([]);
    const [completedRequests, setCompletedRequests] = useState([]);
    const [rejectedRequests, setRejectedRequests] = useState([]);
    const [count, setCount] = useState('');
    const [loading, setLoading] = useState(true);
    const [compLoading, setCompLoading] = useState(true);
    const [rejLoading, setRejLoading] = useState(true);
    const [selectedRequest, setSelectedRequest] = useState(null); // Store selected request for modal
    const [modalVisible, setModalVisible] = useState(false);
    const UserData = useSelector(userSignUpData)

    const getRequestsData = async () => {
        try {
            const res = await pendingRequestApi.getRequest();
            if(res?.data?.error == false){
                const tradeCount = res?.data?.data?.count;
                const trades = res?.data?.data?.trades;
                setCount(tradeCount);
                setPendingRequests(trades);
                setLoading(false);
            }
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
        
    }

    const getAcceptRequest = async ()=> {
        try{
            const response = await otherRequestApi.getRequest({status: 'accepted'});
            if(response?.data?.error == false){
                const trades = response?.data?.data;
                console.log(trades);
                setCompletedRequests(trades);
                setCompLoading(false);
            }
        }catch(error){
            console.error(error);
        }
    }

    const getRejectedRequest = async ()=>{
        try{
            const status = {
                status: 'rejected'
            }
            const response = await otherRequestApi.getRequest(status);
            if(response?.data?.error == false){
                const trades = response?.data?.data;
                console.log(trades);
                setCompletedRequests(trades);
                setRejLoading(false);
            }
        }catch(error){
            console.error(error);
        }
        }
    

    useEffect(()=>{
        getRequestsData();
        getAcceptRequest();
        getRejectedRequest();

    },[]);

    const updateRequest = async (action) => {
        try {
            const Id = selectedRequest.id;
            const res = await updateRequestApi.sendRequest({status:action, id:Id});
            console.log(res);
            if (res?.data?.error === true) {
                toast.error(res?.data?.message)
                return
              }else{
                  toast.success(res?.data.message)
              }
        } catch (error) {
            console.error(error);
        }
    }

    const showModal = (request) => {
        setSelectedRequest(request);
        setModalVisible(true);
      };
    
      // Close Modal
      const handleCloseModal = () => {
        setModalVisible(false);
      };
    
      // Handle Button Actions (Accept, Decline, Counter)
      const handleAction = (actionType) => {
        console.log(`Request ID: ${selectedRequest.id}, Action: ${actionType}`);
        if(actionType == 'Accepted'){
            updateRequest('approved');
        }else if (actionType == 'Declined'){
            updateRequest('rejected');
        }else if (actionType == 'Countered'){
            router.push(`/counter-offer/${selectedRequest.id}`)
        }
        setModalVisible(false); // Close modal after action
      };
    
      const columns = [
        {
            title: "Sender",
            dataIndex: ["sender", "name"],
            key: "sender",
          },
          {
            title: "Reciever",
            dataIndex: ["reciever", "name"],
            key: "reciever",
          },
        {
          title: "Status",
          dataIndex: "status",
          key: "status",
          render: (status) => (status === "counter_offer" ? "Counter Offer" : status),
        },
        
        {
          title: "Action",
          key: "action",
          render: (_, record) => (
            <Button type="primary" onClick={() => showModal(record)}>
              View Details
            </Button>
          ),
        },
      ];

      const compColumns = [
        {
            title: "Sender",
            dataIndex: ["sender", "name"],
            key: "sender",
          },
          {
            title: "Reciever",
            dataIndex: ["reciever", "name"],
            key: "reciever",
          },
        {
          title: "Status",
          dataIndex: "status",
          key: "status",
          render: (status) => (status === "counter_offer" ? "Counter Offer" : status),
        },
        
        {
          title: "Action",
          key: "action",
          render: (_, record) => (
            <Button type="primary" onClick={() => showModal(record)}>
              View Details
            </Button>
          ),
        },
      ];

      const rejColumns = [
        {
            title: "Sender",
            dataIndex: ["sender", "name"],
            key: "sender",
          },
          {
            title: "Reciever",
            dataIndex: ["reciever", "name"],
            key: "reciever",
          },
        {
          title: "Status",
          dataIndex: "status",
          key: "status",
          render: (status) => (status === "counter_offer" ? "Counter Offer" : status),
        },
        
        {
          title: "Action",
          key: "action",
          render: (_, record) => (
            <Button type="primary" onClick={() => showModal(record)}>
              View Details
            </Button>
          ),
        },
      ];


      
      const isUserTurn = UserData.id !== pendingRequests.action_by_user_id;

    return (
        <>
             <BreadcrumbComponent title2='barter' />
                        <div className='container'>
                            <div className="row my_prop_title_spacing">
                                <div className="col-12">
                                    <h4 className="pop_cat_head">Barter History</h4>
                                </div>
                            </div>
                            <div className="row profile_sidebar">
                                <ProfileSidebar />
                                <div className="col-lg-9 p-0">
                                    <div className="container">
                                        <div className="row">
                                            <div className="col-12">
                                                <div className="drop_ad_count">
                                                <p className="ad_count">Pending Barter Requests</p>
                                                </div>
                                            </div>
                                        </div>
                                        {
                                        pendingRequests ? (
                                        <div className="row">
                                            <div className="col-12">
                                            <Table columns={columns} dataSource={pendingRequests} loading={loading} rowKey="id" />

                                                {/* Modal for Request Details */}
                                                <Modal
                                                title="Barter Request Details"
                                                open={modalVisible}
                                                onCancel={handleCloseModal}
                                                footer={[
                                                    <Button key="decline" danger disabled={isUserTurn} onClick={() => handleAction("Declined")}>
                                                      Decline
                                                    </Button>,
                                                    <Button key="counter" type="dashed" disabled={isUserTurn} onClick={() => handleAction("Countered")}>
                                                      Counter
                                                    </Button>,
                                                    <Button key="accept" type="primary" disabled={isUserTurn} onClick={() => handleAction("Accepted")}>
                                                      Accept
                                                    </Button>,
                                                  ]}
                                                >
                                                {selectedRequest ? (
                                                    <div>
                                                    <p>Initiator: <strong>{selectedRequest.sender.name}</strong></p>
                                                    <p>Recipient: <strong>{selectedRequest.reciever.name}</strong></p>
                                                    <p>Status: <strong>{selectedRequest.status === "counter_offer" ? "Counter Offer" : selectedRequest.status}</strong></p>
                                                    <div className="row p-2">
                                                        <h6 className="modal-head p-2">Listed Items</h6>
                                                    {
                                                    selectedRequest.trade_items
                                                        .filter((item) => item.owner_id === selectedRequest.reciever_id)
                                                        .map((item) => (
                                                        <div key={item.id} className="col-3 m-1">
                                                            <Image src={item.item.image} width={70}  onErrorCapture={placeholderImage} height={70} alt="Selected Item" className='' />
                                                            <p>{item.item.name}</p>
                                                            <p>&#8358; {item.item.price}</p>
                                                        </div>
                                                        ))}

                                                    </div>
                                                    
                                                    {/* buyer item details */}
                                                    <div className="row p-2">
                                                        <h6 className="modal-head p-2">Offered Items</h6>
                                                    {
                                                    selectedRequest.trade_items
                                                        .filter((item) => item.owner_id === selectedRequest.sender_id)
                                                        .map((item) => (
                                                        <div key={item.id} className="col-3 m-1">
                                                            <Image src={item.item.image} width={70}  onErrorCapture={placeholderImage} height={70} alt="Selected Item" className='' />
                                                            <p>{item.item.name}</p>
                                                            <p>&#8358; {item.item.price}</p>
                                                        </div>
                                                        ))}
                                                    </div>
                                                    
                                                        
                                                    </div>
                                                ) : (
                                                    <p>Loading details...</p>
                                                )}
                                                </Modal>
                                            </div>
                                        </div>
                                        ) : (
                                            <NoData/>
                                        )
                                        }


                                        <div className="row">
                                            <div className="col-12">
                                                <div className="drop_ad_count">
                                                <p className="ad_count">Completed Barter Requests</p>
                                                </div>
                                            </div>
                                        </div>

                                        {completedRequests ? (
                                            <div className="row">
                                                <div className="col-12">
                                                <Table columns={compColumns} dataSource={completedRequests} loading={compLoading} rowKey="id" />
                                                <Modal
                                                title="Barter Request Details"
                                                open={modalVisible}
                                                onCancel={handleCloseModal}
                                                >
                                                {selectedRequest ? (
                                                    <div>
                                                    <p>Initiator: <strong>{selectedRequest.sender.name}</strong></p>
                                                    <p>Recipient: <strong>{selectedRequest.reciever.name}</strong></p>
                                                    <p>Status: <strong>{selectedRequest.status === "counter_offer" ? "Counter Offer" : selectedRequest.status}</strong></p>
                                                    <div className="row p-2">
                                                        <h6 className="modal-head p-2">Listed Items</h6>
                                                    {
                                                    selectedRequest.trade_items
                                                        .filter((item) => item.owner_id === selectedRequest.reciever_id)
                                                        .map((item) => (
                                                        <div key={item.id} className="col-3 m-1">
                                                            <Image src={item.item.image} width={70}  onErrorCapture={placeholderImage} height={70} alt="Selected Item" className='' />
                                                            <p>{item.item.name}</p>
                                                            <p>&#8358; {item.item.price}</p>
                                                        </div>
                                                        ))}

                                                    </div>
                                                    
                                                    {/* buyer item details */}
                                                    <div className="row p-2">
                                                        <h6 className="modal-head p-2">Offered Items</h6>
                                                    {
                                                    selectedRequest.trade_items
                                                        .filter((item) => item.owner_id === selectedRequest.sender_id)
                                                        .map((item) => (
                                                        <div key={item.id} className="col-3 m-1">
                                                            <Image src={item.item.image} width={70}  onErrorCapture={placeholderImage} height={70} alt="Selected Item" className='' />
                                                            <p>{item.item.name}</p>
                                                            <p>&#8358; {item.item.price}</p>
                                                        </div>
                                                        ))}
                                                    </div>
                                                    
                                                        
                                                    </div>
                                                ) : (
                                                    <p>Loading details...</p>
                                                )}
                                                </Modal>
                                                </div>
                                            </div>
                                        ) : (
                                            <NoData/>
                                        )}
                                        
                                        <div className="row">
                                            <div className="col-12">
                                                <div className="drop_ad_count">
                                                <p className="ad_count">Rejected Barter Requests</p>
                                                </div>
                                            </div>
                                        </div>

                                        {rejectedRequests ? (
                                            <div className="row">
                                                <div className="col-12">
                                                <Table columns={rejColumns} dataSource={rejectedRequests} loading={rejLoading} rowKey="id" />
                                                <Modal
                                                title="Barter Request Details"
                                                open={modalVisible}
                                                onCancel={handleCloseModal}
                                                >
                                                {selectedRequest ? (
                                                    <div>
                                                    <p>Initiator: <strong>{selectedRequest.sender.name}</strong></p>
                                                    <p>Recipient: <strong>{selectedRequest.reciever.name}</strong></p>
                                                    <p>Status: <strong>{selectedRequest.status === "counter_offer" ? "Counter Offer" : selectedRequest.status}</strong></p>
                                                    <div className="row p-2">
                                                        <h6 className="modal-head p-2">Listed Items</h6>
                                                    {
                                                    selectedRequest.trade_items
                                                        .filter((item) => item.owner_id === selectedRequest.reciever_id)
                                                        .map((item) => (
                                                        <div key={item.id} className="col-3 m-1">
                                                            <Image src={item.item.image} width={70}  onErrorCapture={placeholderImage} height={70} alt="Selected Item" className='' />
                                                            <p>{item.item.name}</p>
                                                            <p>&#8358; {item.item.price}</p>
                                                        </div>
                                                        ))}

                                                    </div>
                                                    
                                                    {/* buyer item details */}
                                                    <div className="row p-2">
                                                        <h6 className="modal-head p-2">Offered Items</h6>
                                                    {
                                                    selectedRequest.trade_items
                                                        .filter((item) => item.owner_id === selectedRequest.sender_id)
                                                        .map((item) => (
                                                        <div key={item.id} className="col-3 m-1">
                                                            <Image src={item.item.image} width={70}  onErrorCapture={placeholderImage} height={70} alt="Selected Item" className='' />
                                                            <p>{item.item.name}</p>
                                                            <p>&#8358; {item.item.price}</p>
                                                        </div>
                                                        ))}
                                                    </div>
                                                    
                                                        
                                                    </div>
                                                ) : (
                                                    <p>Loading details...</p>
                                                )}
                                                </Modal>
                                                </div>
                                            </div>
                                        ):(
                                            <NoData/>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
        </>
    )
}
export default Barter;