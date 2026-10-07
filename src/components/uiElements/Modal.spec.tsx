/* eslint vitest/no-standalone-expect: ["error", { "additionalTestBlockFunctions": ["it"] }] */
import { it, describe, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import Modal from './Modal.js';
import createWrapper from '../../testing/createWrapper.js';
import { TestSetup } from '../../testing/TestSetup.js';

describe('Modal', () => {
  const setup = new TestSetup({
    open: false,
    autoFocus: false,
  }, ({ open, autoFocus }) => render(
    <Modal
      title="Foo"
      open={open}
      onClose={() => { }}
      noPaper={false}
      autoFocus={autoFocus}
    >
      <h1 data-testid="greeting">Hello</h1>
      <label htmlFor="name-field">Name</label>
      <input type="text" id="name-field" name="name" /><br />

      <label htmlFor="email-field">Email</label>
      <input type="email" id="email-field" name="email" /><br />
    </Modal>
  ));

  const wrap = createWrapper(() => {
    setup.runSetupOnce();
  });

  afterEach(() => {
    setup.reset();
  });

  it('should start out as not open', wrap(() => {
    expect(screen.queryByTestId('greeting')).not.toBeInTheDocument();
  }));

  describe('when the modal is opened', () => {
    beforeEach(() => {
      setup.override({ open: true });
    });

    it('should start out as open', wrap(async () => {
      // There's an animation delay where the modal eventually shows up
      await waitFor(() =>
        expect(screen.getByText('Hello')).toBeVisible()
      );
    }));

    it('should not focus on any input field', wrap(async () => {
      await waitFor(() =>
        expect(screen.getByLabelText(/name/i)).toBeVisible()
      );

      expect(screen.getByLabelText(/name/i)).not.toHaveFocus()
      expect(screen.getByLabelText(/email/i)).not.toHaveFocus()
    }));

    describe('when the modal is set to autoFocus', () => {
      beforeEach(() => {
        setup.override({ autoFocus: true });
      });

      it('should focus on the first input', wrap(async () => {
        await waitFor(() =>
          expect(screen.getByLabelText(/name/i)).toBeVisible()
        );

        expect(screen.getByLabelText(/name/i)).toHaveFocus()
        expect(screen.getByLabelText(/email/i)).not.toHaveFocus()
      }));
    });
  });
});
