import React, { useContext } from 'react'
import { MyContext } from '../context/MyContextProvider'

const Form = () => {

    const { username , setUsername , password , setPassword , email , setEmail , RegisterSubmitFun , loginUsername , setLoginUsername , loginPassword , setLoginPassword , LoginSubmitFun } = useContext(MyContext)

  return (
    <>
        <div className="container">
            <div className="row">
                <div className="col-lg-6 my-5">
                    <h4>Register</h4>
                    <form onSubmit={RegisterSubmitFun}>
                        <input type="text" placeholder='Enter username...' value={username} onChange={e => setUsername(e.target.value)} className='form-control my-3' />
                        <input type="text" placeholder='Enter password...' value={password} onChange={e => setPassword(e.target.value)} className='form-control my-3' />
                        <input type="text" placeholder='Enter email...' value={email} onChange={e => setEmail(e.target.value)} className='form-control my-3' />
                        <input type="submit" className='btn btn-success w-100' />
                    </form>
                </div>
                <div className="col-lg-6 my-5">
                    <h4>Login</h4>
                    <form onSubmit={LoginSubmitFun}>
                        <input type="text" placeholder='Enter username...' value={loginUsername} onChange={e => setLoginUsername(e.target.value)} className='form-control my-3' />
                        <input type="text" placeholder='Enter password...' value={loginPassword} onChange={e => setLoginPassword(e.target.value)} className='form-control my-3' />
                        <input type="submit" className='btn btn-primary w-100' />
                    </form>
                </div>
            </div>
        </div>
    </>
  )
}

export default Form