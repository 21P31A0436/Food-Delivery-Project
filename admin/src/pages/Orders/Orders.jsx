import React, { useEffect, useState } from 'react';
import './Orders.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { assets } from '../../assets/assets';
const Orders = () => {

  const  url = "http://localhost:5000";
  const token = localStorage.getItem("token");

  const [orders, setOrders] = useState([]);
  const fetchallorders = async()=>{
    try {
      const response = await axios.get(url+"/api/order/list", {headers:{token}});
      if(response.data.success){
        setOrders(response.data.data);

        console.log(response.data.data);
      }
      else{
        toast.error("Error")
      }
    } catch (error) {
      console.error(error);
      toast.error("Error fetching orders");
    }
    

  }

  useEffect(()=>{
    fetchallorders();
  },[]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const response = await axios.put(`${url}/api/order/update/${orderId}`, { status: newStatus }, {
        headers: { token },
      });

      if(response.data.success){
        toast.success("Order status updated Sucessfully");
        fetchallorders(); // refresh orders after update
      }else{
        toast.error("Failed to update status");
      }
      
    } catch (error) {
      console.log(error)
      toast.error("Failed to update status");
    }
  };

  return (
    <div className='order-add'>
      <h3>Order Page </h3>
      <div className='order-list'>
        {orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          orders.map((order, index) => (
            <div key={index} className='order-item'>
              <img src={assets.parcel_icon} alt="" />
              <div className='order-item-details'>
                <p className='order-item-food'>
                  {order.items.map((item, idx) => 
                    idx === order.items.length - 1
                      ? `${item.name} X ${item.quantity}`
                      : `${item.name} X ${item.quantity}, `
                  )}
                </p>

                <p className='order-item-name'>
                  {order.address.firstName} {order.address.lastName}
                </p>

                <div className="order-item-address">
                  <p>{order.address.street},</p>
                  <p>
                    {order.address.city}, {order.address.state}, {order.address.country}, {order.address.zipcode}
                  </p>
                </div>

                {order.address.phone && (
                  <p className='order-item-phone'>{order.address.phone}</p>
                )}
              </div>

              <p>Items: {order.items.length}</p>
              <p>₹{order.amount.toLocaleString('en-IN')}</p>

              {order.status === "delivered" ? (
                <p className="delivered-label">Delivered</p>
                ) : (
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                >
                  <option value="placed">Placed</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="preparing">Preparing</option>
                  <option value="food processing">Food Processing</option>
                  <option value="out for delivery">Out for Delivery</option>
                  <option value="delivered">Delivered</option>
                </select>
              )}
            </div>
          ))
        )}
      </div>
    </div>

    
     

    
  );
}

export default Orders;
