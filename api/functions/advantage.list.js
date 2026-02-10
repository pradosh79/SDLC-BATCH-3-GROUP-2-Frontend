import axiosInstance from "../axios/axios"
import { endPoints } from "../endpoints/endpoints"

export const advantageListFn = async () => {
    const res = await axiosInstance.get(endPoints.cms.advantage)
    console.log(res, "advantage")
    return res.data
}