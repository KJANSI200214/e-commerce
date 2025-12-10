import { useState } from "react"

const Counter = () => {

    let Value = 10
    let [Val, setVal] = useState(10)
    return (
        <>

            <div className="flex flex-row items-center justify-center bg-black h-screen ">
                <div className="border border-black p-20 space-y-3 bg-slate-600 rounded-lg shadow-inner shadow-slate-400 ">
                    <p className="font-bold  text-4xl px-5">Counter</p>
                    <p className="font-medium text-3xl text-center">{Val}</p>
                    <div className="space-x-8">
                        <button className="text-3xl bg-green-600 py-1 px-6 rounded-lg "
                            onClick={() => {
                                setVal(Val + 1)
                                console.log(Val);
                            }}>
                            +</button>
                        <button className="text-3xl bg-red-600 py-1 px-6 rounded-lg"
                            onClick={() => {
                                setVal(Val - 1)
                                console.log(Val);

                            }}>-</button>
                    </div>
                </div>
            </div>

        </>
    )
}
export default Counter