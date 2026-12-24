import Contentstack from "@contentstack/delivery-sdk";

export const stack = Contentstack.stack({
  apiKey: process.env.CONTENTSTACK_API_KEY!,
  deliveryToken: process.env.CONTENTSTACK_DELIVERY_TOKEN!,
  environment: process.env.CONTENTSTACK_ENVIRONMENT!,
  region: "us",
});

export interface HeroBannerEntry {
  title: string;
  description: string;
  cta_text: string;
  cta_url: string;
}