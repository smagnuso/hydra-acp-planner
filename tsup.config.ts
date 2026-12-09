import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/**/*.ts"],
  format: ["esm"],
  target: "node22",
  clean: true,
  bundle: false,
  splitting: false,
  shims: false,
  minify: true,
});
