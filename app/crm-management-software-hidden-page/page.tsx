import ServicePage, { metadata as serviceMetadata } from "../crm-management-software/page";

export const metadata = { ...serviceMetadata, robots: { index: false, follow: false } };
export default ServicePage;
