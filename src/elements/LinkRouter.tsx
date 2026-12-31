import { ReactNode, JSX } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Link from '../components/uiElements/Link.js';

interface LinkRouterProps {
  to: string,
  children: ReactNode,
}

export default function LinkRouter({ children, to }: LinkRouterProps): JSX.Element {
  return (
    <Link component={RouterLink} to={to}>{children}</Link>
  );
}
