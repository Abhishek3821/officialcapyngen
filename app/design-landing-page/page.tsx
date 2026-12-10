import ServicePage, { metadata as serviceMetadata } from "../website-design/page";

export const metadata = { ...serviceMetadata, robots: { index: false, follow: false } };
export default ServicePage;
