import { createContext, type ReactNode } from "react";
import axiosInstance from "../Axios/Axiosinstance";
import { useQuery } from "@tanstack/react-query";

interface UserImage {
    userImage: string | undefined;
}

interface UserContextProviderProps {
    children: ReactNode;
}

export const UserDataContext = createContext<UserImage>({
    userImage: undefined
});

const getProfile = () => {
    return axiosInstance.get(`/users/profile-data`);
};

export function UserDataProvider({ children }: UserContextProviderProps) {

    const { data } = useQuery({
        queryKey: ["profile"],
        queryFn: getProfile,
        select: (response) => response?.data?.data?.user
    });
    const userImage = data?.photo;

    return (
        <UserDataContext.Provider value={{ userImage }}>
            {children}
        </UserDataContext.Provider>
    );
}

