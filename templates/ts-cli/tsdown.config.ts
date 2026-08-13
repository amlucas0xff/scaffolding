import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/cli.ts"],
  format: ["esm"],
  dts: false,
  clean: true,
  treeshake: true,
  outputOptions: { banner: "#!/usr/bin/env node" },
});
