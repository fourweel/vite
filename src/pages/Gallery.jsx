import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'
const photos = [
    {
        id: 1,
        title: 'Team Meeting',
        image: '/images/gallery-01.jpg',
    },
    {
        id: 2,
        title: 'Training Workshop',
        image: '/images/gallery-02.jpg',
    },
]
const Gallery = () => {
    return (
        <MainLayout>
            <PageTitle
                title="Gallery"
                description="Explore our activities and working environment." />

            <section className="grid grid-cols-1 gap-6
                      sm:grid-cols-2 lg:grid-cols-3">

                {photos.map((photos) => (
                    <img
                        src={photos.image}
                        alt={photos.title}
                        className="h-48 w-full rounded-lg object-cover"
                    />
                ))}
            
            </section>
        </MainLayout>
    )
}
export default Gallery