import { Button } from '@/components/ui/button'
import { WEBSITE_LOGIN, WEBSITE_REGISTER } from '@/routes/WebsiteRoute'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <>
    <div>Home Page</div>
    <div className='flex mx-auto justify-center gap-4 ' >
      {/* <Button>Click me</Button> */}
      <Button><Link href={WEBSITE_REGISTER} >REGISTER</Link></Button>
      
      <Button><Link href={WEBSITE_LOGIN} >LOGIN</Link></Button>
    </div>
    
    </>
  )
}

export default page