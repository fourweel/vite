import MainLayout from "../layouts/MainLayout"
import PageTitle from '../components/PageTitle'

const FAQ = () => {
    return (
        <MainLayout>
            <PageTitle
                title="FAQ"
                description="Get to know our company."
            />
            <div className="grid grid-cols-1 gap-1 md:grid-cols-2">
                <section className="rounded-lg bg-white p-6 shadow-sm">
                    <h3 className="text-xl font-bold text-teal-700">
                        Question
                    </h3>
                    <p className="mt-3 text-gray-600">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Similique odit aliquam illum, nemo optio officia fugit at voluptatibus molestiae voluptates atque? Quo, porro? Aliquam magni odio, facilis sit quidem atque.
                    </p>
                </section>

                <section className="rounded-lg bg-white p-6 shadow-sm">
                    <h3 className="text-xl font-bold text-teal-700">
                        Our Mission
                    </h3>

                    <p className="mt-3 text-gray-600">
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Pariatur ex velit harum molestiae voluptatibus labore quisquam dolorem repudiandae, hic iusto placeat quo alias, natus nostrum ad architecto repellendus quidem quasi!
                    </p>
                </section>

                <section className="rounded-lg bg-white p-6 shadow-sm">
                    <h3 className="text-xl font-bold text-teal-700">
                        Our Company
                    </h3>

                    <p className="mt-3 text-gray-600">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste quam architecto nobis voluptatem facere numquam suscipit, itaque assumenda aspernatur eveniet sed deleniti temporibus adipisci ipsa?
                    </p>
                </section>
            </div>


        </MainLayout>
    )
}

export default FAQ