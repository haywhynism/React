import React from 'react'


const FirstSection = () => {
    const shout = (name) => {
        alert(`i am shouting ${name}`)
    }
    return (
        <div className='container-xl'>
            <p style={{backgroundColor: "red"}} className='text-center mt-5'>Productivity</p>
            <h1 className='text-center'>Make every hour Count</h1>
            <p className='mx-auto' style={{width: "760px"}}>Keep your team productive without the micromanagement. Automated time tracking, smart check-ins, and flexible work arrangements that adapt to how your team actually works—remote, onsite, or hybrid.</p>
            <div className='d-flex justify-content-center mb-5'>
                <button className='p-2 border-0 rounded-2 me-3'>Book a demo</button>
                <button className='p-2 border-0 rounded-2'>Get started now</button>
            </div>
        </div>
    )
}

export default FirstSection

//using components designn this website