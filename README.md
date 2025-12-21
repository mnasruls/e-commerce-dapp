# e-commerce-dapp

A basic e-commerce decentralized application built for practice using Solidity, Hardhat, React, and ethers.js. You can list products, buy products with ETH, and withdraw funds from the contract.

IMPORTANT: This project is for learning purposes only. It is NOT intended for production use.

## How to run locally

### Prerequisites
- Node.js (recommended v20+) and npm
- MetaMask
- Hardhat (installed via npm dependencies)

### Install dependencies
```
npm install
```

### Start a local blockchain
```
npx hardhat node
```

### Deploy the smart contract to localhost
Open a new terminal while the node is running:
```
npx hardhat run ./scripts/deploy.js --network localhost
```
This will print the deployed ECommerce contract address. Ensure it matches the address in `src/config.json` under chainId `31337`.

### Run the frontend
```
npm start
```
Then, in MetaMask:
- Connect to Localhost 8545 (chainId 31337)
- Select an account funded by the Hardhat node

### Run tests
```
npx hardhat test
```

## Resources
- Video resource I followed: https://www.youtube.com/watch?v=jcgfQEbptdo
- Where I started learning Solidity: https://cryptozombies.io

## Architecture Flow
The flow diagram below illustrates the basic interaction between the frontend (React), the smart contract (Solidity on Hardhat), and MetaMask.

![Project Flow](./flow.png)

## Notes
- This repository is a hands-on practice project. Expect breaking changes and rapid iterations.
- Do not use this code in production environments.
