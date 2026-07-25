export const uploadToCloudinary = async (file: File): Promise<string> => {
    const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET;

    const form = new FormData();
    form.append("file", file);
    form.append("upload_preset", uploadPreset as string);

    const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
            method: "POST",
            body: form,
        }
    );

    if (!res.ok) {
        throw new Error("Image upload failed");
    }

    const data = await res.json();
    return data.secure_url as string;
};
