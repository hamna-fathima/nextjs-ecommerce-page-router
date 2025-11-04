import React from 'react'
import Image from 'next/image'

export default function Contactus() {
  return (
    <div>
       <Image
        src="/images/contactus.jpg"       
        width={600}                     
        height={400}                     
        alt="About us"
        style={{ maxWidth: "100%", height: "auto" }}
      />
       <p>Email: support@mystore.com</p>
    </div>
  )
}
