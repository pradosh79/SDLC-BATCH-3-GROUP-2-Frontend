import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { userContactFn } from "../../api/functions/contactform";

export const useCreateContactMutation = () => {
  return useMutation({
    mutationFn: userContactFn,
    onSuccess: (res) => {
      toast.success(res?.message || "Message sent successfully!");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || error?.message || "Something went wrong"
      );
    },
  });
};
