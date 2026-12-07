export function publicAsset(relativePath: string): string {
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${cleanBase}${cleanPath}`;
}

export const BRAND_ASSETS = {
  logoFull: publicAsset('images/neopolitan-oven-logo.png'),
  logoCrest: publicAsset('images/neopolitan-oven-logo.png'),
  favicon: publicAsset('images/favicon.png'),
  heroWoodfired: publicAsset('images/home-hero-woodfired.jpg'),
};

// Menu dish image map keyed by internal catalog code
export const OFFICIAL_PRODUCT_IMAGES: Record<string, string> = {
  P001: publicAsset('images/menu/P001.jpg'),
  P002: publicAsset('images/menu/P002.jpg'),
  P003: publicAsset('images/menu/P003.jpg'),
  P004: publicAsset('images/menu/P004.jpg'),
  P005: publicAsset('images/menu/P005.jpg'),
  P006: publicAsset('images/menu/P006.jpg'),
  P007: publicAsset('images/menu/P007.jpg'),
  P008: publicAsset('images/menu/P008.jpg'),
  P009: publicAsset('images/menu/P009.jpg'),
  P010: publicAsset('images/menu/P010.jpg'),
  P011: publicAsset('images/menu/P011.jpg'),
  P012: publicAsset('images/menu/P012.jpg'),
  P013: publicAsset('images/menu/P013.jpg'),
  P014: publicAsset('images/menu/P014.jpg'),
  P015: publicAsset('images/menu/P015.jpg'),
  P016: publicAsset('images/menu/P016.jpg'),
  P017: publicAsset('images/menu/P017.jpg'),
  P018: publicAsset('images/menu/P018.jpg'),
  P019: publicAsset('images/menu/P019.jpg'),
  P020: publicAsset('images/menu/P020.jpg'),
  P021: publicAsset('images/menu/P021.jpg'),
  P022: publicAsset('images/menu/P022.jpg'),
  P023: publicAsset('images/menu/P023.jpg'),
  P024: publicAsset('images/menu/P024.jpg'),
  P025: publicAsset('images/menu/P025.jpg'),
  P026: publicAsset('images/menu/P026.jpg'),
  P027: publicAsset('images/menu/P027.jpg'),
  P028: publicAsset('images/menu/P028.jpg'),
  P029: publicAsset('images/menu/P029.jpg'),
  P030: publicAsset('images/menu/P030.jpg'),
  P031: publicAsset('images/menu/P031.jpg'),
  P032: publicAsset('images/menu/P032.jpg'),
  P033: publicAsset('images/menu/P033.jpg'),
  P034: publicAsset('images/menu/P034.jpg'),
  P035: publicAsset('images/menu/P035.jpg'),
  P036: publicAsset('images/menu/P036.jpg'),
  P037: publicAsset('images/menu/P037.jpg'),
  P038: publicAsset('images/menu/P038.jpg'),
  P039: publicAsset('images/menu/P039.jpg'),
  P040: publicAsset('images/menu/P040.jpg'),
  P041: publicAsset('images/menu/P041.jpg'),
  P042: publicAsset('images/menu/P042.jpg'),
  P043: publicAsset('images/menu/P043.jpg'),
  P044: publicAsset('images/menu/P044.jpg'),
  P045: publicAsset('images/menu/P045.jpg'),
  P046: publicAsset('images/menu/P046.jpg'),
  P047: publicAsset('images/menu/P047.jpg'),
  P048: publicAsset('images/menu/P048.jpg'),
  P049: publicAsset('images/menu/P049.jpg'),
  P050: publicAsset('images/menu/P050.jpg'),
};

export const UPLOADED_PHOTOS = {
  interiorNeonBrick: publicAsset('images/interior-neon-brick.png'),
  interiorArchedLights: publicAsset('images/interior-arched-lights.png'),
  interiorDiningRoom: publicAsset('images/interior-dining-room.png'),
  interiorEveningGlass: publicAsset('images/interior-evening-glass.png'),
  garlicBreadDining: publicAsset('images/dish-garlic-bread-dining.png'),
};
