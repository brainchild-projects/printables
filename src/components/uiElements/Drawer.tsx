import classNames from 'classnames';
import React, { ReactNode, useEffect } from 'react';
import { createPortal } from 'react-dom';
import styleIt from '../styleIt.js';
import theme from './theme.js';

export type DrawerAnchor = 'left' | 'right' | 'top' | 'bottom';

const styles = styleIt(() => ({
  root: {
    position: 'fixed',
    inset: 0,
    zIndex: '1200',
  },
  backdrop: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    WebkitTapHighlightColor: 'transparent',
    transition: 'background-color 200ms cubic-bezier(0.4, 0, 0.2, 1)',

    '&.initial': {
      backgroundColor: 'rgba(0,0,0, 0)',
    },
  },
  paper: {
    position: 'fixed',
    zIndex: '1201',
    display: 'flex',
    flexDirection: 'column',
    flex: '1 0 auto',
    overflowY: 'auto',
    outline: '0',
    backgroundColor: theme.colors.paperBackgroundColor,
    color: theme.colors.paperColor,
    boxShadow:
      '0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12)',
  },
  '!.drawer-dark': {
    backgroundColor: theme.colors.darkSurface,
    color: theme.colors.darkText,
  },
  '!.drawer-anchor-left': {
    top: 0,
    bottom: 0,
    left: 0,
    width: 240,
    maxWidth: '80vw',
    height: '100%',
  },
  '!.drawer-anchor-right': {
    top: 0,
    bottom: 0,
    right: 0,
    width: 240,
    maxWidth: '80vw',
    height: '100%',
  },
  '!.drawer-anchor-top': {
    top: 0,
    left: 0,
    right: 0,
    maxHeight: '100%',
  },
  '!.drawer-anchor-bottom': {
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: '100%',
  },
}));

interface DrawerProps {
  open: boolean;
  onClose: VoidFunction;
  anchor?: DrawerAnchor | undefined;
  dark?: boolean | undefined;
  children?: ReactNode | undefined;
  className?: string | undefined;
}

/**
 * Portal-based slide-over navigation drawer with backdrop and Escape key dismissal.
 */
function Drawer({
  open,
  onClose,
  anchor = 'left',
  dark = true,
  children,
  className,
}: DrawerProps): JSX.Element | null {
  const classes = styles();

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);


  if (!open) {
    return null;
  }

  return createPortal(
    <div role="presentation" className={classNames(classes.root, 'no-print')}>
      <div
        className={classes.backdrop}
        data-testid="drawer-backdrop"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        className={classNames(
          classes.paper,
          `drawer-anchor-${anchor}`,
          { 'drawer-dark': dark },
          className,
        )}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}

export default Drawer;
