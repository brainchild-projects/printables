import { render, screen, waitFor } from '@testing-library/react';
import { ReactElement, useState } from 'react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import Modal from './Modal.js';

type ModalWrapperParams = Parameters<typeof Modal>[0];

function ModalWrapper({ open: initialOpen, onClose, ...other }: ModalWrapperParams) {
  const [openModal, setOpenModal] = useState(initialOpen);
  const toggleModal = () => setOpenModal((prev) => !prev);
  const handleClose = () => {
    onClose();
    setOpenModal(false);
  };

  return (
    <>
      <button onClick={toggleModal}>Toggle Modal</button>
      <Modal {...other} open={openModal} onClose={handleClose} />
    </>
  );
}

const voidFn = () => { };

describe('Modal2', () => {
  let rootElement: HTMLDivElement;

  beforeEach(() => {
    rootElement = document.createElement('div');
    rootElement.id = 'root';
    document.body.appendChild(rootElement);
  });

  afterEach(() => {
    rootElement.remove();
  });

  function renderInRoot(ui: ReactElement) {
    return render(ui, { container: rootElement });
  }

  test('hidden when not open', () => {
    renderInRoot(
      <Modal open={false} onClose={voidFn}>
        <h1>Hello</h1>
      </Modal>,
    );
    expect(screen.queryByText('Hello')).not.toBeInTheDocument();
  });

  test('can be opened', async () => {
    renderInRoot(
      <ModalWrapper open={false} onClose={voidFn}>
        <h1>Hello</h1>
      </ModalWrapper>,
    );
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /toggle modal/i }));
    await waitFor(() =>
      expect(screen.getByText('Hello')).toBeVisible(),
    );
  });

  test('can start out as open', async () => {
    renderInRoot(
      <Modal open={true} onClose={voidFn}>
        <h1>Hello</h1>
      </Modal>,
    );
    await waitFor(() =>
      expect(screen.getByText('Hello')).toBeVisible(),
    );
  });

  test('no field focused if autoFocus is false', async () => {
    renderInRoot(
      <Modal open={true} onClose={voidFn}>
        <label htmlFor="name-field">Name</label>
        <input type="text" id="name-field" name="name" /><br />

        <label htmlFor="email-field">Email</label>
        <input type="email" id="email-field" name="email" /><br />
      </Modal>,
    );
    await waitFor(() =>
      expect(screen.getByLabelText(/name/i)).toBeVisible(),
    );
    expect(screen.getByLabelText(/name/i)).not.toHaveFocus();
    expect(screen.getByLabelText(/email/i)).not.toHaveFocus();
  });

  test('first text input field is focused if autoFocus is true', async () => {
    renderInRoot(
      <Modal open={true} onClose={voidFn} autoFocus={true}>
        <label htmlFor="name-field">Name</label>
        <input type="text" id="name-field" name="name" /><br />

        <label htmlFor="email-field">Email</label>
        <input type="email" id="email-field" name="email" /><br />
      </Modal>,
    );
    await waitFor(() =>
      expect(screen.getByLabelText(/name/i)).toHaveFocus(),
    );
    expect(screen.getByLabelText(/email/i)).not.toHaveFocus();
  });

  test('focuses the first input again when reopened with autoFocus', async () => {
    renderInRoot(
      <ModalWrapper open={false} onClose={voidFn} autoFocus={true}>
        <label htmlFor="name-field">Name</label>
        <input type="text" id="name-field" name="name" />
      </ModalWrapper>,
    );

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /toggle modal/i }));
    await waitFor(() =>
      expect(screen.getByLabelText(/name/i)).toHaveFocus(),
    );

    await user.keyboard('[Escape]');
    await waitFor(() =>
      expect(screen.queryByLabelText(/name/i)).not.toBeInTheDocument(),
    );

    await user.click(screen.getByRole('button', { name: /toggle modal/i }));
    await waitFor(() =>
      expect(screen.getByLabelText(/name/i)).toHaveFocus(),
    );
  });

  test('calls onClose and unmounts when Escape is pressed', async () => {
    const onCloseSpy = vi.fn();

    function Wrap() {
      const [open, setOpen] = useState(true);
      const handleClose = () => {
        onCloseSpy();
        setOpen(false);
      };

      return (
        <div data-testid="back">
          <Modal open={open} onClose={handleClose}>
            <h1>Hello</h1>
          </Modal>
        </div>
      );
    }

    renderInRoot(<Wrap />);
    await waitFor(() =>
      expect(screen.getByText('Hello')).toBeVisible(),
    );

    const user = userEvent.setup();
    await user.keyboard('[Escape]');

    expect(onCloseSpy).toHaveBeenCalledTimes(1);
    await waitFor(() =>
      expect(screen.queryByText(/hello/i)).not.toBeInTheDocument(),
    );
  });

  test('closes and unmounts when close button inside modal is clicked', async () => {
    const onCloseSpy = vi.fn();

    function Wrap() {
      const [open, setOpen] = useState(true);
      const handleClose = () => {
        onCloseSpy();
        setOpen(false);
      };

      return (
        <Modal open={open} onClose={handleClose}>
          <h1>Hello</h1>
          <button onClick={handleClose}>Close</button>
        </Modal>
      );
    }

    renderInRoot(<Wrap />);
    await waitFor(() =>
      expect(screen.getByRole('button', { name: /close/i })).toBeVisible(),
    );

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /close/i }));

    expect(onCloseSpy).toHaveBeenCalledTimes(1);
    await waitFor(() =>
      expect(screen.queryByText('Hello')).not.toBeInTheDocument(),
    );
  });

  test('renders children when noPaper is true', async () => {
    renderInRoot(
      <Modal open={true} onClose={voidFn} noPaper={true}>
        <h1>Hello</h1>
      </Modal>,
    );
    await waitFor(() =>
      expect(screen.getByText('Hello')).toBeVisible(),
    );
  });
});
