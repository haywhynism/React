import React from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup'


const Formik = () => {

    const formik = useFormik({

        initialValues: {
            firstname: '',
            lastname: '',
            email: '',
            password: '',

        },

        onSubmit: (values) => {
            console.log(values)
        },

        validationSchema: yup.object({
            firstname: yup.string().required('first name is required'),
            lastname: yup.string().required('last name is required'),
            email: yup.string().required('your email is required').email(),
            password: yup.string().required('password is required')
        })
    })

    // console.log(formik.values)
    // console.log(formik.errors)
    console.log(formik.touched)





    return (
        <div>
            <form action="" onSubmit={formik.handleSubmit}>
                <input type="text" placeholder='first name' name='firstname' onChange={formik.handleChange} onBlur={formik.handleBlur} />
                {formik.touched.firstname ? <p className="text-danger">{formik.errors.firstname}</p> : ''}

                <input type="text" placeholder='last name' name='lastname' onChange={formik.handleChange} onBlur={formik.handleBlur} />
                {formik.touched.lastname ? <p className="text-danger">{formik.errors.lastname}</p> : ''}

                <input type="email" placeholder='email' name='email' onChange={formik.handleChange} onBlur={formik.handleBlur} />
                {formik.touched.email ? <p className="text-danger">{formik.errors.email}</p> : ''}

                <input type="password" placeholder='password' name='password' onChange={formik.handleChange} onBlur={formik.handleBlur} />
                {formik.touched.password ? <p className="text-danger">{formik.errors.password}</p> : ''}

                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default Formik