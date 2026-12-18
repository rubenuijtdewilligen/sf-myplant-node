import { MyPlantClient } from "../src/index.js";
import * as fs from "fs";

const AUTH_FILE = ".myplant-auth.json";

async function runExample() {
  if (!fs.existsSync(AUTH_FILE)) {
    console.error("No token found. First run: npx tsx examples/login.ts");
    return;
  }

  const authData = JSON.parse(fs.readFileSync(AUTH_FILE, "utf-8"));
  const myplant = new MyPlantClient(undefined, authData.token);

  try {
    console.log("Registering device...");
    await myplant.devices.register({
      deviceId: "ExponentPushToken[example-token]",
      platform: "ios",
    });
    console.log("Device registered!");

    console.log("Unregistering device...");
    await myplant.devices.unregister({
      deviceId: "ExponentPushToken[example-token]",
    });
    console.log("Device unregistered!");
  } catch (error) {
    console.error("Error:", error);
  }
}

runExample();
