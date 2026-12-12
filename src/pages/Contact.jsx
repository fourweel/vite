import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

const Contact = () => {
    return (
        <MainLayout>
            <PageTitle
                title="Contact"
                description="Explore our activities and working environment." />

            <h1 className="text-3xl font-bold text-teal-800">Contact Information</h1>
            <h1 className="text-xl font-bold text-teal-800" >♥ Address</h1>
            <p className="">Thailand</p>
            <h1 className="text-xl font-bold text-teal-800" >♦ Telephone</h1>
            <p className="">000-000-0000</p>
            <h1 className="text-xl font-bold text-teal-800" >♣ Email</h1>
            <p className="">Nathapol@gmail.com</p>

            <div>
                <label
                    htmlFor="fullName"
                    className="mb-1 block font-medium text-gray-700"
                >
                    Full Name
                </label>
                <input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-md border border-gray-300
             px-3 py-2 focus:border-teal-600
             focus:outline-none"
                />
                <textarea
                    id="message"
                    rows={4}
                    placeholder="Your message"
                    className="w-full rounded-md border border-gray-300
             px-3 py-2 focus:border-teal-600
             focus:outline-none"
                />
                <button className="mt-6 rounded-lg bg-teal-700
                           px-6 py-3 text-white
                           hover:bg-teal-800">
                    Send Message
                </button>
            </div>
        </MainLayout>
    )
}

export default Contact