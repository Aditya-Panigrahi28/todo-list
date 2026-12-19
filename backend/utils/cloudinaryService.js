const cloudinary = require('../config/cloudinary');
const { AppError } = require('./errorClasses');

exports.uploadImage = async (fileBuffer, folder = 'todo-app/profiles') => {
  try {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
          transformation: [
            { width: 400, height: 400, crop: 'fill', gravity: 'face' },
            { quality: 'auto', fetch_format: 'auto' }
          ]
        },
        (error, result) => {
          if (error) {
            reject(new AppError('Image upload failed', 500));
          } else {
            resolve(result.secure_url);
          }
        }
      );
      uploadStream.end(fileBuffer);
    });
  } catch (error) {
    throw new AppError('Image upload failed', 500);
  }
};

exports.deleteImage = async (imageUrl) => {
  try {
    if (!imageUrl) return;
    const parts = imageUrl.split('/');
    const filename = parts[parts.length - 1];
    const publicId = `todo-app/profiles/${filename.split('.')[0]}`;
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error('Image deletion error:', error);
  }
};
