import { useEffect } from "react";

const useHandleHide = (modelRef, action, setAction, setFormData) => {
    useEffect(() => {
        const hider = (e) => {
            if (
                (action === "add" ||
                    action === "update" ||
                    action === "delete" ||
                    action === "view") &&
                modelRef.current &&
                !modelRef.current.contains(e.target) 
            ) {
                setFormData({
                    image: null,
                    title: "",
                    description: "",
                    priority: "",
                    status: "",
                    important: false,
                });
                setAction(null);
            }
        };

        document.addEventListener("mousedown", hider);

        return () => {
            document.removeEventListener("mousedown", hider);
        };
    }, [action, modelRef, setAction, setFormData]);
};

export default useHandleHide;
