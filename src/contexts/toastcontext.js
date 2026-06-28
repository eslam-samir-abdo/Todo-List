import { createContext, useState } from "react";
import MySnackBar from "../components/MySnackBar";

export const ToastContext = createContext({})


export const ToastProvider = ({children}) => {
    const [open,setOpen] = useState(false)
    const [message,setMessage] = useState();


    function ShowHideToast(	message){
            setMessage(message)
            setOpen(true)
            setTimeout(() => {
                setOpen(false)
            }, 2000)
    }
    return(
        <ToastContext.Provider value={{ ShowHideToast }}>
            <MySnackBar open={open} message={message} />
            {children}
        </ToastContext.Provider>
    )
}
