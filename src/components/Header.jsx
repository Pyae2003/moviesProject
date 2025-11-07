import React, { useRef } from 'react'
import { Button } from "flowbite-react";

import {
    Avatar,
    Dropdown,
    DropdownDivider,
    DropdownHeader,
    DropdownItem,
    Navbar,
    NavbarBrand,
    NavbarCollapse,
    NavbarLink,
    NavbarToggle,
    TextInput,
  } from "flowbite-react";
import { Link } from 'react-router';
import { api, api_key } from '../api';
import { useDispatch } from 'react-redux';
import { Fetch_All_Movies } from '../redux/actions/movie';
const Header = () => {

  const data = useRef(" ");
  const dispatch = useDispatch();
  // console.log(api_key)
  const search = async() => {
     console.log(data.current.value);
    if(data.current.value !== ''){
      const res =await api.get(`/3/search/movie?query=${data.current.value}&api_key=${api_key}`);
      // console.log(res.data.results);
      dispatch(Fetch_All_Movies(res.data.results));

    }
  
  }
  return (
    <div>
        <Navbar fluid rounded>
      <NavbarBrand href="https://flowbite-react.com">
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Flowbite React</span>
      </NavbarBrand>
      <div className="flex md:order-2 ">
        <div className='flex'>
          <TextInput placeholder='search...' ref={data} className='inline'/>
          <Button  color="dark" type='button' className='inline ms-2' onClick={()=>{search()}}>Dark</Button>
        </div>
        <Dropdown
          arrowIcon={false}
          inline
        >
    
        </Dropdown>
        <NavbarToggle />
      </div>
      
      <NavbarCollapse>
        <Link to="/" active>
          Home
        </Link>
        <NavbarLink href="#">About</NavbarLink>
        <NavbarLink href="#">Services</NavbarLink>
        <NavbarLink href="#">Pricing</NavbarLink>
        <NavbarLink href="#">Contact</NavbarLink>
      </NavbarCollapse>
    </Navbar>
    </div>
  )
}

export default Header