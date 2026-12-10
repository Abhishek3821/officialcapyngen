import ServicePage, { metadata as serviceMetadata } from "../web-development/page";

export const metadata = { ...serviceMetadata, robots: { index: false, follow: false } };
export default ServicePage;
