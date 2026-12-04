import { PortableText } from 'next-sanity';
import SmartLink from './SmartLink';

const components = {
  marks: {
    link: ({ value, children }) => (value?.href ? <SmartLink href={value.href}>{children}</SmartLink> : children),
  },
};

export default function RichText({ value, className = '' }) {
  if (!value?.length) return null;
  return (
    <div className={`prose-church ${className}`}>
      <PortableText value={value} components={components} />
    </div>
  );
}
