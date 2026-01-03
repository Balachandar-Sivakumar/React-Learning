import React from "react";

const base64Img = (file) => {
    return new Promise((resolve) => {
        let read = new FileReader()
        read.onloadend = () => resolve(read.result)
        read.readAsDataURL(file)
    })
}

export default base64Img;
