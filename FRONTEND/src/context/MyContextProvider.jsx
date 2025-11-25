import React, { createContext, useEffect, useState } from 'react'
import { all_products } from '../assets/asset'
import { useNavigate } from 'react-router-dom'
import axios from "axios"

export const MyContext = createContext()

const MyContextProvider = ({children}) => {

  var url = "http://localhost:5000"

  const navigate = useNavigate()

  const [ input , setInput ] = useState("")

  const [ filteredData , setFilteredData ] = useState([])

  const SearchFun = () => {
    setFilteredData(all_products.filter(a => a.type.toLowerCase().includes(input.toLowerCase())))
  }

  const [ productData , setProductData ] = useState([])

  const FetchProductData = async () => {
    try{
      var product = await axios.get(`${url}/product/products`)
      setProductData(product.data)
    }
    catch(err){
      console.log(`Error Name : ${err.name} , Error Message : ${err.message}`)
    }
  }

  useEffect(() => {
    FetchProductData()
  } , [])

  var [ username , setUsername ] = useState("")
  var [ password , setPassword ] = useState("")
  var [ email , setEmail ] = useState("")
  var [ loginUsername , setLoginUsername ] = useState("")
  var [ loginPassword , setLoginPassword ] = useState("")

  const RegisterSubmitFun = async (e) => {
    try{
      e.preventDefault()
      var formData = {
        username , password , email
      }

      await axios.post(`${url}/user/add` , formData)
      alert("Registered Successfully!")
    }
    catch(err){
      console.log(`Error Name : ${err.name} , Error Message : ${err.message}`)
    }
  }

  const LoginSubmitFun = async (e) => {
    try{
      e.preventDefault()

      var loginData = {
        username : loginUsername , 
        password : loginPassword
      }

      localStorage.setItem("username" , loginUsername)

      await axios.post(`${url}/user/login` , loginData)
      alert("Login Successfull!")
      navigate("/home")
    }
    catch(err){
      console.log(`Error Name : ${err.name} , Error Message : ${err.message}`)
    }
  }

  const LogoutFun = () => {
    localStorage.removeItem("username")
    navigate("/")
    alert("Logout Successfully!")
  }


  const ContextValue = {
    navigate , 
    setInput , 
    SearchFun , 
    filteredData ,
    productData , 

    username , setUsername ,
    password , setPassword ,
    email , setEmail , 
    RegisterSubmitFun , 

    loginUsername , setLoginUsername , 
    loginPassword , setLoginPassword , 
    LoginSubmitFun , 

    LogoutFun
  }

  return (
    <MyContext.Provider value={ContextValue}>
        {children}
    </MyContext.Provider>
  )
}

export default MyContextProvider