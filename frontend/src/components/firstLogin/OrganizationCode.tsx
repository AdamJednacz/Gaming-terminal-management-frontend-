import Text from '../../reusableComponents/text/Text';
import { Button, Form, Input } from 'antd';
import type { OrganizationCodePostSchema } from '../../common/schemas/organizationCodePostSchema';
import { useState } from 'react';
import { getApiErrorMessages } from '../../utils/getApiErrorMessages';
import { useApplyCodeMutation } from '../../hooks/useOrganizationCode';
import ErrorAlert from '../../reusableComponents/errorAlert/ErrorAlert';

const OrganizationCode = () => {
  const [form] = Form.useForm<OrganizationCodePostSchema>();
  const [error, setError] = useState<string[]>([]);
  const { mutate, isPending: isProcessing } = useApplyCodeMutation();

  const handleSubmit = ({ code }: OrganizationCodePostSchema) => {
    setError([]);
    mutate(
      { code },
      {
        onError: (error) => setError(getApiErrorMessages(error)),
      },
    );
    console.log({ code: `${code.slice(0, 4)}-${code.slice(4)}` });
  };

  return (
    <>
      <Text type="secondary">Pass code given by administrator</Text>
      <Form
        layout="vertical"
        name="basic"
        initialValues={{ remember: true }}
        form={form}
        onFinish={handleSubmit}
        autoComplete="off"
      >
        <Form.Item
          name="code"
          rules={[
            {
              required: true,
              message: 'Code is required',
            },
          ]}
        >
          <Input.OTP
            size="large"
            length={8}
            separator={(index) => (index === 3 ? <span>-</span> : null)}
            formatter={(str) => str.toUpperCase()}
            onPaste={(e) => {
              e.preventDefault();
              const pasted = e.clipboardData
                .getData('text')
                .toUpperCase()
                .replace(/[^A-Z0-9]/g, '')
                .slice(0, 8);
              form.setFieldValue('code', pasted);
            }}
          />
        </Form.Item>
        <ErrorAlert error={error} />
        <Form.Item label={null}>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={isProcessing}
          >
            Submit
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};

export default OrganizationCode;
