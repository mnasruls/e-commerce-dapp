import { ethers } from 'ethers';

const Navigation = ({ account, setAccount }) => {

    const connectWallet = async () => {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      const account = ethers.getAddress(accounts[0])
      setAccount(account)
    }

    return (
        <nav>
            <div className='nav__brand'>
                <h1>Nass Commerce</h1>
            </div>

            <input type='text' className='nav__search' />
            {account ? (
                <button type='button' className='nav__connect'
                >
                    {account.slice(0, 6) + '...' + account.slice(38, 42)}
                </button>
            ) : (
                <button type='button' className='nav__connect' onClick={connectWallet}
                >
                    Connect Wallet
                </button>
            )}
        </nav>
    );
}

export default Navigation;