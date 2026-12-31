import { ReactNode, useCallback, useMemo, JSX } from 'react';
import styleIt from '../styleIt.js';
import ReactModal from 'react-modal';
import classNames from 'classnames';
import Paper from './Paper.js';

const CLOSE_TIMEOUT_MS = 250;

const styles = styleIt(() => ({
  root: {
    display: 'none',
    position: 'fixed',
    zIndex: '1300',
    right: 0,
    bottom: 0,
    top: 0,
    left: 0,
    outline: 'none',
    justifyContent: 'center',
    alignItems: 'center',

    '.ReactModal__Body--open &': {
      display: 'flex',
    },
  },
  content: {},
  overlay: {
    opacity: '0',
    transition: 'opacity 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
    height: '100%',
    outline: '0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100vmax',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  '!.ReactModal__Overlay--after-open': {
    opacity: '1',
  },

  '!.ReactModal__Overlay--before-close': {
    opacity: '0',
  },
  paper: {
    position: 'relative',
    boxShadow: '0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)',
  },
}));

type ModalProps = {
  children: ReactNode;

  /**
   * Whether the modal should be open or not
   */
  open: boolean;

  /**
   * Callback when the modal is requested to be closed
   */
  onClose: VoidFunction;

  /**
   * Whether to wrap the body in a Paper element
   */
  noPaper?: boolean;

  /**
   * Whether to autofocus on the first text field element on modal open
   */
  autoFocus?: boolean;
};

function getAppElement(): HTMLElement {
  return document.getElementById('root') ?? document.querySelector('body') as HTMLElement;
}

function Modal({
  children, open, onClose, autoFocus = false, noPaper = false,
}: ModalProps): JSX.Element {
  const classes = styles();
  const appElement = useMemo(getAppElement, []);

  const afterOpen = useCallback((obj?: ReactModal.OnAfterOpenCallbackOptions) => {
    if (autoFocus) {
      obj?.contentEl.querySelector<HTMLInputElement>('input')?.focus();
    }
  }, [autoFocus]);

  return (
    <ReactModal
      isOpen={open}
      closeTimeoutMS={CLOSE_TIMEOUT_MS}
      onAfterOpen={afterOpen}
      onRequestClose={onClose}
      portalClassName={classNames(classes.root, 'no-print')}
      appElement={appElement}
      className={classes.content}
      overlayClassName={classes.overlay}
    >
      {
        noPaper ? children : (<Paper className={classes.paper}>{children}</Paper>)
      }
    </ReactModal>
  );
}

export default Modal;
