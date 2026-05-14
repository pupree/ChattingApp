import { Bounce, toast } from 'react-toastify';

const SuccessToast = (message ="something is happening", position = "top-right", delay = 4000)=>{
    toast.success(message, {
        position: position,
        autoClose: delay,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
        });
}

const ErrorToast = (message ="something error", position = "top-left", delay = 4000)=>{
    toast.error(message, {
        position: position,
        autoClose: delay,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
        });
}

const InfoToast = (message ="something info", position = "top-center", delay = 4000)=>{
    toast.info(message, {
        position: position,
        autoClose: delay,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
        });
}

export {SuccessToast, ErrorToast, InfoToast}

