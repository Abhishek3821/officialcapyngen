import ServicePage, { metadata as serviceMetadata } from "../digital-marketing/page";

export const metadata = { ...serviceMetadata, robots: { index: false, follow: false } };
export default ServicePage;
