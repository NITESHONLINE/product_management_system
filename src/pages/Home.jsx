import React, { useState } from 'react'
import AddProduct from '../components/AddProduct'
import Product from './Product'

const Home = () => {

    const initialProduct = [
        {
            title: "Mouse",
            price: 2500,
            description: "Best gaming mouse",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHIbpjazHJT1E5-d_ntZAkSIxouDE296lgh3TSB9zvZQ&s=10"
        },
        {
            title: "Keyboard",
            price: 4500,
            description: "Best gaming keyboard",
            image: "https://www.gravastar.com/cdn/shop/files/MercuryK1GamingKeyboard-GradientBlack_75_MechanicalKeyboard.webp?v=1776237437&width=1200"
        },
        {
            title: "Monitor",
            price: 30000,
            description: "Best gaming monitor",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROuXyg_F1MUGby1NiDXWvrB56x3ZnSsoshFqfWNBGw5A&s=10"
        },


    ]


    const [product, setProduct] = useState(initialProduct);


    const dataFromLocalStorage = JSON.parse(localStorage.getItem("product"))

    const addProduct = (singleProduct) => {

        const updatedData = [singleProduct, ...product]
        setProduct(updatedData)
        console.log(updatedData)

        localStorage.setItem("product", JSON.stringify(updatedData))


    }

    return (
        <>

            <AddProduct addproduct={addProduct} />

            <section class="bg-white py-12 text-gray-700 sm:py-16 lg:py-20">
                <div class="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
                    <div class="mx-auto max-w-md text-center">
                        <h2 class="font-serif text-2xl font-bold sm:text-3xl">Fresh Fruits & Vegetables</h2>
                    </div>

                    <div class="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4 lg:mt-16">

                        {/* {product.map((data) => ( */}
                        {dataFromLocalStorage?.map((data) => (
                            <article class="relative flex flex-col overflow-hidden rounded-lg border">
                                <div class="aspect-square overflow-hidden">
                                    <img class="h-full w-full object-cover transition-all duration-300 group-hover:scale-125" src={data.image} alt="" />
                                </div>
                                <div class="absolute top-0 m-2 rounded-full bg-white">
                                    <p class="rounded-full bg-emerald-500 p-1 text-[8px] font-bold uppercase tracking-wide text-white sm:py-1 sm:px-3">Sale</p>
                                </div>
                                <div class="my-4 mx-auto flex w-10/12 flex-col items-start justify-between">
                                    <div class="mb-2 flex">
                                        <p class="mr-3 text-sm font-semibold">Rs.{data.price}</p>
                                        <span class="text-xs text-gray-400"> {data.description} </span>
                                    </div>
                                    <h3 class="mb-2 text-sm text-gray-400">{data.name}</h3>
                                </div>
                                <button class="group mx-auto mb-2 flex h-10 w-10/12 items-stretch overflow-hidden rounded-md text-gray-600">
                                    <div class="flex w-full items-center justify-center bg-gray-100 text-xs uppercase transition group-hover:bg-emerald-600 group-hover:text-white">Add</div>
                                    <div class="flex items-center justify-center bg-gray-200 px-5 transition group-hover:bg-emerald-500 group-hover:text-white">+</div>
                                </button>
                            </article>
                        ))}
                    </div>
                </div>
            </section>


        </>
    )
}

export default Home
