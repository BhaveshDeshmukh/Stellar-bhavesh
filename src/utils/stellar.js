import { Horizon } from "@stellar/stellar-sdk";

export const server = new Horizon.Server(
  "https://horizon-testnet.stellar.org"
);

export const NETWORK_PASSPHRASE =
  "Test SDF Network ; September 2015";