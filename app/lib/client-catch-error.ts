import { message } from "antd";
import {isAxiosError} from "axios"


const clientCatchError=(err: unknown)=>{
    if(isAxiosError(err)){
       return message.error(err.response?.data.message || err.message); // agar server error hogi toh yha aayegi
    }
    if (err instanceof Error) {
     return message.error(err.message); // agr system error hogi toh yha aayegi
    }
    message.error("An Unknown error occured");

}
export default clientCatchError