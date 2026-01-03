import React,{useRef,useEffect} from "react";

////View model
export function View({formData, setAction, setFormData,action}){

    const viewRef = useRef(null)
    
        useEffect(() => {
            const viewHide = (e) => {
                if (action === "view" && viewRef.current && !viewRef.current.contains(e.target)) {
                    resetData()
                }
            };
    
            document.addEventListener('mousedown',viewHide)
    
            return () => {
                document.removeEventListener('mousedown',viewHide)
            }
    
        },[]);
    
        const resetData = () => {
            setFormData({
                image: null,
                title: "",
                description: "",
                priority: "",
                status: "",
                important: false,
            });
            setAction(null);
        };

    return (
        <div className="fixed w-full top-0 flex items-center justify-center min-h-screen backdrop-blur-md">
            <div ref={viewRef} className="relative flex flex-col gap-4 w-96 bg-gradient-to-r from-purple-500 to-pink-500 px-10 py-6 rounded-lg shadow-lg shadow-black text-white">
                <h1 className="text-2xl font-bold text-center">View Todo</h1>

                {/* Image */}
                {formData.image && (
                    <img
                        src={formData.image}
                        alt="Todo"
                        className="w-full h-40 object-cover rounded-md"
                    />
                )}

                {/* Title */}
                <div>
                    <p className="text-sm text-gray-200">Title</p>
                    <p className="font-semibold">{formData.title}</p>
                </div>

                {/* Description */}
                <div>
                    <p className="text-sm text-gray-200">Description</p>
                    <p className="font-semibold">{formData.description}</p>
                </div>

                {/* Priority */}
                <div>
                    <p className="text-sm text-gray-200">Priority</p>
                    <span className="inline-block bg-white text-black px-3 py-1 rounded-full text-sm font-semibold">
                        {formData.priority || "N/A"}
                    </span>
                </div>

                {/* Status */}
                <div>
                    <p className="text-sm text-gray-200">Status</p>
                    <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                            formData.status === "completed"
                                ? "bg-green-500"
                                : "bg-yellow-400 text-black"
                        }`}
                    >
                        {formData.status}
                    </span>
                </div>

                {/* Important */}
                <div>
                    <p className="text-sm text-gray-200">Important</p>
                    <p className="font-semibold">
                        {formData.important ? "Yes" : "No"}
                    </p>
                </div>

                {/* Close Button */}
                <button
                    onClick={resetData}
                    className="mt-4 bg-black py-2 rounded hover:bg-gray-800 transition"
                >
                    Close
                </button>
            </div>
        </div>
    );
}

export default View;