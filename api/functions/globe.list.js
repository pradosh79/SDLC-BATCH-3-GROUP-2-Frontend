import axiosInstance from "../axios/axios"
import { endPoints } from "../endpoints/endpoints"

export const globeListFn = async () => {
    const res = await axiosInstance.get(endPoints.cms.globe)
    console.log(res, "globe")
    return res.data
}