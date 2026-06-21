import React, {useState} from 'react'
import {ClothDataDetails} from './Home'


export default function CartContext(){
   
        const [cartItem, setCartItem] = useState([]);

       

        const addToCart =(product)=>{
            setCartItem([...cartItem,product])
        }

        const removeFromCart =(product)=>{
            setCartItem(cartItem.filter((item)=> item.id !== product.id))
        }
        return(
            <>
            <div className='container'>
                <div className="card">
            This is Cart Content Page
                </div>
            </div>
            </>
            
        )
    }
