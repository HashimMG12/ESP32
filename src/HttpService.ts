// ============ CONFIGURATION ============
// ESP32's IP address - can be hotspot (192.168.4.1) or WiFi IP
let esp32IpAddress: string = '192.168.4.1'; // Default to hotspot IP

// ============ SET IP ADDRESS ============
export function setEsp32IpAddress(ip: string): void {
  esp32IpAddress = ip;
  console.log('ESP32 IP set to:', ip);
}

export function getEsp32IpAddress(): string {
  return esp32IpAddress;
}

// ============ BUILD URL ============
function buildUrl(endpoint: string): string {
  if (!esp32IpAddress) {
    throw new Error('ESP32 IP address not set');
  }
  return `http://${esp32IpAddress}${endpoint}`;
}

// ============ SEND COMMANDS ============
export async function sendOn(): Promise<boolean> {
  return sendCommand('/on');
}

export async function sendOff(): Promise<boolean> {
  return sendCommand('/off');
}

export async function sendToggle(): Promise<boolean> {
  return sendCommand('/toggle');
}

export async function getStatus(): Promise<string | null> {
  try {
    const url = buildUrl('/status');
    console.log('Getting status from:', url);
    
    const response = await fetch(url, {
      method: 'GET',
      timeout: 5000,
    } as RequestInit);
    
    if (response.ok) {
      const text = await response.text();
      console.log('Status:', text);
      return text;
    }
    return null;
  } catch (error) {
    console.log('Get status error:', error);
    return null;
  }
}

async function sendCommand(endpoint: string): Promise<boolean> {
  try {
    const url = buildUrl(endpoint);
    console.log('Sending command to:', url);
    
    const response = await fetch(url, {
      method: 'GET',
      timeout: 5000,
    } as RequestInit);
    
    if (response.ok) {
      const text = await response.text();
      console.log('Response:', text);
      return true;
    }
    console.log('Command failed:', response.status);
    return false;
  } catch (error) {
    console.log('Send command error:', error);
    return false;
  }
}

// ============ CHECK CONNECTION ============
export async function checkConnection(): Promise<boolean> {
  try {
    if (!esp32IpAddress) {
      return false;
    }
    
    const url = buildUrl('/status');
    const response = await fetch(url, {
      method: 'GET',
      timeout: 3000,
    } as RequestInit);
    
    return response.ok;
  } catch (error) {
    return false;
  }
}
