import { Button, Form, Input } from 'antd';
import styles from './Auth.module.scss';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { RoutePath } from '../../common/enums/routePath';
import { useState } from 'react';
import { getApiErrorMessages } from '../../utils/getApiErrorMessages';
import ErrorAlert from '../../reusableComponents/errorAlert/ErrorAlert';

const Login = () => {
  const [form] = Form.useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>();
  const handleSubmit = async () => {
    setIsProcessing(true);
    const values = await form.getFieldsValue();

    login({
      email: values.email,
      password: values.password,
    })
      .then(() => {
        console.log('Login success');
      })
      .catch((error) => {
        setError(getApiErrorMessages(error));
      })
      .finally(() => {
        setIsProcessing(false);
        if (error.length < 0) {
          navigate(RoutePath.HOME);
        }
      });
  };

  return (
    <>
      <Form
        className={styles.form}
        layout="vertical"
        form={form}
        onFinish={handleSubmit}
        autoComplete="off"
      >
        <Form.Item
          label={'Email'}
          name="email"
          rules={[{ required: true, message: 'Please input your email!' }]}
        >
          <Input size="large" placeholder={'email@example.com'} />
        </Form.Item>

        <Form.Item
          label={'Password'}
          name="password"
          rules={[{ required: true, message: 'Please input your password!' }]}
        >
          <Input.Password size="large" placeholder="********" />
        </Form.Item>
        <ErrorAlert error={error} />
        <Form.Item label={null}>
          <Button
            className={styles.submitButton}
            type="primary"
            htmlType="submit"
            size="large"
            loading={isProcessing}
          >
            Log in
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};

export default Login;
