import axiosInstance from "../axios/axios"
import { endPoints } from "../endpoints/endpoints"

export const categoryListFn = async () => {
    const res = await axiosInstance.get(endPoints.cms.categories)
    console.log(res, "categories")
    return res.data
}