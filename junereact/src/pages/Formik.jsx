import React from 'react'
import { useFormik } from 'formik'


const Formik = () => {

    const formik = useFormik({

        initialValues: {
            firstname: '',
            lastname: '',
            email: '',
            password: ''

        },

        onSubmit:(values)=>{
            console.log(values)
        }
    })

    // console.log(formik.values)





    return (
        <div>
            <form action="" onSubmit={formik.handleSubmit}>
                <input type="text" placeholder='first name' name='firstname' onChange={formik.handleChange} />
                <input type="text" placeholder='last name' name='lastname' onChange={formik.handleChange} />
                <input type="email" placeholder='email' name='email' onChange={formik.handleChange} />
                <input type="password" placeholder='password' name='password' onChange={formik.handleChange} />
                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default Formik