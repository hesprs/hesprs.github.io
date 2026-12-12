{
  pkgs ? import <nixpkgs> { },
}:
pkgs.mkShell {
  packages = with pkgs; [
    bun
    nodejs-slim_latest # https://github.com/oven-sh/bun/issues/39247
  ];
}
