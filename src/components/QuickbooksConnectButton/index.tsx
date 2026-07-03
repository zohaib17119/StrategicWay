import { useEffect, useState } from "react";
import Button from "../common/Button";
import QuickbooksService from "src/Services/quickbooks.service";

type QuickbooksStatus = {
  isConnected?: boolean;
  lastSyncedAt?: string;
};

type QuickbooksConnectButtonProps = {
  onSyncComplete?: () => void;
  onDisconnectComplete?: () => void;
};

const QuickbooksConnectButton = ({ onSyncComplete, onDisconnectComplete }: QuickbooksConnectButtonProps) => {
  const [status, setStatus] = useState<QuickbooksStatus>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const lastSyncedLabel = status.lastSyncedAt
    ? new Date(status.lastSyncedAt).toLocaleString()
    : "Not synced yet";

  const loadStatus = async () => {
    try {
      const response = await QuickbooksService.getStatus();
      setStatus(response.data?.data ?? {});
    } catch (error) {
      setStatus({});
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const onConnect = async () => {
    setIsLoading(true);
    try {
      const response = await QuickbooksService.getConnectUrl();
      const url = response.data?.data?.url;
      if (url) {
        window.location.href = url;
      }
    } finally {
      setIsLoading(false);
    }
  };

  const onDisconnect = async () => {
    setIsLoading(true);
    try {
      await QuickbooksService.disconnect();
      await loadStatus();
      onDisconnectComplete?.();
    } finally {
      setIsLoading(false);
    }
  };

  const onSync = async () => {
    setIsSyncing(true);
    try {
      await QuickbooksService.sync();
      await loadStatus();
      onSyncComplete?.();
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <>
      {status.isConnected ? (
        <>
          <span style={{ fontSize: 12, opacity: 0.7, marginRight: 12 }}>
            QuickBooks connected - Last synced: {lastSyncedLabel}
          </span>
          <Button onClick={onDisconnect} label="Disconnect QuickBooks" isLoading={isLoading} disable={isLoading} />
          <Button onClick={onSync} label="Sync QuickBooks" color="secondary" isLoading={isSyncing} disable={isSyncing} />
        </>
      ) : (
        <Button onClick={onConnect} label="Connect QuickBooks" isLoading={isLoading} disable={isLoading} />
      )}
    </>
  );
};

export default QuickbooksConnectButton;
