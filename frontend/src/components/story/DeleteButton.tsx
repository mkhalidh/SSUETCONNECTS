import { useEffect, useState } from "react";
import { ERR_MSG } from "../../constants/common";
import { toast } from "react-toastify";
import {
    BLOG_IMAGE_ENDPOINT,
    DELETE_POST_ENDPOINT,
    UPDATE_POST_ENDPOINT,
    UPLOAD_IMAGE_POST_ENDPOINT,
} from "../../constants/routes";
import { useAppDispatch, useAppSelector } from "../../redux/app/hooks";
// import { selectAuth } from "../../redux/features/login/loginSlice";
import {
    deleteAPost,
    // getUserAllPosts,
    selectUserPost,
    // updateUserPost,
} from "../../redux/features/user-post/userPostSlice";

import HorizontalLoader from "../loader/HorizontalLoader";
import ActionCard from "../profile/ActionCard";

// import { Post, StoryFormError } from "../../types/types";
import axios from "../../utils/axiosInstance";
import StoryEditor from "../editor/StoryEditor";
import Modal from "../global/Modal";
import Button from "../global/Button";

interface IProps {
    onDelete: () => void;
    isAdmin: boolean;
}

// DeleteButton.tsx
const DeleteButton = ({ onDelete, isAdmin }: IProps) => {
    const { content, error, isError, isLoading } =
        useAppSelector(selectUserPost);

    const dispatch = useAppDispatch();

    /* @DESC:: Modal  */
    const [deletePostData, setDeletePostData] = useState<any>(null);

    let showContent = null;
    if (isLoading) {
        showContent = <HorizontalLoader />;
    }
    if (!isLoading && !error && content.length > 0) {
        showContent = (
            <div>
                {content.map((item) => (
                    <ActionCard
                        onDelete={(id: number) => setDeletePostData(id)}
                        key={item.id}
                        data={item}
                    />
                ))}
            </div>
        );
    }
    /* @DESC::  Delate functionalities */
    const [deleteLoading, setDeleteLoading] = useState(false);

    const handleDeletePost = async () => {
        try {
            setDeleteLoading(true);
            let res = await (
                await axios.delete(`${DELETE_POST_ENDPOINT}/${deletePostData}`)
            ).data;
            if (res?.message) {
                toast.success(res.message);
            } else {
                toast.success("Post has been deleted");
            }
            dispatch(deleteAPost({ id: deletePostData }));

            setDeleteLoading(false);
            setDeletePostData(null);
        } catch (error: any) {
            setDeleteLoading(false);
            toast.error(
                typeof error === "string"
                    ? error
                    : error?.message
                    ? error?.message
                    : ERR_MSG
            );
            setDeletePostData(null);
        }
    };
    console.log("Received isAdmin prop:", isAdmin);  // Log to check if prop is received correctly

    if (!isAdmin) {
        console.log("Not Admin");
        return null; // Return null if the user is not an admin
    }

    return (
        <div className="py-10">
            <h1 className="text-2xl font-semibold text-gray-600">User's Post</h1>
            {showContent}

            {/* Delete post */}
            <Modal isOpen={deletePostData}>
                <div className="flex items-center justify-center h-full  ">
                    <div className=" bg-white p-4 md:w-2/5 rounded-lg">
                        <h1 className="text-xl font-semibold mb-6 text-center text-gray-600">
                            Are you sure?
                        </h1>

                        <div className="flex items-center justify-center gap-5">
                            <Button
                                title="No"
                                bg="bg-green-500 "
                                className="w-2/6"
                                onClick={() => setDeletePostData(false)}
                                disabled={deleteLoading}
                            />
                            <Button
                                title="Yes"
                                bg="bg-rose-500 "
                                className="w-2/6"
                                onClick={handleDeletePost}
                                disabled={deleteLoading}
                                loading={deleteLoading}
                            />
                        </div>
                    </div>
                </div>
            </Modal>

            
        </div>
    );
};

export default DeleteButton;
