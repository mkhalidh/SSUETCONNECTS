import React from "react";
import axios from "../../utils/axiosInstance";
import { toast } from "react-toastify";
import { AxiosError } from "axios"; // Ensure this import is present

// Define the Category type if not already defined
interface Category {
    categoryId: string;
    categoryTitle: string;
}

interface ErrorResponse {
    message: string; // Define the expected structure of the error response
}

interface CategoryManagementProps {
    categories: Category[];
    setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
}

const CategoryManagement: React.FC<CategoryManagementProps> = ({ categories, setCategories }) => {
    const handleDeleteCategory = async (categoryId: string) => {
        try {
            await axios.delete(`/api/categories/${categoryId}`);
            setCategories((prevCategories) => 
                prevCategories.filter((cat) => cat.categoryId !== categoryId)
            );
            toast.success("Category deleted successfully!");
        } catch (error: unknown) { // Use 'unknown' for better type safety
            const axiosError = error as AxiosError<ErrorResponse>; // Cast to AxiosError with the defined type
            const errorMsg = axiosError.response?.data?.message || "Failed to delete category.";
            toast.error(errorMsg);
        }
    };

    return (
        <div>
            <h2>Manage Categories</h2>
            <ul>
                {categories.map((category) => (
                    <li key={category.categoryId}>
                        {category.categoryTitle}
                        <button onClick={() => handleDeleteCategory(category.categoryId)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CategoryManagement;