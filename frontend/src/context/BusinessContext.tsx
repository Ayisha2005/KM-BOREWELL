import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  BusinessInfoItem,
  GalleryItem,
  Product,
  ProductCategory,
  ServiceItem,
  SocialLink,
} from '../types';
import {
  FALLBACK_BUSINESS_INFO,
  FALLBACK_CATEGORIES,
  FALLBACK_GALLERY,
  FALLBACK_PRODUCTS,
  FALLBACK_SERVICES,
  FALLBACK_SOCIAL_LINKS,
} from '../data/verifiedData';
import { api } from '../services/api';

interface BusinessContextValue {
  products: Product[];
  categories: ProductCategory[];
  services: ServiceItem[];
  gallery: GalleryItem[];
  socialLinks: SocialLink[];
  businessInfo: BusinessInfoItem[];
  isBackendConnected: boolean;
  isLoading: boolean;
  refreshData: () => Promise<void>;
}

const BusinessContext = createContext<BusinessContextValue | null>(null);

export const BusinessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [categories, setCategories] = useState<ProductCategory[]>(FALLBACK_CATEGORIES);
  const [services, setServices] = useState<ServiceItem[]>(FALLBACK_SERVICES);
  const [gallery, setGallery] = useState<GalleryItem[]>(FALLBACK_GALLERY);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(FALLBACK_SOCIAL_LINKS);
  const [businessInfo, setBusinessInfo] = useState<BusinessInfoItem[]>(FALLBACK_BUSINESS_INFO);
  const [isBackendConnected, setIsBackendConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const refreshData = async () => {
    try {
      const [cats, prods, svcs, gal, soc, bInfo] = await Promise.all([
        api.getCategories(),
        api.getProducts(),
        api.getServices(),
        api.getGallery(),
        api.getSocialLinks(),
        api.getBusinessInfo(),
      ]);
      if (cats.length) setCategories(cats);
      if (prods.length) setProducts(prods);
      if (svcs.length) setServices(svcs);
      if (gal.length) setGallery(gal);
      if (soc.length) setSocialLinks(soc);
      if (bInfo.length) setBusinessInfo(bInfo);
      setIsBackendConnected(true);
    } catch {
      // Backend / PostgreSQL not yet running — display verified local dataset seamlessly
      setIsBackendConnected(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void refreshData();
  }, []);

  return (
    <BusinessContext.Provider
      value={{
        products,
        categories,
        services,
        gallery,
        socialLinks,
        businessInfo,
        isBackendConnected,
        isLoading,
        refreshData,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
};

export function useBusinessData(): BusinessContextValue {
  const ctx = useContext(BusinessContext);
  if (!ctx) {
    throw new Error('useBusinessData must be used inside BusinessProvider');
  }
  return ctx;
}
