import { storefrontClient } from './shopifyStorefront';
import type { GetProductsResponse } from './shopify.types';

export async function getProducts() {
  const { data, errors } = await storefrontClient.request(`
    query GetProducts {
      shop {
        name
        primaryDomain {
          url
        }
      }
      products(first: 10) {
        nodes {
          id
          title
          handle
          description
          descriptionHtml
            images(first: 1) {
              nodes {
                url
                altText
              }
            }
              variants(first: 1) {
                nodes {
                id
                  price {
                    amount
                    currencyCode
                  }
                }
              }
        }
      }
    }
  `);

  if (errors) {
    console.error(errors);
    throw new Error('Failed to fetch products from Storefront API');
  }

  return data;
}
