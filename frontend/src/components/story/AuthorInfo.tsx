import { RiMailAddLine } from "react-icons/ri";
import { User } from "../../types/types";
import Avatar from "../global/Avatar";
import AdminSide from "./AdminSide";

interface IProps {
    data: User;
    isAdmin?: boolean; // Defaults to undefined if not provided
}

const AuthorInfo = ({ data, isAdmin = false }: IProps) => {
    console.log("Is Admin:", isAdmin); // Debug log to verify admin status

    return (
        <div className="mb-10">
            {/* Align Avatar and AdminSide */}
            <div className="flex items-center justify-start gap-20">
                {/* Avatar */}
                <Avatar
                    size="w-[100px] h-[100px] bg-rose-700"
                    name={data.name}
                    textSize="text-2xl lg:text-5xl"
                />
                {/* AdminSide */}
                {isAdmin && <AdminSide />}
            </div>
            {/* User Details */}
            <div>
                <h3 className="mb-3 text-black text-xl font-semibold">
                    {data.name}
                </h3>
                <p className="text-gray-600 sm:w-8/12">{data.about}</p>
            </div>
            {/* Email Button */}
            <div className="my-3">
                <button className="w-10 h-10 flex items-center justify-center bg-transparent hover:text-white hover:cursor-pointer border hover:bg-black border-black rounded-full text-2xl">
                    <RiMailAddLine />
                </button>
            </div>
        </div>
    );
};

export default AuthorInfo;
