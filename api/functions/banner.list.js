import axiosInstance from "../axios/axios"
import { endPoints } from "../endpoints/endpoints"

export const bannerListFn = async () => {
    const res = await axiosInstance.get(endPoints.cms.banner)
    console.log(res, "Banner")
    return res.data
}