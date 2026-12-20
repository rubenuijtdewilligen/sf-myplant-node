import type { MyPlantClient } from "../client.js";
import type {
  DeviceResponse,
  HeartbeatDeviceRequest,
  HeartbeatDeviceResponse,
  RegisterDeviceRequest,
  UnregisterDeviceRequest,
} from "../types.js";

export class DevicesFlow {
  private client: MyPlantClient;

  constructor(client: MyPlantClient) {
    this.client = client;
  }

  /**
   * Associates or registers a push notification deviceId with the authenticated user.
   */
  public async register(info: RegisterDeviceRequest): Promise<DeviceResponse> {
    return this.client.request<DeviceResponse>("/devices", {
      method: "POST",
      body: JSON.stringify(info),
    });
  }

  /**
   * Unregisters a push notification deviceId for the authenticated user.
   */
  public async unregister(
    info: UnregisterDeviceRequest,
  ): Promise<DeviceResponse> {
    return this.client.request<DeviceResponse>("/devices", {
      method: "DELETE",
      body: JSON.stringify(info),
    });
  }

  /**
   * Updates the last_seen timestamp for an already registered push device.
   */
  public async heartbeat(
    info: HeartbeatDeviceRequest,
  ): Promise<HeartbeatDeviceResponse> {
    return this.client.request<HeartbeatDeviceResponse>("/devices/heartbeat", {
      method: "POST",
      body: JSON.stringify(info),
    });
  }
}
