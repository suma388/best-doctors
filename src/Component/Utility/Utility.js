import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// const getDataFromLocalStoge = () => {
//   const book = localStorage.getItem("booking");
//   if (book) {
//     const bookings = JSON.parse(book);
//     return bookings;
//   } else {
//     return [];
//   }
// };
// const setToLocalStorge = (ids) => {
//   const booking = getDataFromLocalStoge();
//   if (booking.includes(ids)) {
//     alert("you already have a booking");
//   } else {
//     return booking.push(ids);
//   }
//   const newBooking = JSON.stringify(booking);
//   localStorage.setItem("booking", newBooking);
// };
// export { setToLocalStorge };

const getDataFormLocalStorge = () => {
  const localDta = localStorage.getItem("readBook");
  if (localDta) {
    const newData = JSON.parse(localDta);
    return newData;
  } else {
    return [];
  }
};

const removeFormStorage = (id) => {
  const savedData = getDataFormLocalStorge();
  const updated = savedData.filter((data) => data !== id);
  localStorage.setItem("readBook", JSON.stringify(updated));
};

const setDataTolocalStorge = (ids) => {
  const newData = getDataFormLocalStorge();
  if (newData.includes(ids)) {
    toast.error("Already have This Appointment !", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  } else {
    toast.success("Your Appointment is successfull", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
    newData.push(ids);
  }
  const data = JSON.stringify(newData);
  localStorage.setItem("readBook", data);
};
export { setDataTolocalStorge, getDataFormLocalStorge, removeFormStorage };
