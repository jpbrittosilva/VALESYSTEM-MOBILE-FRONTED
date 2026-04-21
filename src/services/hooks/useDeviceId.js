// hooks/useDeviceId.js
import { useEffect, useState } from 'react';
import DeviceInfo from 'react-native-device-info';

export default function useDeviceId() {
  const [deviceId, setDeviceId] = useState(null);

  useEffect(() => {
    const id = DeviceInfo.getUniqueId();
    setDeviceId(id);
  }, []);

  return deviceId;
}
