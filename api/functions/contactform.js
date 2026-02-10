import axiosInstance from "../axios/axios"
import { endPoints } from "../endpoints/endpoints"

export const userContactFn = async (payload) => {
    const res = await axiosInstance.post(endPoints.cms.contact, payload)
    console.log(res, "userContact")
    return res.data
}