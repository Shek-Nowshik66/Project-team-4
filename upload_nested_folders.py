import os
import cloudinary
import cloudinary.uploader
import cloudinary.api
import re

# Initialize Cloudinary (Make sure your credentials are set)
cloudinary.config(
    cloud_name="your_cloud_name",
    api_key="your_api_key",
    api_secret="your_api_secret"
)

def sanitize_folder_name(folder_name):
    """Replace spaces and special characters with underscores"""
    return re.sub(r'[^a-zA-Z0-9_-]', '_', folder_name)  

def get_uploaded_files(folder):
    """Fetch already uploaded files in a folder"""
    try:
        response = cloudinary.api.resources(type="upload", prefix=folder, max_results=500)
        return {resource["public_id"] for resource in response["resources"]}
    except cloudinary.exceptions.Error as e:
        print(f"Error fetching uploaded files: {e}")
        return set()

def upload_images_from_folder(local_folder, cloudinary_folder):
    """Recursively upload images from a local folder, avoiding duplicates"""
    cloudinary_folder = sanitize_folder_name(cloudinary_folder)
    
    # Get already uploaded files
    uploaded_files = get_uploaded_files(cloudinary_folder)

    for item in os.listdir(local_folder):
        item_path = os.path.join(local_folder, item)

        if os.path.isdir(item_path):
            # Recursively process subfolders
            new_cloudinary_folder = f"{cloudinary_folder}/{sanitize_folder_name(item)}"
            upload_images_from_folder(item_path, new_cloudinary_folder)

        elif item.lower().endswith(('.png', '.jpg', '.jpeg', '.gif', '.webp')):
            # Generate public_id for comparison
            public_id = f"{cloudinary_folder}/{os.path.splitext(item)[0]}"

            if public_id in uploaded_files:
                print(f"Skipping already uploaded file: {public_id}")
                continue  # Skip already uploaded files

            # Upload new images
            try:
                response = cloudinary.uploader.upload(item_path, folder=cloudinary_folder)
                print(f"Uploaded: {response['secure_url']}")
            except cloudinary.exceptions.Error as e:
                print(f"Failed to upload {item_path}: {e}")

# Example Usage
root_folder = "/home/sai_balaji/Documents/Project-team-4/BACKEND/api/public"
cloudinary_folder = "my_images"

upload_images_from_folder(root_folder, cloudinary_folder)
