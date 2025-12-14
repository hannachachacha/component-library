import { useState } from 'react';
import type { Meta } from '@storybook/react';
import { Toast } from '../components/Toast/Toast';

const meta: Meta<typeof Toast> = {
  title: 'Feedback/Toast',
  component: Toast,
};
export default meta;

export const AutoDismiss = () => {
  const [visible, setVisible] = useState(true);

  return (
    <>
      {visible && (
        <Toast
          message="This toast will disappear automatically!"
          type="info"
          duration={3000}
          onClose={() => setVisible(false)}
        />
      )}
    </>
  );
};

export const Closable = () => {
  const [visible, setVisible] = useState(true);

  return (
    <>
      {visible && (
        <Toast
          message="You can close me manually!"
          type="success"
          duration={5000}
          closable={true}
          onClose={() => setVisible(false)}
        />
      )}
    </>
  );
};

export const ErrorToast = () => {
  const [visible, setVisible] = useState(true);

  return (
    <>
      {visible && (
        <Toast
          message="Something went wrong!"
          type="error"
          duration={4000}
          onClose={() => setVisible(false)}
        />
      )}
    </>
  );
};
