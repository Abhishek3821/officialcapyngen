import ServicePage, { metadata as serviceMetadata } from "../application-solutions/page";

export const metadata = { ...serviceMetadata, robots: { index: false, follow: false } };
export default ServicePage;
