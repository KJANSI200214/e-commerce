import { useState } from "react";

const Component = () => {
    let [name, setName] = useState();
    let [message, setMessage] = useState();
    const [comment, setComment] = useState({ name: "", message: "" });
    const [data, setData] = useState([]);
    return (
        <>
            <div className="bg-slate-400  grid-cols-1" >
                <div className="flex flex-col justify-center items-center h-screen gap-5">
                    <p className="text-2xl text-black-700 text-center ">comment component</p>
                    <input className="border border-black p-3" placeholder="Enter your name"
                        // onChange={(e)=>setName(e.target.value)
                        // }
                        onChange={(e) => setComment((prev) => {
                            return { ...prev, name: e.target.value }
                        })}
                    />
                    <textarea className="border-black p-4" placeholder="message"
                        // onChange={(e)=>setMessage(e.target.value)}
                        onChange={(e) => setComment((prev) => {
                            return { ...prev, message: e.target.value }
                        })}
                    ></textarea>
                    <button className="px-6 py-2 bg-black text-white rounded-lg"
                        onClick={() => setData((prev) => {
                            return [...prev, comment]
                        })}

                    >sumbit</button>
                    <p>name:{name}</p>
                    <p>Message:{message}</p>
                    <p>comment:{JSON.stringify(comment)}</p>
                    <p>data:{JSON.stringify(data)}</p>
                </div>
            </div>

        </>
    )
}
export default Component