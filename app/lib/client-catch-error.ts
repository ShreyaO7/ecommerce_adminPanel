import { message } from "antd";
import {isAxiosError} from "axios"


const clientCatchError=(err: unknown)=>{
    if(isAxiosError(err)){
        message.error(err.response?.data.message); // agar server error hogi toh yha aayegi
    }
    if (err instanceof Error) {
     message.error(err.message); // agr system error hogi toh yha aayegi
    }
}
export default clientCatchError