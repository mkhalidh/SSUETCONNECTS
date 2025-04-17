import { Navigate, Outlet, useLocation } from "react-router-dom";
import { LOGIN, UNAUTHORIZED } from "../constants/routes";
import { useAppSelector } from "../redux/app/hooks";
import { selectAuth } from "../redux/features/login/loginSlice";
interface IProps {
    allowed: string[]; // Ensure allowed is an array of strings
}

const PrivateOutlet = ({ allowed }: IProps) => {
    const location = useLocation();
    const auth = useAppSelector(selectAuth);

    // Ensure userRoles is an array of strings
    const userRoles = auth?.user?.roles?.map((role) => role.name).filter((role): role is string => role !== undefined) || [];

    console.log("userRoles:", userRoles); // Debug
    console.log("allowed:", allowed);     // Debug

    const isAuthorized = userRoles.some((role) => allowed.includes(role));

    return auth?.user && isAuthorized ? (
        <Outlet />
    ) : auth?.user ? (
        <Navigate to={UNAUTHORIZED} state={{ from: location }} replace />
    ) : (
        <Navigate to={LOGIN} state={{ from: location }} replace />
    );
};

export default PrivateOutlet;
