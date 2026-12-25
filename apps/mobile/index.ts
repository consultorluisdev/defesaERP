import { registerRootComponent } from "expo";

import App from "./src/App";

// registerRootComponent calls AppRegistry.registerComponent("main", () => App).
// It also ensures the environment is set up appropriately in Expo Go and native builds.
registerRootComponent(App);
