import { useEffect, useState } from 'react'
import { ethers } from 'ethers'

// Components
import Navigation from './components/Navigation'
import Section from './components/Section'
import Product from './components/Product'

// ABIs
import ECommerceAbi from './abis/ECommerce.json'

// Config
import config from './config.json'

function App() {

  const [provider, setProvider] = useState(null)
  const [account, setAccount] = useState(null)

  const [contract, SetContract] = useState(null)

  const [electronics, setElectronics] = useState([])
  const [clothing, setClothing] = useState([])
  const [toys, setToys] = useState([])

  const [item, setItem] = useState({})
  const [toggle, setToggle] = useState(false)
  
  const togglePop = (item) => {
    setItem(item)
    toggle ? setToggle(false) : setToggle(true)
  }
  
  const loadBlockchainData = async () => {
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
    const account = ethers.getAddress(accounts[0])
    setAccount(account)
    
    const provider = new ethers.BrowserProvider(window.ethereum)
    setProvider(provider)
    
    const network = await provider.getNetwork()
    
    const address = config[Number(network.chainId)].ECommerce.address
    const code = await provider.getCode(address)
    if (code === '0x') {
      console.warn('ECommerce contract not found at address for this network:', address)
      return
    }

    const contract = new ethers.Contract(address, ECommerceAbi, provider)
    SetContract(contract)
    
    const items = []
    for (var i = 1; i < 10; i++) {
      const item = await contract.products(i)
      items.push(item)
    }
    
    setElectronics(items.filter((item) => item.category === 'electronics'))
    setClothing(items.filter((item) => item.category === 'clothing'))
    setToys(items.filter((item) => item.category === 'toys'))
  }

  useEffect(() => {
    loadBlockchainData()
  }, [])

  // Listen to MetaMask account and chain changes and update UI automatically
  useEffect(() => {
    if (!window.ethereum) return

    const handleAccountsChanged = async (accounts) => {
      if (accounts && accounts.length > 0) {
        const next = ethers.getAddress(accounts[0])
        setAccount(next)
        // Refresh provider and contract to bind to the new account/network
        const nextProvider = new ethers.BrowserProvider(window.ethereum)
        setProvider(nextProvider)
        const network = await nextProvider.getNetwork()
        const nextContract = new ethers.Contract(
          config[Number(network.chainId)].ECommerce.address,
          ECommerceAbi,
          nextProvider
        )
        SetContract(nextContract)
      } else {
        setAccount(null)
      }
    }

    const handleChainChanged = async () => {
      // Re-load all on network change
      await loadBlockchainData()
    }

    window.ethereum.on('accountsChanged', handleAccountsChanged)
    window.ethereum.on('chainChanged', handleChainChanged)

    return () => {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged)
      window.ethereum.removeListener('chainChanged', handleChainChanged)
    }
  }, [])

  return (
    <div>
      <Navigation account={account} setAccount={setAccount}/>

      <h2>Best Sellers</h2> 
      {electronics  && clothing && toys && (
        <>
          <Section title="Electronics" items={electronics} togglePop={togglePop} />
          <Section title="Clothing" items={clothing} togglePop={togglePop} />
          <Section title="Toys" items={toys} togglePop={togglePop} />
        </>
      )}

      {toggle && (
        <Product item={item} provider={provider} account={account} ecommerce={contract} togglePop={togglePop} />
      )}
    </div>
  );
}

export default App;
