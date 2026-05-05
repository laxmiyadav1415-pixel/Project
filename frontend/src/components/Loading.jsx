import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Loading = () => {

    const navigate = useNavigate()

    useEffect(() => {
        const timeout = setTimeout(() => {
            navigate('/')
        }, 3000)

        return () => clearTimeout(timeout)
    }, [])

    return (
        <div className='bg-gradient-to-b from-[#531B81] to-[#291848] flex flex-col items-center justify-center h-screen w-screen text-white'>

            <h2 className='text-xl mb-4'>Loading...</h2>

            <div className='w-10 h-10 rounded-full border-4 border-white border-t-transparent animate-spin'></div>

        </div>
    )
}

export default Loading