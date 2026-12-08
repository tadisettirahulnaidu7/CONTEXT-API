import UserContext from "./UserContext";
import { useContext } from "react";

export default function Profile()
{
    const user=useContext(UserContext);

    return(
        <>
        <h1>Hello,{user}</h1>
        </>
    );
}