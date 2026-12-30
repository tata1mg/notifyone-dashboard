import React, { useState } from 'react';
import { Alert, Button, Divider, Input, Space, Typography } from 'antd';
import axios from 'axios';
import AppConfig from 'src/common/appConfig';

const SendTestSlack = ({ uniqueIdentifier }: { uniqueIdentifier: string }) => {
  const [to, setTo] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const send = () => {
    setSending(true);
    setResult(null);
    axios
      .post(`${AppConfig.serverDomain}/dashboard/providers/slack/test`, {
        unique_identifier: uniqueIdentifier,
        to: to.trim(),
      })
      .then(() =>
        setResult({ ok: true, message: `Test message sent to ${to}` })
      )
      .catch((error: any) =>
        setResult({
          ok: false,
          message:
            error?.response?.data?.error?.message ||
            'Could not send the message',
        })
      )
      .finally(() => setSending(false));
  };

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Divider />
      <Typography.Text strong>Send a test message</Typography.Text>
      <Typography.Text type="secondary">
        Uses the saved settings, so save your changes first. For a private
        channel, invite the app to it.
      </Typography.Text>
      <Input
        addonBefore="To"
        placeholder="#channel or a member ID"
        value={to}
        onChange={(event) => setTo(event.target.value)}
      />
      <Button loading={sending} disabled={!to} onClick={send}>
        Send test message
      </Button>
      {result && (
        <Alert
          showIcon
          type={result.ok ? 'success' : 'error'}
          message={result.message}
        />
      )}
    </Space>
  );
};

export default SendTestSlack;
