import React from 'react'
import Container from '../Component/Container'
import ProductCard from '../Component/ProductCard'
import keybord from '../assets/Keyboard.png'
import Monitor from '../assets/Monitor.png'
import light from '../assets/light.png'

const ShopCategoryCard = () => {
  return (
    <>
      <Container>
        <div className='py-[150px] flex justify-between '>
          <div className='w-[184px] h-[389px]'>
            <h5 className='text-[20px] font-bold py-4'>Shop by Category</h5>
            <ul className='text-[16px] font-medium  space-y-4'>
              <li><a href="">Woman’s Fashion</a></li>
              <li><a href="">Men’s Fashion</a></li>
              <li><a href="">Electronics</a></li>
              <li><a href="">Home & Lifestyle</a></li>
              <li><a href="">Medicine</a></li>
              <li><a href="">Sports & Outdoor</a></li>
              <li><a href="">Baby’s & Toys</a></li>
              <li><a href="">Groceries & Pets</a></li>
              <li><a href="">Health & Beauty</a></li>
            </ul>
            <div className='mt-10 '>
              <h5 className='text-[20px] font-bold'>Shop by Color</h5>
              <div className='flex items-center gap-[10px] mt-[15px]'>
                <div className='w-[11px] h-[11px] bg-black rounded-full '></div>
                <p className='text-[#767676] '>Color 1</p>
              </div>
              <div className='flex items-center gap-[10px] mt-[15px]'>
                <div className='w-[11px] h-[11px] bg-[#FF0000] rounded-full '></div>
                <p className='text-[#767676] '>Color 2</p>
              </div>
              <div className='flex items-center gap-[10px] mt-[15px]'>
                <div className='w-[11px] h-[11px] bg-[#00FF38] rounded-full '></div>
                <p className='text-[#767676] '>Color 3</p>
              </div>
            </div>
          </div>
          <div className='w-[854px] h-[1256px] '>
            <div className='flex justify-end items-center gap-2'>
              <p>Show : </p>
              <div className='py-1 px-10 border-2 border-[#d9d9d9] rounded-[5px] inline-block'>6</div>
            </div>
            <div className='grid grid-cols-3 justify-between space-y-10 space-x-[30px]'>
              <ProductCard img={keybord} discounttext='-35%' productName='AK-900 Wired Keyboard' price='$960' oldprice='$1160' reviwretting='(75)' />
              <ProductCard img={Monitor} discounttext='-30%' productName='IPS LCD Gaming Monitor' price='$370' oldprice='$400' reviwretting='(99)' />
              <ProductCard img={light} discounttext='-35%' productName='RGB liquid CPU Cooler' price='$160' oldprice='$170' reviwretting='(65)' />
              <ProductCard img={keybord} discounttext='-35%' productName='AK-900 Wired Keyboard' price='$960' oldprice='$1160' reviwretting='(75)' />
              <ProductCard img={Monitor} discounttext='-30%' productName='IPS LCD Gaming Monitor' price='$370' oldprice='$400' reviwretting='(99)' />
              <ProductCard img={light} discounttext='-35%' productName='RGB liquid CPU Cooler' price='$160' oldprice='$170' reviwretting='(65)' />
              <ProductCard img={keybord} discounttext='-35%' productName='AK-900 Wired Keyboard' price='$960' oldprice='$1160' reviwretting='(75)' />
              <ProductCard img={Monitor} discounttext='-30%' productName='IPS LCD Gaming Monitor' price='$370' oldprice='$400' reviwretting='(99)' />
              <ProductCard img={light} discounttext='-35%' productName='RGB liquid CPU Cooler' price='$160' oldprice='$170' reviwretting='(65)' />
            </div>
            <div className='flex gap-2'>
              <div className=' px-[25px] bg-black inline-block text-white
                  '>1</div>
              <div className=' px-[25px] bg-black inline-block text-white
                  '>1</div>
              <div className=' px-[25px] bg-black inline-block text-white
                  '>1</div>
              <div className=' px-[25px] bg-black inline-block text-white
                  '>1</div>
            </div>
          </div>
        </div>
      </Container>
    </>
  )
}

export default ShopCategoryCard
