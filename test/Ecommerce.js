const { expect } = require("chai")
const { ethers } = require("hardhat")

const tokens = (n) => {
  return ethers.utils.parseUnits(n.toString(), 'ether')
}

describe("e-commerce-dapp", () => {
  let contract
  let deployer, buyer

  beforeEach(async () => {
    [deployer, buyer] = await ethers.getSigners()

    const contractFactory = await ethers.getContractFactory('ECommerce')
    contract = await contractFactory.deploy()
  })

  describe('Deployment', () => {
    it('set an owner', async () => {
      expect(await contract.owner()).to.equal(deployer.address)
    })
  })
})
