import axiosInstance from "../axios/axios"
import { endPoints } from "../endpoints/endpoints"

export const faqListFn = async () => {
    const res = await axiosInstance.get(endPoints.cms.faq)
    console.log(res, "faq")
    return res.data
}