
import { createContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { jwtDecode } from "jwt-decode";

interface UserContextType {
    userToken: string | null,
    setUserToken: Dispatch<SetStateAction<string | null>>,
    MyID: string | null;
}

export const UserContext = createContext<UserContextType>(
    {
        userToken: null,
        setUserToken: () => { },
        MyID: null
    }
);

interface UserContextProviderProps {
    children: ReactNode;
}

export default function UserContextProvider({ children }: UserContextProviderProps) {
    const [userToken, setUserToken] = useState<string | null>(null);
    const [MyID, setMyID] = useState<string | null>(null)
    console.log("userToken", userToken);
    useEffect(() => {
        if (userToken) {
            const { user }: { user: string } = jwtDecode(userToken);
            //console.log(decode);
            if (user) {
                setMyID(user);
            }
        }
    }, [userToken])



    useEffect(() => {
        if (localStorage.getItem("userToken")) {
            setUserToken(localStorage.getItem("userToken"));
        }
    }, []);

    return <UserContext.Provider value={{ userToken, setUserToken,MyID }}>
        {children}
    </UserContext.Provider>

}