import { useEffect, useState } from 'react'
import { ethers } from 'ethers'

// Components
import Rating from './Rating'

import close from '../assets/close.svg'

const Product = ({ item, provider, account, ecommerce, togglePop }) => {
  const [order, setOrder] = useState(null)
  const [hasBought, setHasBought] = useState(false)

  const fetchDetails = async () => {
    if (!ecommerce || !account) return
    try {
      const filter = ecommerce.filters.BuyProduct()
      const events = await ecommerce.queryFilter(filter)
      const orders = events.filter(
        (event) => event.args.buyer === account && event.args.itemId.toString() === item.id.toString()
      )
      if (orders.length === 0) return

      const order = await ecommerce.orders(account, orders[0].args.orderId)
      setOrder(order)
    } catch (err) {
      console.error('Failed to fetch order details:', err)
    }
  }

  useEffect(() => {
    fetchDetails()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account, ecommerce])

  const buyHandler = async () => {
    if (!provider || !ecommerce) return
    try {
      const signer = await provider.getSigner()
      const value = ethers.toBigInt(item.price)
      const tx = await ecommerce.connect(signer).buyProduct(item.id, { value })
      await tx.wait()
      setHasBought(true)
    } catch (err) {
      console.error('Buy failed:', err)
      const reason = err?.reason || err?.shortMessage || err?.error?.message || err?.message
      alert(reason || 'Transaction failed')
    }
  }
  
  useEffect(() => {
    fetchDetails()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasBought])

  return (
    <div className="product">
      <div className="product__details">
        <div className="product__image">
          <img src={item.image} alt="Product" />
        </div>
        <div className="product__overview">
          <h1>{item.name}</h1>
          
          <Rating value={item.rating} />
          
          <hr />

          <p>{item.address}</p>

          <h2>{ethers.formatEther(item.price)} ETH</h2>

          <hr />

          <h2>Overview</h2>

          <p>
            {item.description}

            Lorem ipsum dolor sit amet consectetur adipisicing elit. Manim
            eius, voluptate.
          </p>
        </div>

        <div className="product__order">
          <h1>{ethers.formatEther(item.price)} ETH</h1>

          <p>
            Free Shipping <br />
            <strong>
              {new Date(Date.now() + 345600000).toLocaleDateString(undefined, {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </strong>
          </p>

          {item.stock > 0n ? (
            <p>In Stock.</p>
          ) : (
            <p>Out of Stock.</p>
          )}

          <button className='product__buy' onClick={buyHandler} disabled={item.stock <= 0n}>
            Buy Now
          </button>

          <p><small>Shipps From</small> Nass Commerce</p>
          <p><small>Sold By</small> Nass Commerce</p>

          {order && (
            <div className="product__bought">
              Item bought on <br />
              <strong>
                {new Date(Number(order.time) * 1000).toLocaleDateString(undefined, {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </strong>
            </div>
          )}

        </div>

        <button className='product__close' onClick={() => togglePop(item)}>
          <img src={close} alt="Close" />
        </button>

      </div>
    </div >
  );
}

export default Product;