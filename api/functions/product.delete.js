import axiosInstance from "../axios/axios"
import { endPoints } from "../endpoints/endpoints"

export const productdeleteFn = async (id) => {
    const res = await axiosInstance.delete(`${endPoints.cms.productRemove}/${id}`)
    console.log(res, "productDelete")
    return res.data
}