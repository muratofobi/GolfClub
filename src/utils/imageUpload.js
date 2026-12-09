const MAX_FINAL_SIZE_BYTES = 5 * 1024 * 1024; // Fotoğraf: 5 MB
const MAX_VIDEO_SIZE_BYTES = 25 * 1024 * 1024; // Video: 25 MB
const MAX_DIMENSION = 1800;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

const ALLOWED_VIDEO_TYPES = [
  "video/mp4",
  "video/quicktime",
  "video/webm",
];

function canvasToBlob(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error("Görsel WebP formatına dönüştürülemedi."));
        else resolve(blob);
      },
      "image/webp",
      quality
    );
  });
}

export async function convertToWebP(file) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error(
      "Sadece JPG, PNG, WebP veya AVIF formatında görsel yükleyebilirsiniz."
    );
  }

  const imageUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Görsel okunamadı."));
      el.src = imageUrl;
    });

    let { width, height } = img;
    if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
      const ratio = Math.min(MAX_DIMENSION / width, MAX_DIMENSION / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, width, height);

    let quality = 0.85;
    let blob = await canvasToBlob(canvas, quality);

    while (blob.size > MAX_FINAL_SIZE_BYTES && quality > 0.45) {
      quality = Number((quality - 0.1).toFixed(2));
      blob = await canvasToBlob(canvas, quality);
    }

    if (blob.size > MAX_FINAL_SIZE_BYTES) {
      throw new Error("Görsel sıkıştırılmasına rağmen 5 MB sınırını aşıyor.");
    }

    const baseName = file.name.replace(/\.[^/.]+$/, "");
    return new File([blob], `${baseName}.webp`, { type: "image/webp" });
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

export async function uploadImageToCloudinary(
  file,
  folder = "golfclub/products"
) {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary ortam değişkenleri (.env) tanımlı değil.");
  }

  const webpFile = await convertToWebP(file);

  const formData = new FormData();
  formData.append("file", webpFile);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", folder);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: formData }
  );

  if (!res.ok) {
    throw new Error("Görsel yüklenirken bir hata oluştu.");
  }

  const data = await res.json();
  return data.secure_url;
}

export async function uploadVideoToCloudinary(
  file,
  folder = "golfclub/reels"
) {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary ortam değişkenleri (.env) tanımlı değil.");
  }

  if (!ALLOWED_VIDEO_TYPES.includes(file.type)) {
    throw new Error("Sadece MP4, MOV veya WebM video yükleyebilirsiniz.");
  }

  if (file.size > MAX_VIDEO_SIZE_BYTES) {
    throw new Error("Video boyutu en fazla 25 MB olabilir.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", folder);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`,
    { method: "POST", body: formData }
  );

  if (!res.ok) {
    throw new Error(
      "Video yüklenemedi. Cloudinary preset izinlerinde mp4/mov/webm olduğundan emin olun."
    );
  }

  const data = await res.json();
  return data.secure_url;
}