const { expect } = require("chai")
const { ethers } = require("hardhat")

const tokens = (n) => {
  return ethers.parseUnits(n.toString(), 'ether')
}

const productId = 1
const name = 'Product 1'
const category = 'Category 1'
const image = 'https://ipfs.io/ipfs/QmTYEboq8raiBs7GTUg2yLXB3PMz6HuBNgNfSZBx5Msztg/shoes.jpg'
const price = tokens(1)
const rating = 5
const stock = 10

describe("e-commerce-dapp", () => {
  let contract
  let deployer, buyer

  beforeEach(async () => {
    [deployer, buyer] = await ethers.getSigners()

    const contractFactory = await ethers.getContractFactory('ECommerce')
    contract = await contractFactory.deploy()
    await contract.waitForDeployment()
  })

  describe('Deployment', () => {
    it('set an owner', async () => {
      expect(await contract.owner()).to.equal(deployer.address)
    })
  })

  describe('List Product', () => {
    let tx

    beforeEach(async () => {
      tx = await contract.connect(deployer).listProduct(productId, name, category, image, price, rating, stock)
      await tx.wait()
    })

    it('list a product', async () => {
      const product = await contract.products(productId)

      expect(product.name).to.equal(name)
      expect(product.category).to.equal(category)
      expect(product.image).to.equal(image)
      expect(product.price).to.equal(price)
      expect(product.rating).to.equal(rating)
      expect(product.stock).to.equal(stock)
    })

    it('emit a ListProduct event', async () => {
      await expect(tx)
        .to.emit(contract, 'ListProduct').withArgs(name, price, stock)
    })
  })

  describe('Buy Product', () => {
     let tx

    beforeEach(async () => {
      tx = await contract.connect(deployer).listProduct(productId, name, category, image, price, rating, stock)
      await tx.wait()

      tx = await contract.connect(buyer).buyProduct(productId, { value: price })
      await tx.wait()
    })

    it('Update buyer order', async () => {
      expect(await contract.orderCount(buyer.address)).to.equal(1)
    })

    it('Update product stock', async () => {
      const product = await contract.products(productId)
      expect(product.stock).to.equal(stock - 1)
    })

    it('Adds the order', async () => {
      const order = await contract.orders(buyer.address, 1)
      
      expect(order.time).to.be.greaterThan(0)
      expect(order.product.name).to.equal(name)
    })

    it('Updates the buyer balance', async () => {
      const balance = await ethers.provider.getBalance(await contract.getAddress())
      expect(balance).to.equal(price)
    })

    it('emit a BuyProduct event', async () => {
      await expect(tx)
        .to.emit(contract, 'BuyProduct')
    })
  })

  describe('Withdraw Funds', () => {
    let tx
    let balanceBefore

    beforeEach(async () => {
      tx = await contract.connect(deployer).listProduct(productId, name, category, image, price, rating, stock)
      await tx.wait()

      tx = await contract.connect(buyer).buyProduct(productId, { value: price })
      await tx.wait()

      balanceBefore = await ethers.provider.getBalance(deployer.address)

      tx = await contract.connect(deployer).withdrawFunds()
      await tx.wait()
    })

    it('Updates the contract balance', async () => {
      const balance = await ethers.provider.getBalance(await contract.getAddress())
      expect(balance).to.equal(0)
    })

    it('Updates the owner balance', async () => {
      const balance = await ethers.provider.getBalance(deployer.address)
      expect(balance).to.be.greaterThan(balanceBefore)
    })
  })
})
