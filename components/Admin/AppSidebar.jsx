import React from 'react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"
import Image from 'next/image'
import logoBlack from "@/public/assets/images/logo-black.png"
import logoWhite from "@/public/assets/images/logo-white.png"
import { LuChevronRight } from "react-icons/lu";
import { IoMdClose } from "react-icons/io";
import { Button } from '../ui/button'

const AppSidebar = () => {
  return (
    <Sidebar>
      <SidebarHeader>
        <div>
          <Image src={logoBlack.src} height={50} width={50} alt='logo black' className='block dark:hidden' />
          <Image src={logoWhite.src} height={50} width={50} alt='logo white' className='hidden dark:block' />
          <Button type >
            <IoMdClose />
          </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup />
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}

export default AppSidebar