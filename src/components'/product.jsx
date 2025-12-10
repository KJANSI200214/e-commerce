import { useEffect, useState } from "react";
// import { ProductData } from "../api/dummyapi";
import ProductCard from "./productcard";
import { useParams } from "react-router-dom";
const Product = () => {

    const datas = useParams()
     console.log(datas);
     


    const[ProductData,setProductData] = useState([]);

    console.log("productdata",ProductData)
    useEffect(()=>{
        console.log("useeffect called");
        fetchData();
    },[]);
    const fetchData = async()=>{
        try {
        const res = await fetch("https://dummyjson.com/products")
        const data =await res.json()
        setProductData(data.products)
        }catch(err){
            console.log(err)
        }
    }

    return (
        <>
            <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
                <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                    {/* Heading & Filters */}

                    <div className="mb-4 grid gap-4 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">

                        {
                            ProductData.map((items,index) => {
                                console.log(items);
                                return (
                                    <>


                                        <ProductCard 
                                            id={items.id}
                                            key={index}
                                            title={items.title}
                                            price={items.price}
                                            offer={items.discountPercentage} 
                                            thumbnail={items.thumbnail}/>
                                    </>
                                )
                            })
                        }
                        {/* <ProductCard title={"nokia"} price={900000} offer={888888} /> */}

                    </div>
                    <div className="w-full text-center">
                       
                    </div>
                </div>


            </section>
        </>
    )
}
export default Product