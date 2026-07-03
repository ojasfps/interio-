// Editorial container — centered, generous gutters, restrained max width.
export default function Container({ as: Tag = 'div', className = '', children }) {
  return <Tag className={`mx-auto w-full max-w-editorial px-6 sm:px-8 lg:px-12 ${className}`}>{children}</Tag>
}
