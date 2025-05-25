
import React from 'react';
import ImgCoffee from '../Images/image.png';
import { useFormik } from 'formik';
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';
import * as Yup from 'yup';

export default function LoginPage() {
  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      password: '',
      repeatPassword: '',
    },
    validationSchema: Yup.object({
      fullName: Yup.string().required('Full name is required'),
      email: Yup.string().email('Email is not valid').required('Email is required'),
      password: Yup.string()
        .min(6, 'Password must be at least 6 characters')
        .required('Password is required'),
      repeatPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords do not match')
        .required('Repeat your password'),
    }),
    onSubmit: (values) => {
      console.log('Form submitted with:', values);
      alert('Your successfully signed up');
    },
  });

  return (
    <div className="flex md:flex-row h-screen">
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-10 md:px-20 py-10">
        <form onSubmit={formik.handleSubmit} className="w-full max-w-md space-y-6">
          <h1 className="text-3xl font-semibold text-[#4b634e]">Hello there.</h1>
          <p className="text-gray-500">You need an account to continue.</p>

     
          <div className="relative">
            <FaUser className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[#4b634e]" />
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formik.values.fullName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="border-b border-gray-400 py-2 w-full focus:outline-none focus:border-[#4b634e] transition duration-300"
            />
            {formik.touched.fullName && formik.errors.fullName && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.fullName}</p>
            )}
          </div>


          <div className="relative">
            <FaEnvelope className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[#4b634e]" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="border-b border-gray-400 py-2 w-full focus:outline-none focus:border-[#4b634e] transition duration-300"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
            )}
          </div>


          <div className="relative">
            <FaLock className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[#4b634e]" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="border-b border-gray-400 py-2 w-full focus:outline-none focus:border-[#4b634e] transition duration-300"
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.password}</p>
            )}
          </div>

          <div className="relative">
            <FaLock className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[#4b634e]" />
            <input
              type="password"
              name="repeatPassword"
              placeholder="Repeat Password"
              value={formik.values.repeatPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="border-b border-gray-400 py-2 w-full focus:outline-none focus:border-[#4b634e] transition duration-300"
            />
            {formik.touched.repeatPassword && formik.errors.repeatPassword && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.repeatPassword}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full md:w-50 bg-[#4b634e] text-white font-semibold py-2 rounded-lg shadow-md hover:bg-[#3e5242] transition-all"
          >
            Sign up
          </button>
        </form>
      </div>

      <div className="hidden md:block w-1/2">
        <img
          src={ImgCoffee}
          alt="CoffeeCups"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
