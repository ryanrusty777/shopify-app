export type Shop = {
  name: string;
  primaryDomain: {
    url: string;
  } | null;
};

export type Money = {
  amount: string;
  currencyCode: string;
};

export type ProductVariant = {
  id: string;
  price: Money;
};

export type Product = {
  id: number;
  title: string;
  handle: string;
  descriptionHtml: string;
  images: {
    nodes: {
      url: string;
      altText: string | null;
    }[];
  };
  variants: {
    nodes: ProductVariant[];
  };
};

export type ShopDomain = {
  primaryDomain: {
    host: string;
    url: string;
  };
};

export type GetProductsResponse = {
  shop: Shop;
  products: {
    nodes: Product[];
  };
};
