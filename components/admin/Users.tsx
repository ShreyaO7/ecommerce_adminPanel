'use client'
import Image from 'next/image'
import React from 'react'
import {Card, Skeleton} from 'antd'

const Users = () => {
  return (
  <div className='grid grid-cols-4 gap-8'>
    {/* <Skeleton active className='col-span-4' /> */}
{
    Array(16).fill(0).map((item,index)=>(
        <Card key={index} hoverable >
            <div className=' flex flex-col items-center'>
                <Image
                src="/images/logo/avt.avif"
                width={150}
                height={80}
                alt='avt-${index}'
                className='rounded-full'
                objectFit='cover'
                />
                <Card.Meta 
                title='Shreya'
                description='email@gmail.com'>
                 </Card.Meta>
                 <label className='text-gray-500 font-medium'>Jan 1,2026</label>
            </div>
        </Card>
    ))
               
    

}

  </div>
  )
}

export default Users
