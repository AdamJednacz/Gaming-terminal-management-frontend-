import { Alert } from 'antd';
import styles from './ErrorAlert.module.scss';
interface Props {
  error: string[];
}

const ErrorAlert = ({ error }: Props) => {
  return (
    <>
      {error.length > 0 && (
        <Alert
          type="error"
          showIcon
          className={styles.errorAlert}
          message={
            error.length === 1 ? (
              error[0]
            ) : (
              <ul className={styles.errorList}>
                {error.map((message) => (
                  <li key={message}>{message}</li>
                ))}
              </ul>
            )
          }
        />
      )}
    </>
  );
};

export default ErrorAlert;
