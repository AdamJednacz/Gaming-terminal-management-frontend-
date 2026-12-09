import { Button, Col, Form, Input, Row } from 'antd';
import styles from './CreateOrganization.module.scss';
import { useState } from 'react';
import { getApiErrorMessages } from '../../utils/getApiErrorMessages';
import type { OrganizationPostSchema } from '../../common/schemas/organizationPostSchema';
import { useCreateOrganizationMutation } from '../../hooks/useOrganization';
import ErrorAlert from '../../reusableComponents/errorAlert/ErrorAlert';

const CreateOrganization = () => {
  const [form] = Form.useForm<OrganizationPostSchema>();
  const [error, setError] = useState<string[]>([]);
  const { mutate, isPending: isProcessing } = useCreateOrganizationMutation();

  const handleSubmit = (values: OrganizationPostSchema) => {
    setError([]);
    mutate(values, {
      onError: (error) => setError(getApiErrorMessages(error)),
    });
  };
  return (
    <>
      <Form<OrganizationPostSchema>
        className={styles.form}
        layout="vertical"
        form={form}
        onFinish={handleSubmit}
        autoComplete="off"
      >
        <Row gutter={[24, 0]}>
          <Col span={24} sm={12}>
            <Form.Item
              label={'Organization Name'}
              name="name"
              rules={[
                {
                  required: true,
                  message: 'Please input your organization name!',
                },
              ]}
            >
              <Input size="large" placeholder={'Organization Name'} />
            </Form.Item>
          </Col>

          <Col span={24} sm={12}>
            <Form.Item
              label={'Tax identification number '}
              name="nip"
              rules={[
                {
                  required: true,
                  message: 'Please input your tax identification number!',
                },
              ]}
            >
              <Input size="large" placeholder={'1234567890'} />
            </Form.Item>
          </Col>
        </Row>

        <ErrorAlert error={error} />
        <Form.Item label={null}>
          <Button
            className={styles.submitButton}
            type="primary"
            htmlType="submit"
            size="large"
            loading={isProcessing}
          >
            Create Organization
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};

export default CreateOrganization;
