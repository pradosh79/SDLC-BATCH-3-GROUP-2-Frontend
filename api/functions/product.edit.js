import axiosInstance from "../axios/axios"
import { endPoints } from "../endpoints/endpoints"

export const productEditFn = async (id) => {
    const res = await axiosInstance.get(`${endPoints.cms.productEdit}/${id}`)
    console.log(res.data, "productEdit")
        return res.data
    
}

