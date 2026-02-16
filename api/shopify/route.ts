
import { NextResponse } from 'next/server';

const SHOP_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN!;
const STOREFRONT_TOKEN = process.env.SHOPIFY_STOREFRONT_TOKEN!;
const API_VERSION = process.env.SHOPIFY_API_VERSION!;

export async function GET() {
  const query = `
    query GetProducts {
      products(first: 5) {
        edges {
          node {
            id
            title
            handle
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch(
    `https://${SHOP_DOMAIN}/api/${API_VERSION}/graphql.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query }),
      cache: 'no-store',
    }
  );

  const json = await res.json();

  
  if (json.errors) {
    console.error('Shopify errors:', json.errors);
    return NextResponse.json(
      { error: json.errors },
      { status: 500 }
    );
  }

  return NextResponse.json(json.data);
}

