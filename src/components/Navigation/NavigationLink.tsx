import { ReactNode } from 'react';

interface NavigationLinkProps {
  href: string;
  children: ReactNode;
}

export function NavigationLink({ href, children }: NavigationLinkProps) {
  return (
    <a
      href={href}
      className="text-gray-700 hover:text-gray-900 px-1 py-2 relative group"
    >
      {children}
      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-green-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
    </a>
  );
}