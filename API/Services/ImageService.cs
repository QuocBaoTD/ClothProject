using API.RequestHelpers;
using CloudinaryDotNet;
using CloudinaryDotNet.Actions;
using Microsoft.Extensions.Options;

namespace API.Services
{
    public class ImageService
    {
        private readonly Cloudinary _cloudinary;
        public ImageService(IOptions<CloudinarySettings> config)
        {
            var account = new Account(config.Value.CloudName, config.Value.ApiKey, config.Value.ApiKey);

            _cloudinary = new Cloudinary(account);
        }

        public async Task<ImageUploadResult> AddImageAsync(IFormFile file)
        {
            var upLoadResult = new ImageUploadResult();

            if (file.Length > 0)
            {
                using var stream = file.OpenReadStream();

                var uploadParams = new ImageUploadParams()
                {
                    File = new FileDescription(file.FileName, stream),
                    Folder = "rs-source",
                };
                upLoadResult = await _cloudinary.UploadAsync(uploadParams);

            }
            return upLoadResult;
        }

        public async Task<DeletionResult> DeleteImageAsync(string publicId){
            var deleteParams = new DeletionParams(publicId);

            var  result = await _cloudinary.DestroyAsync(deleteParams);

            return result;
        }
    }
}