// We require the Hardhat Runtime Environment explicitly here. This is optional
// but useful for running the script in a standalone fashion through `node <script>`.
//
// You can also run a script with `npx hardhat run <script>`. If you do that, Hardhat
// will compile your contracts, add the Hardhat Runtime Environment's members to the
// global scope, and execute the script.
const hre = require("hardhat")
const { items } = require("../src/items.json")

const tokens = (n) => {
  return hre.ethers.parseUnits(n.toString(), 'ether')
}

async function main() {
  const [deployer] = await hre.ethers.getSigners()

  const Ecommerce = await hre.ethers.getContractFactory("ECommerce")
  const contractDeployed = await Ecommerce.deploy()
  await contractDeployed.waitForDeployment()

  console.log(`Deployed Ecommerce contract at ${await contractDeployed.getAddress()}`)

  // listing item
  for (let i = 0; i < items.length; i++) {
    const item = items[i]
    const tx = await contractDeployed.connect(deployer).listProduct(item.id, item.name, item.category, item.image, tokens(item.price), item.rating, item.stock)
    await tx.wait()
    console.log(`Listed item ${item.name}`)
  }
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
