import React, { useContext, useEffect, useState } from 'react';
import './MyOrders.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { assets } from '../../assets/assets';
import { useNavigate } from 'react-router-dom';

const MyOrders = () => {
    const {url, token} = useContext(StoreContext);

    const [data, setData] = useState([]);
    const navigate = useNavigate();
    const fetchorders = async()=>{
        try {
            const response = await axios.post(url+"/api/order/userorders",{},{headers:{token}});
            setData(response.data.data)
            console.log(response.data.data);
        } catch (error) {
            console.error(error);
        }
        
    }

    useEffect(()=>{

        if(token){
            fetchorders();
        }
    },[token]);

  return (
    // <div>
      <div className='my-orders'>
        <h2>My Orders</h2>
        <div className='container'>
            {data.length === 0 ? (
                    <p>No orders yet!</p>
                ) : (
                    data.map((order, index) => (
                        <div key={index} className='my-orders-order'>
                            <img src={assets.parcel_icon} alt="" />
                            <p>{order.items.map(item => `${item.name} X ${item.quantity}`).join(', ')}</p>
                            <p>₹{order.amount.toLocaleString('en-IN')}</p>
                            <p>Items: {order.items.length}</p>
                            <p><span>&#x25cf;</span><b>{order.status}</b></p>
                            <button onClick={() => navigate(`/track/${order._id}`)}>Track order</button>
                        </div>
                    ))
                )}
        </div>
      </div>
    // </div>
  );
}

export default MyOrders;
